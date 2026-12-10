// src/app/api/wallet/google/route.ts
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCustomerByPhone, getShopBySlug } from "@/lib/db";
import { getServerEnv } from "@/lib/push";

function toBase64Url(input: string): string {
  return Buffer.from(input).toString("base64url");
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
  const classId = `${issuerId}.${shop.slug.replace(/[^a-zA-Z0-9_.-]/g, "_")}`;
  const objectId = `${issuerId}.${customer.id.replace(/[^a-zA-Z0-9_.-]/g, "_")}`;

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
          hexBackgroundColor: shop.accentColor || "#d97706",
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