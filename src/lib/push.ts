// src/lib/push.ts
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { buildPushPayload, type PushSubscription, type VapidKeys } from "@block65/webcrypto-web-push";
import {
  deletePushSubscription,
  getPushSubscriptionsByShop,
  type Customer,
  type Shop,
} from "@/lib/db";

export async function getServerEnv(): Promise<Record<string, string | undefined>> {
  let cfEnv: Record<string, string | undefined> = {};
  try {
    const ctx = await getCloudflareContext({ async: true });
    cfEnv = ctx.env as Record<string, string | undefined>;
  } catch {
    cfEnv = {};
  }
  return { ...process.env, ...cfEnv };
}

export async function getVapidKeys(): Promise<VapidKeys | null> {
  const env = await getServerEnv();
  const publicKey = env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) return null;
  return {
    subject: "mailto:admin@fadeclub.app",
    publicKey,
    privateKey,
  };
}

export async function sendPushToCustomer(
  shopSlug: string,
  customerId: string,
  payload: { title: string; body: string; url: string }
): Promise<number> {
  const vapid = await getVapidKeys();
  if (!vapid) return 0;

  const subs = (await getPushSubscriptionsByShop(shopSlug)).filter(
    (s) => s.customerId === customerId
  );
  if (subs.length === 0) return 0;

  let sent = 0;
  const data = JSON.stringify(payload);

  for (const sub of subs) {
    const subscription: PushSubscription = {
      endpoint: sub.endpoint,
      expirationTime: null,
      keys: { p256dh: sub.p256dh, auth: sub.auth },
    };

    try {
      const reqInit = await buildPushPayload({ data, options: { ttl: 86400 } }, subscription, vapid);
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

  return sent;
}

export async function sendMilestonePushIfReached(
  shop: Shop,
  customer: Customer,
  previousStamps: number
): Promise<void> {
  if (customer.stamps <= previousStamps) return;

  const firstName = customer.firstName || customer.name.split(" ")[0] || customer.name;
  const shopName = shop.name || "FadeClub";
  const cardUrl = `/card/${shop.slug}`;

  // הגיע לפרס הסופי
  if (previousStamps < shop.totalStamps && customer.stamps >= shop.totalStamps) {
    await sendPushToCustomer(shop.slug, customer.id, {
      title: `${shopName} 🎁`,
      body: `כל הכבוד ${firstName}! השלמת ${shop.totalStamps} חותמות — ${shop.finalReward || "הפרס הגדול"} שלך מחכה למימוש בביקור הבא! ✂️`,
      url: shop.caliUrl || cardUrl,
    });
    return;
  }

  // הגיע לפרס הביניים
  if (
    shop.halfwayReward &&
    previousStamps < shop.halfwayAt &&
    customer.stamps >= shop.halfwayAt &&
    customer.stamps < shop.totalStamps
  ) {
    const remaining = shop.totalStamps - customer.stamps;
    await sendPushToCustomer(shop.slug, customer.id, {
      title: `${shopName} 🔥`,
      body: `אלוף ${firstName}! הגעת ליעד הראשון ופתחת: ${shop.halfwayReward}. עוד ${remaining} תספורות מחכה לך ${shop.finalReward || "הפרס הגדול"}! ✂️`,
      url: cardUrl,
    });
  }
}