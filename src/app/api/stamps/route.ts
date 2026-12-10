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

  // 1. הרשמה או התחברות אוטומטית לפי מספר טלפון קיים
  if (action === "register") {
    const { name, phone } = body;
    if (!name || !phone) {
      return NextResponse.json({ error: "יש למלא שם ומספר טלפון" }, { status: 400 });
    }
    const { customer, isNew } = await registerCustomer(slug, name, phone);
    return NextResponse.json({
      success: true,
      message: isNew
        ? "הכרטיס נוצר בהצלחה! קיבלת חותמת מתנה ראשונה."
        : `ברוך שובך, ${customer.name}! התחברת לכרטיסייה הקיימת שלך.`,
      customer,
    });
  }

  // 2. סריקת קוד QR מתחלף מעמדת הדלפק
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
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  }

  // 3. הוספת חותמת ידנית או מימוש פרס מתוך דשבורד הספר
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
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  }

  // 4. עריכת פרטי לקוח מהדשבורד
  if (action === "update") {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
    }
    const { customerId, name, phone, stamps } = body;
    const updated = await updateCustomer(slug, customerId, { name, phone, stamps: Number(stamps) });
    if (!updated) {
      return NextResponse.json({ error: "הלקוח לא נמצא" }, { status: 404 });
    }
    return NextResponse.json({ success: true, customer: updated });
  }

  // 5. מחיקת לקוח מהדשבורד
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