// src/app/api/shop/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import {
  getShopBySlug,
  getOrCreateShopForOwner,
  updateShop,
  getCustomersByShop,
  getVisitsByShop,
  getPushSubscriptionsByShop,
  calculateCustomerCadence,
  generateStationToken,
} from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  const action = searchParams.get("action");

  if (action === "token" && slug) {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
    }
    const shop = await getShopBySlug(slug);
    if (!shop) {
      return NextResponse.json({ error: "המספרה לא נמצאה" }, { status: 404 });
    }
    const token = generateStationToken(shop.stationSecret);
    const secondsLeft = 20 - (Math.floor(Date.now() / 1000) % 20);
    return NextResponse.json({ token, secondsLeft });
  }

  if (slug) {
    const shop = await getShopBySlug(slug);
    if (!shop) {
      return NextResponse.json({ error: "המספרה לא נמצאה" }, { status: 404 });
    }
    return NextResponse.json({
      shop: {
        slug: shop.slug,
        name: shop.name,
        barberName: shop.barberName,
        logoUrl: shop.logoUrl,
        logoSize: shop.logoSize ?? 52,
        accentColor: shop.accentColor,
        caliUrl: shop.caliUrl,
        totalStamps: shop.totalStamps,
        halfwayAt: shop.halfwayAt,
        halfwayReward: shop.halfwayReward,
        finalReward: shop.finalReward,
      },
    });
  }

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "יש להתחבר לחשבון" }, { status: 401 });
  }

  const user = await currentUser();
  const userEmail = user?.emailAddresses?.[0]?.emailAddress;

  const shop = await getOrCreateShopForOwner(userId, userEmail);
  const [customers, visits, subscriptions] = await Promise.all([
    getCustomersByShop(shop.slug),
    getVisitsByShop(shop.slug),
    getPushSubscriptionsByShop(shop.slug),
  ]);

  const subscribedIds = new Set(subscriptions.map((s) => s.customerId));
  const enrichedCustomers = customers.map((c) => {
    const cVisits = visits.filter((v) => v.customerId === c.id);
    return {
      ...c,
      hasPush: subscribedIds.has(c.id),
      cadence: calculateCustomerCadence(c, cVisits, shop),
    };
  });

  return NextResponse.json({ shop, customers: enrichedCustomers });
}

export async function PATCH(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
  }

  const user = await currentUser();
  const userEmail = user?.emailAddresses?.[0]?.emailAddress;

  const shop = await getOrCreateShopForOwner(userId, userEmail);
  const body = await req.json();

  const updated = await updateShop(shop.slug, {
    name: typeof body.name === "string" ? body.name : shop.name,
    barberName: typeof body.barberName === "string" ? body.barberName : shop.barberName,
    logoUrl: typeof body.logoUrl === "string" ? body.logoUrl : shop.logoUrl,
    logoSize: Number(body.logoSize) || shop.logoSize || 52,
    teamEmails: Array.isArray(body.teamEmails) ? body.teamEmails : shop.teamEmails,
    accentColor: typeof body.accentColor === "string" ? body.accentColor : shop.accentColor,
    caliUrl: typeof body.caliUrl === "string" ? body.caliUrl : shop.caliUrl,
    totalStamps: Number(body.totalStamps) || shop.totalStamps,
    halfwayAt: Number(body.halfwayAt) || shop.halfwayAt,
    halfwayReward: typeof body.halfwayReward === "string" ? body.halfwayReward : shop.halfwayReward,
    finalReward: typeof body.finalReward === "string" ? body.finalReward : shop.finalReward,
    cooldownHours: Number(body.cooldownHours) || shop.cooldownHours,
    reminderDays: Number(body.reminderDays) || shop.reminderDays,
  });

  return NextResponse.json({ shop: updated });
}