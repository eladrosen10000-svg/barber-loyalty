// src/app/api/stamps/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import {
  getShopBySlug,
  getCustomerByPhone,
  registerCustomer,
  updateCustomer,
  deleteCustomer,
  addStampToCustomer,
  verifyStationToken,
} from "@/lib/db";
import { sendMilestonePushIfReached } from "@/lib/push";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  const phone = searchParams.get("phone");

  if (!slug || !phone) {
    return NextResponse.json({ error: "חסרים פרטים" }, { status: 400 });
  }

  const customer = await getCustomerByPhone(slug, phone);
  if (!customer) {
    return NextResponse.json({ customer: null }, { status: 200 });
  }

  return NextResponse.json({ customer });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action, slug } = body;

  if (!slug) {
    return NextResponse.json({ error: "חסר מזהה מספרה" }, { status: 400 });
  }

  const shop = await getShopBySlug(slug);
  if (!shop) {
    return NextResponse.json({ error: "המספרה לא נמצאה" }, { status: 404 });
  }

  if (action === "register") {
    const { firstName, lastName, name, phone } = body;
    const fName = (firstName || name || "").trim();
    const lName = (lastName || "").trim();
    if (!fName || !phone) {
      return NextResponse.json({ error: "יש למלא שם פרטי ומספר טלפון" }, { status: 400 });
    }
    const { customer, isNew } = await registerCustomer(slug, fName, lName, phone);
    return NextResponse.json({
      success: true,
      message: isNew
        ? "הכרטיס נוצר בהצלחה! קיבלת חותמת מתנה ראשונה."
        : `ברוך שובך, ${customer.firstName}! התחברת לכרטיסייה הקיימת שלך.`,
      customer,
    });
  }

  if (action === "scan") {
    const { phone, token } = body;
    if (!phone || !token) {
      return NextResponse.json({ error: "חסר טלפון או קוד אימות" }, { status: 400 });
    }

    const isValid = verifyStationToken(shop.stationSecret, token);
    if (!isValid) {
      return NextResponse.json(
        { success: false, message: "הקוד פג תוקף! יש לסרוק את הקוד העדכני שעל המסך במספרה." },
        { status: 403 }
      );
    }

    const customer = await getCustomerByPhone(slug, phone);
    if (!customer) {
      return NextResponse.json(
        { success: false, message: "לא נמצאה כרטיסייה למספר זה. הירשם קודם." },
        { status: 404 }
      );
    }

    const result = await addStampToCustomer(slug, customer.id);
    if (result.success && result.customer && typeof result.previousStamps === "number") {
      await sendMilestonePushIfReached(shop, result.customer, result.previousStamps);
    }
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  }

  if (action === "nfc_scan") {
    const { phone, nfc } = body;
    if (!phone || nfc !== "1") {
      return NextResponse.json({ error: "בקשת NFC לא תקינה" }, { status: 400 });
    }

    const customer = await getCustomerByPhone(slug, phone);
    if (!customer) {
      return NextResponse.json(
        { success: false, message: "לא נמצאה כרטיסייה למספר זה. הירשם קודם." },
        { status: 404 }
      );
    }

    const result = await addStampToCustomer(slug, customer.id);
    if (result.success && result.customer && typeof result.previousStamps === "number") {
      await sendMilestonePushIfReached(shop, result.customer, result.previousStamps);
    }
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  }

  if (action === "manual") {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
    }
    const { customerId, redeemFinal } = body;
    const result = await addStampToCustomer(slug, customerId, {
      bypassCooldown: true,
      redeemFinal: Boolean(redeemFinal),
    });
    if (result.success && !redeemFinal && result.customer && typeof result.previousStamps === "number") {
      await sendMilestonePushIfReached(shop, result.customer, result.previousStamps);
    }
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  }

  if (action === "update") {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
    }
    const { customerId, firstName, lastName, phone, stamps } = body;
    const updated = await updateCustomer(slug, customerId, {
      firstName,
      lastName,
      phone,
      stamps: Number(stamps),
    });
    if (!updated) {
      return NextResponse.json({ error: "הלקוח לא נמצא" }, { status: 404 });
    }
    await sendMilestonePushIfReached(shop, updated.customer, updated.previousStamps);
    return NextResponse.json({ success: true, customer: updated.customer });
  }

  if (action === "delete") {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
    }
    const { customerId } = body;
    await deleteCustomer(slug, customerId);
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "פעולה לא מוכרת" }, { status: 400 });
}