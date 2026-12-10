// src/app/api/push/cron/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { buildPushPayload, type PushSubscription, type VapidKeys } from "@block65/webcrypto-web-push";
import {
  getAllShops,
  getOrCreateShopForOwner,
  getCustomersByShop,
  getVisitsByShop,
  getPushSubscriptionsByShop,
  calculateCustomerCadence,
  deletePushSubscription,
  getLastNotifiedAt,
  markCustomerNotified,
  type Shop,
} from "@/lib/db";

async function getServerEnv(): Promise<Record<string, string | undefined>> {
  let cfEnv: Record<string, string | undefined> = {};
  try {
    const ctx = await getCloudflareContext({ async: true });
    cfEnv = ctx.env as Record<string, string | undefined>;
  } catch {
    cfEnv = {};
  }
  return { ...process.env, ...cfEnv };
}

async function getVapidKeys(env: Record<string, string | undefined>): Promise<VapidKeys | null> {
  const publicKey = env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) return null;
  return {
    subject: "mailto:admin@fadeclub.app",
    publicKey,
    privateKey,
  };
}

async function sendNotificationsForShop(shop: Shop, vapid: VapidKeys, forceTest = false) {
  const [customers, visits, subs] = await Promise.all([
    getCustomersByShop(shop.slug),
    getVisitsByShop(shop.slug),
    getPushSubscriptionsByShop(shop.slug),
  ]);

  let sent = 0;
  for (const customer of customers) {
    const customerSubs = subs.filter((s) => s.customerId === customer.id);
    if (customerSubs.length === 0) continue;

    const cVisits = visits.filter((v) => v.customerId === customer.id);
    const cadence = calculateCustomerCadence(customer, cVisits, shop);
    if (!forceTest && !cadence.isDue) continue;

    if (!forceTest) {
      const lastNotified = await getLastNotifiedAt(customer.id);
      if (lastNotified && new Date(lastNotified).getTime() >= new Date(customer.lastVisitAt).getTime()) {
        continue;
      }
    }

    const messagePayload = JSON.stringify({
      title: shop.name || "FadeClub",
      body: cadence.smartMessage,
      url: shop.caliUrl || `/card/${shop.slug}`,
    });

    for (const sub of customerSubs) {
      const subscription: PushSubscription = {
        endpoint: sub.endpoint,
        expirationTime: null,
        keys: { p256dh: sub.p256dh, auth: sub.auth },
      };

      try {
        const reqInit = await buildPushPayload({ data: messagePayload, options: { ttl: 86400 } }, subscription, vapid);
        const res = await fetch(sub.endpoint, reqInit);
        if (res.status === 404 || res.status === 410) {
          await deletePushSubscription(sub.endpoint);
        } else if (res.ok) {
          sent += 1;
        }
      } catch {
        // ignore transient push endpoint error
      }
    }

    if (!forceTest) {
      await markCustomerNotified(customer.id);
    }
  }

  return sent;
}

export async function POST(req: NextRequest) {
  const env = await getServerEnv();
  const vapid = await getVapidKeys(env);
  if (!vapid) {
    return NextResponse.json({ error: "מפתחות VAPID חסרים בהגדרות השרת" }, { status: 500 });
  }

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
  }

  const user = await currentUser();
  const shop = await getOrCreateShopForOwner(userId, user?.emailAddresses?.[0]?.emailAddress);
  const body = await req.json().catch(() => ({}));
  const sent = await sendNotificationsForShop(shop, vapid, Boolean(body?.forceTest));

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

  const vapid = await getVapidKeys(env);
  if (!vapid) {
    return NextResponse.json({ error: "Missing VAPID keys" }, { status: 500 });
  }

  const shops = await getAllShops();
  let totalSent = 0;
  for (const shop of shops) {
    totalSent += await sendNotificationsForShop(shop, vapid, false);
  }

  return NextResponse.json({ success: true, totalSent });
}