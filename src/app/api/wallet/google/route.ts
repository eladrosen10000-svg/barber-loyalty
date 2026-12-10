// src/app/api/wallet/google/route.ts
import crypto from "crypto";
import zlib from "zlib";
import { NextRequest, NextResponse } from "next/server";
import { getCustomerByPhone, getShopBySlug } from "@/lib/db";
import { getServerEnv } from "@/lib/push";

function toBase64Url(input: string): string {
  return Buffer.from(input).toString("base64url");
}

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function makeSolidPng(hex: string): Buffer {
  const clean = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.slice(1) : "d97706";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const size = 128;
  const raw = Buffer.alloc(size * (1 + size * 3));

  for (let y = 0; y < size; y++) {
    const rowStart = y * (1 + size * 3);
    raw[rowStart] = 0;
    for (let x = 0; x < size; x++) {
      const px = rowStart + 1 + x * 3;
      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    makePngChunk("IHDR", ihdr),
    makePngChunk("IDAT", idat),
    makePngChunk("IEND", Buffer.alloc(0)),
  ]);
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("logo");
  const shop = slug ? await getShopBySlug(slug) : null;

  if (shop?.logoUrl?.startsWith("data:image/")) {
    const match = shop.logoUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/i);
    if (match) {
      const imgBuf = Buffer.from(match[2], "base64");
      return new NextResponse(new Uint8Array(imgBuf), {
        headers: {
          "Content-Type": match[1],
          "Cache-Control": "public, max-age=3600",
        },
      });
    }
  }

  const fallbackPng = makeSolidPng(shop?.accentColor || "#d97706");
  return new NextResponse(new Uint8Array(fallbackPng), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export async function POST(req: NextRequest) {
  const env = await getServerEnv();
  const issuerId = env.GOOGLE_WALLET_ISSUER_ID;
  const serviceEmail = env.GOOGLE_WALLET_SERVICE_ACCOUNT_EMAIL;
  const privateKeyRaw = env.GOOGLE_WALLET_PRIVATE_KEY;

  if (!issuerId || !serviceEmail || !privateKeyRaw) {
    return NextResponse.json(
      { error: "חיבור Google Wallet עדיין לא הוגדר בשרת (חסרים מפתחות גוגל)." },
      { status: 503 }
    );
  }

  const body = await req.json();
  const { slug, phone } = body;
  if (!slug || !phone) {
    return NextResponse.json({ error: "חסרים פרטי כרטיסייה" }, { status: 400 });
  }

  const [shop, customer] = await Promise.all([
    getShopBySlug(slug),
    getCustomerByPhone(slug, phone),
  ]);

  if (!shop || !customer) {
    return NextResponse.json({ error: "כרטיסייה לא נמצאה" }, { status: 404 });
  }

  const origin = new URL(req.url).origin;
  const classId = `${issuerId}.${shop.slug.replace(/[^a-zA-Z0-9_.-]/g, "_")}_v2`;
  const objectId = `${issuerId}.${customer.id.replace(/[^a-zA-Z0-9_.-]/g, "_")}_v2`;
  const bgColor = /^#[0-9a-fA-F]{6}$/.test(shop.accentColor || "")
    ? shop.accentColor
    : "#d97706";
  const logoUri =
    shop.logoUrl && shop.logoUrl.startsWith("https://")
      ? shop.logoUrl
      : `${origin}/api/wallet/google?logo=${encodeURIComponent(shop.slug)}`;

  const claims = {
    iss: serviceEmail,
    aud: "google",
    typ: "savetowallet",
    iat: Math.floor(Date.now() / 1000),
    origins: [origin],
    payload: {
      loyaltyClasses: [
        {
          id: classId,
          issuerName: shop.name || "FadeClub",
          programName: `${shop.name || "FadeClub"} VIP`,
          programLogo: {
            sourceUri: { uri: logoUri },
            contentDescription: {
              defaultValue: {
                language: "he",
                value: shop.name || "FadeClub",
              },
            },
          },
          hexBackgroundColor: bgColor,
          reviewStatus: "UNDER_REVIEW",
        },
      ],
      loyaltyObjects: [
        {
          id: objectId,
          classId,
          state: "ACTIVE",
          accountName: customer.name,
          accountId: customer.phone,
          loyaltyPoints: {
            label: "חותמות",
            balance: { string: `${customer.stamps} / ${shop.totalStamps}` },
          },
          barcode: {
            type: "QR_CODE",
            value: `${origin}/card/${shop.slug}`,
          },
        },
      ],
    },
  };

  const header = toBase64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = toBase64Url(JSON.stringify(claims));
  const unsigned = `${header}.${payload}`;

  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsigned);
  const signature = signer.sign(privateKey, "base64url");

  const saveUrl = `https://pay.google.com/gp/v/save/${unsigned}.${signature}`;
  return NextResponse.json({ saveUrl });
}