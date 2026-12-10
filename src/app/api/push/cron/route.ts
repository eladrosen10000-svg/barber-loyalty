// src/app/api/push/cron/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import {
  getAllShops,
  getOrCreateShopForOwner,
  getCustomersByShop,
  getVisitsByShop,
  calculateCustomerCadence,
  getLastNotifiedAt,
  markCustomerNotified,
  type Shop,
} from "@/lib/db";
import { getServerEnv, sendPushToCustomer } from "@/lib/push";

async function sendDueRemindersForShop(shop: Shop, forceTest = false) {
  const [customers, visits] = await Promise.all([
    getCustomersByShop(shop.slug),
    getVisitsByShop(shop.slug),
  ]);

  let sent = 0;
  for (const customer of customers) {
    const cVisits = visits.filter((v) => v.customerId === customer.id);
    const cadence = calculateCustomerCadence(customer, cVisits, shop);
    if (!forceTest && !cadence.isDue) continue;

    if (!forceTest) {
      const lastNotified = await getLastNotifiedAt(customer.id);
      if (lastNotified && new Date(lastNotified).getTime() >= new Date(customer.lastVisitAt).getTime()) {
        continue;
      }
    }

    const count = await sendPushToCustomer(shop.slug, customer.id, {
      title: shop.name || "FadeClub",
      body: cadence.smartMessage,
      url: shop.caliUrl || `/card/${shop.slug}`,
    });

    if (count > 0) {
      sent += count;
      if (!forceTest) {
        await markCustomerNotified(customer.id);
      }
    }
  }

  return sent;
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
  }

  const user = await currentUser();
  const shop = await getOrCreateShopForOwner(userId, user?.emailAddresses?.[0]?.emailAddress);
  const body = await req.json().catch(() => ({}));
  const sent = await sendDueRemindersForShop(shop, Boolean(body?.forceTest));

  return NextResponse.json({ success: true, sent });
}

export async function GET(req: NextRequest) {
  const env = await getServerEnv();
  const secret = env.CRON_SECRET;
  const authHeader = req.headers.get("authorization");
  const querySecret = new URL(req.url).searchParams.get("secret");

  if (!secret || (authHeader !== `Bearer ${secret}` && querySecret !== secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const shops = await getAllShops();
  let totalSent = 0;
  for (const shop of shops) {
    totalSent += await sendDueRemindersForShop(shop, false);
  }

  return NextResponse.json({ success: true, totalSent });
}