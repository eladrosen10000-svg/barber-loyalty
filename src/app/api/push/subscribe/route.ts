// src/app/api/push/subscribe/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getCustomerByPhone, savePushSubscription } from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { slug, phone, subscription } = body;

  if (!slug || !phone || !subscription?.endpoint || !subscription?.keys?.p256dh || !subscription?.keys?.auth) {
    return NextResponse.json({ error: "חסרים פרטי הרשמה להתראות" }, { status: 400 });
  }

  const customer = await getCustomerByPhone(slug, phone);
  if (!customer) {
    return NextResponse.json({ error: "הלקוח לא נמצא" }, { status: 404 });
  }

  await savePushSubscription(
    customer.id,
    slug,
    subscription.endpoint,
    subscription.keys.p256dh,
    subscription.keys.auth
  );

  return NextResponse.json({ success: true });
}