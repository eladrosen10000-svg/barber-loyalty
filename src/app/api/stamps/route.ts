// src/app/api/stamps/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import {
  getShopBySlug,
  getCustomerByPhone,
  registerCustomer,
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

  // 1. הרשמת לקוח חדש (ומעניק חותמת פתיחה 1)
  if (action === "register") {
    const { name, phone } = body;
    if (!name || !phone) {
      return NextResponse.json({ error: "יש למלא שם ומספר טלפון" }, { status: 400 });
    }
    const customer = await registerCustomer(slug, name, phone);
    return NextResponse.json({
      success: true,
      message: "הכרטיס נוצר בהצלחה! קיבלת חותמת מתנה ראשונה.",
      customer,
    });
  }

  // 2. סריקת קוד ה-QR המתחלף מעמדת הדלפק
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

  return NextResponse.json({ error: "פעולה לא מוכרת" }, { status: 400 });
}