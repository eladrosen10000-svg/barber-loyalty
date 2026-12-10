// src/lib/db.ts
import crypto from "crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface Shop {
  id: string;
  ownerClerkId: string;
  teamEmails: string[];
  slug: string;
  name: string;
  barberName: string;
  logoUrl: string;
  logoSize: number;
  accentColor: string;
  caliUrl: string;
  totalStamps: number;
  halfwayAt: number;
  halfwayReward: string;
  finalReward: string;
  cooldownHours: number;
  reminderDays: number;
  stationSecret: string;
}

export interface Customer {
  id: string;
  shopSlug: string;
  name: string;
  firstName: string;
  lastName: string;
  phone: string;
  stamps: number;
  totalVisits: number;
  halfwayClaimed: boolean;
  lastVisitAt: string;
  createdAt: string;
}

export interface Visit {
  id: string;
  customerId: string;
  shopSlug: string;
  visitedAt: string;
}

export interface CustomerCadence {
  cycleDays: number;
  dueAtDays: number;
  daysSinceLast: number;
  isDue: boolean;
  isPersonal: boolean;
  smartMessage: string;
}

export interface PushSubscriptionRow {
  id: string;
  customerId: string;
  shopSlug: string;
  endpoint: string;
  p256dh: string;
  auth: string;
}

const DEMO_SHOP: Shop = {
  id: "shop-demo",
  ownerClerkId: "demo",
  teamEmails: [],
  slug: "demo",
  name: "CROWN & BLADE",
  barberName: "Daniel",
  logoUrl: "",
  logoSize: 52,
  accentColor: "#d97706",
  caliUrl: "",
  totalStamps: 10,
  halfwayAt: 5,
  halfwayReward: "50% הנחה לתספורת",
  finalReward: "תספורת מלאה חינם",
  cooldownHours: 4,
  reminderDays: 14,
  stationSecret: "fadeclub-demo-secret",
};

export async function getD1(): Promise<D1Database> {
  const { env } = await getCloudflareContext({ async: true });
  return (env as { DB: D1Database }).DB;
}

function normalizePhone(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("972")) {
    digits = "0" + digits.slice(3);
  }
  return digits;
}

function mapShop(row: Record<string, unknown>): Shop {
  let teamEmails: string[] = [];
  try {
    teamEmails = JSON.parse(String(row.team_emails || "[]"));
  } catch {
    teamEmails = [];
  }
  return {
    id: String(row.id),
    ownerClerkId: String(row.owner_clerk_id),
    teamEmails,
    slug: String(row.slug),
    name: String(row.name),
    barberName: String(row.barber_name),
    logoUrl: String(row.logo_url || ""),
    logoSize: Number(row.logo_size ?? 52),
    accentColor: String(row.accent_color || "#d97706"),
    caliUrl: String(row.cali_url || ""),
    totalStamps: Number(row.total_stamps ?? 10),
    halfwayAt: Number(row.halfway_at ?? 5),
    halfwayReward: String(row.halfway_reward || ""),
    finalReward: String(row.final_reward || ""),
    cooldownHours: Number(row.cooldown_hours ?? 4),
    reminderDays: Number(row.reminder_days ?? 14),
    stationSecret: String(row.station_secret),
  };
}

function mapCustomer(row: Record<string, unknown>): Customer {
  const fullName = String(row.name || "").trim();
  const rawFirst = String(row.first_name || "").trim();
  const rawLast = String(row.last_name || "").trim();
  const parts = fullName.split(/\s+/);
  const firstName = rawFirst || parts[0] || "";
  const lastName = rawLast || (rawFirst ? "" : parts.slice(1).join(" "));
  const displayName = `${firstName} ${lastName}`.trim() || fullName;

  return {
    id: String(row.id),
    shopSlug: String(row.shop_slug),
    name: displayName,
    firstName,
    lastName,
    phone: String(row.phone),
    stamps: Number(row.stamps ?? 0),
    totalVisits: Number(row.total_visits ?? 0),
    halfwayClaimed: Boolean(row.halfway_claimed),
    lastVisitAt: String(row.last_visit_at),
    createdAt: String(row.created_at),
  };
}

export function generateStationToken(secret: string, offsetWindows = 0): string {
  const windowIndex = Math.floor(Date.now() / 20000) + offsetWindows;
  return crypto
    .createHmac("sha256", secret)
    .update(String(windowIndex))
    .digest("hex")
    .slice(0, 12);
}

export function verifyStationToken(secret: string, token: string): boolean {
  const current = generateStationToken(secret, 0);
  const previous = generateStationToken(secret, -1);
  return token === current || token === previous;
}

export async function getAllShops(): Promise<Shop[]> {
  const db = await getD1();
  const rows = await db.prepare("SELECT * FROM shops").all();
  return rows.results.map(mapShop);
}

export async function getShopBySlug(slug: string): Promise<Shop | null> {
  if (slug === "demo") {
    return DEMO_SHOP;
  }
  const db = await getD1();
  const row = await db.prepare("SELECT * FROM shops WHERE slug = ?").bind(slug).first();
  return row ? mapShop(row) : null;
}

export async function getOrCreateShopForOwner(
  ownerClerkId: string,
  userEmail?: string
): Promise<Shop> {
  const db = await getD1();
  const normalizedEmail = userEmail?.trim().toLowerCase() || "";
  const allRows = await db.prepare("SELECT * FROM shops").all();
  const shops = allRows.results.map(mapShop);

  const existing = shops.find(
    (s) =>
      s.ownerClerkId === ownerClerkId ||
      (normalizedEmail && s.teamEmails.some((e) => e.toLowerCase() === normalizedEmail))
  );
  if (existing) return existing;

  const uniqueSuffix = crypto.randomBytes(3).toString("hex");
  const newShop: Shop = {
    id: `shop-${Date.now()}`,
    ownerClerkId,
    teamEmails: normalizedEmail ? [normalizedEmail] : [],
    slug: `barber-${uniqueSuffix}`,
    name: "",
    barberName: "",
    logoUrl: "",
    logoSize: 52,
    accentColor: "#d97706",
    caliUrl: "",
    totalStamps: 10,
    halfwayAt: 5,
    halfwayReward: "",
    finalReward: "",
    cooldownHours: 4,
    reminderDays: 14,
    stationSecret: crypto.randomBytes(16).toString("hex"),
  };

  await db
    .prepare(
      `INSERT INTO shops (
        id, owner_clerk_id, team_emails, slug, name, barber_name,
        logo_url, logo_size, accent_color, cali_url, total_stamps,
        halfway_at, halfway_reward, final_reward, cooldown_hours,
        reminder_days, station_secret
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      newShop.id,
      newShop.ownerClerkId,
      JSON.stringify(newShop.teamEmails),
      newShop.slug,
      newShop.name,
      newShop.barberName,
      newShop.logoUrl,
      newShop.logoSize,
      newShop.accentColor,
      newShop.caliUrl,
      newShop.totalStamps,
      newShop.halfwayAt,
      newShop.halfwayReward,
      newShop.finalReward,
      newShop.cooldownHours,
      newShop.reminderDays,
      newShop.stationSecret
    )
    .run();

  return newShop;
}

export async function updateShop(slug: string, updates: Partial<Shop>): Promise<Shop | null> {
  const db = await getD1();
  const current = await getShopBySlug(slug);
  if (!current || slug === "demo") return null;

  const merged: Shop = { ...current, ...updates };
  await db
    .prepare(
      `UPDATE shops SET
        name = ?, barber_name = ?, logo_url = ?, logo_size = ?,
        team_emails = ?, accent_color = ?, cali_url = ?,
        total_stamps = ?, halfway_at = ?, halfway_reward = ?,
        final_reward = ?, cooldown_hours = ?, reminder_days = ?
       WHERE slug = ?`
    )
    .bind(
      merged.name,
      merged.barberName,
      merged.logoUrl,
      merged.logoSize,
      JSON.stringify(merged.teamEmails),
      merged.accentColor,
      merged.caliUrl,
      merged.totalStamps,
      merged.halfwayAt,
      merged.halfwayReward,
      merged.finalReward,
      merged.cooldownHours,
      merged.reminderDays,
      slug
    )
    .run();

  return merged;
}

async function recordVisit(db: D1Database, customerId: string, shopSlug: string, visitedAt: string) {
  await db
    .prepare("INSERT INTO visits (id, customer_id, shop_slug, visited_at) VALUES (?, ?, ?, ?)")
    .bind(`vis-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`, customerId, shopSlug, visitedAt)
    .run();
}

export async function getVisitsByShop(shopSlug: string): Promise<Visit[]> {
  if (shopSlug === "demo") return [];
  const db = await getD1();
  const rows = await db
    .prepare("SELECT * FROM visits WHERE shop_slug = ? ORDER BY visited_at ASC")
    .bind(shopSlug)
    .all();
  return rows.results.map((r) => ({
    id: String(r.id),
    customerId: String(r.customer_id),
    shopSlug: String(r.shop_slug),
    visitedAt: String(r.visited_at),
  }));
}

export function calculateCustomerCadence(
  customer: Customer,
  customerVisits: Visit[],
  shop: Shop
): CustomerCadence {
  const sortedTimes = customerVisits
    .map((v) => new Date(v.visitedAt).getTime())
    .filter((t) => !Number.isNaN(t))
    .sort((a, b) => a - b);

  const intervals: number[] = [];
  for (let i = 1; i < sortedTimes.length; i++) {
    const diffDays = (sortedTimes[i] - sortedTimes[i - 1]) / (1000 * 60 * 60 * 24);
    if (diffDays >= 1) {
      intervals.push(Math.min(60, Math.max(3, diffDays)));
    }
  }

  let cycleDays = shop.reminderDays;
  let isPersonal = false;

  if (intervals.length >= 1) {
    isPersonal = true;
    if (intervals.length === 1) {
      cycleDays = Math.round(intervals[0]);
    } else {
      const latest = intervals[intervals.length - 1];
      const earlierAvg =
        intervals.slice(0, -1).reduce((a, b) => a + b, 0) / (intervals.length - 1);
      cycleDays = Math.round(latest * 0.6 + earlierAvg * 0.4);
    }
  }

  const dueAtDays = isPersonal ? Math.max(4, cycleDays - 1) : shop.reminderDays;
  const daysSinceLast = Math.floor(
    (Date.now() - new Date(customer.lastVisitAt).getTime()) / (1000 * 60 * 60 * 24)
  );
  const isDue = daysSinceLast >= dueAtDays;

  const firstName = customer.firstName || customer.name.split(" ")[0] || customer.name;
  const shopLabel = shop.name || "המספרה";
  const remainingFinal = Math.max(0, shop.totalStamps - customer.stamps);

  let smartMessage = `${firstName}, הדירוג מחכה לחידוש אצל ${shopLabel} — קבע תור בקליק והתקדם ל-${shop.finalReward || "פרס הבא"} ✂️`;

  if (customer.stamps >= shop.totalStamps) {
    smartMessage = `${firstName}, ${shop.finalReward || "הפרס הגדול"} שלך מחכה למימוש אצל ${shopLabel}! שמור תור עכשיו 🎁`;
  } else if (customer.stamps === shop.totalStamps - 1) {
    smartMessage = `${firstName}, עוד תספורת אחת בלבד ו${shop.finalReward || "הפרס הגדול"} שלך! שמור לך כיסא עכשיו אצל ${shopLabel} 🎁`;
  } else if (shop.halfwayReward && customer.stamps === shop.halfwayAt - 1) {
    smartMessage = `${firstName}, עוד חותמת אחת ואתה פותח ${shop.halfwayReward}! הזמן לחדש את הדירוג אצל ${shopLabel} 🔥`;
  } else if (shop.halfwayReward && customer.stamps >= shop.halfwayAt) {
    smartMessage = `${firstName}, נשארו לך רק ${remainingFinal} תספורות ל${shop.finalReward || "פרס הגדול"}! הדירוג מחכה אצל ${shopLabel} ✂️`;
  } else if (isPersonal) {
    smartMessage = `${firstName}, הדירוג שלך בול על השעון (כל ${cycleDays} יום) — תפוס תור עכשיו אצל ${shopLabel} ✂️`;
  }

  return {
    cycleDays,
    dueAtDays,
    daysSinceLast,
    isDue,
    isPersonal,
    smartMessage,
  };
}

export async function getCustomersByShop(shopSlug: string): Promise<Customer[]> {
  if (shopSlug === "demo") return [];
  const db = await getD1();
  const rows = await db
    .prepare("SELECT * FROM customers WHERE shop_slug = ? ORDER BY last_visit_at DESC")
    .bind(shopSlug)
    .all();
  return rows.results.map(mapCustomer);
}

export async function getCustomerByPhone(shopSlug: string, phone: string): Promise<Customer | null> {
  const clean = normalizePhone(phone);
  if (!clean) return null;
  const customers = await getCustomersByShop(shopSlug);
  return customers.find((c) => normalizePhone(c.phone) === clean) || null;
}

export async function registerCustomer(
  shopSlug: string,
  firstName: string,
  lastName: string,
  phone: string
): Promise<{ customer: Customer; isNew: boolean }> {
  const existing = await getCustomerByPhone(shopSlug, phone);
  if (existing) {
    return { customer: existing, isNew: false };
  }

  const db = await getD1();
  const now = new Date().toISOString();
  const cleanFirst = firstName.trim();
  const cleanLast = lastName.trim();
  const fullName = `${cleanFirst} ${cleanLast}`.trim();

  const newCustomer: Customer = {
    id: `cust-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`,
    shopSlug,
    name: fullName,
    firstName: cleanFirst,
    lastName: cleanLast,
    phone: phone.trim(),
    stamps: 1,
    totalVisits: 1,
    halfwayClaimed: false,
    lastVisitAt: now,
    createdAt: now,
  };

  await db
    .prepare(
      `INSERT INTO customers (id, shop_slug, name, first_name, last_name, phone, stamps, total_visits, halfway_claimed, last_visit_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      newCustomer.id,
      newCustomer.shopSlug,
      newCustomer.name,
      newCustomer.firstName,
      newCustomer.lastName,
      newCustomer.phone,
      newCustomer.stamps,
      newCustomer.totalVisits,
      0,
      newCustomer.lastVisitAt,
      newCustomer.createdAt
    )
    .run();

  await recordVisit(db, newCustomer.id, shopSlug, now);
  return { customer: newCustomer, isNew: true };
}

export async function updateCustomer(
  shopSlug: string,
  customerId: string,
  updates: { firstName?: string; lastName?: string; phone?: string; stamps?: number }
): Promise<{ customer: Customer; previousStamps: number } | null> {
  const db = await getD1();
  const row = await db
    .prepare("SELECT * FROM customers WHERE id = ? AND shop_slug = ?")
    .bind(customerId, shopSlug)
    .first();
  if (!row) return null;

  const current = mapCustomer(row);
  const previousStamps = current.stamps;
  const nextFirst = typeof updates.firstName === "string" && updates.firstName.trim() ? updates.firstName.trim() : current.firstName;
  const nextLast = typeof updates.lastName === "string" ? updates.lastName.trim() : current.lastName;
  const nextFull = `${nextFirst} ${nextLast}`.trim();
  const nextPhone = typeof updates.phone === "string" && updates.phone.trim() ? updates.phone.trim() : current.phone;
  const nextStamps = typeof updates.stamps === "number" && !Number.isNaN(updates.stamps) ? Math.max(0, updates.stamps) : current.stamps;

  await db
    .prepare("UPDATE customers SET name = ?, first_name = ?, last_name = ?, phone = ?, stamps = ? WHERE id = ? AND shop_slug = ?")
    .bind(nextFull, nextFirst, nextLast, nextPhone, nextStamps, customerId, shopSlug)
    .run();

  return {
    previousStamps,
    customer: {
      ...current,
      name: nextFull,
      firstName: nextFirst,
      lastName: nextLast,
      phone: nextPhone,
      stamps: nextStamps,
    },
  };
}

export async function deleteCustomer(shopSlug: string, customerId: string): Promise<boolean> {
  const db = await getD1();
  await db.prepare("DELETE FROM visits WHERE customer_id = ? AND shop_slug = ?").bind(customerId, shopSlug).run();
  await db.prepare("DELETE FROM push_subscriptions WHERE customer_id = ? AND shop_slug = ?").bind(customerId, shopSlug).run();
  await db.prepare("DELETE FROM push_logs WHERE customer_id = ?").bind(customerId).run();
  await db.prepare("DELETE FROM customers WHERE id = ? AND shop_slug = ?").bind(customerId, shopSlug).run();
  return true;
}

export async function addStampToCustomer(
  shopSlug: string,
  customerId: string,
  options: { bypassCooldown?: boolean; redeemFinal?: boolean } = {}
): Promise<{ success: boolean; message: string; customer?: Customer; previousStamps?: number }> {
  const db = await getD1();
  const shop = await getShopBySlug(shopSlug);
  const row = await db
    .prepare("SELECT * FROM customers WHERE id = ? AND shop_slug = ?")
    .bind(customerId, shopSlug)
    .first();

  if (!shop || !row) {
    return { success: false, message: "לקוח או מספרה לא נמצאו." };
  }

  const customer = mapCustomer(row);
  const previousStamps = customer.stamps;
  const now = new Date().toISOString();

  if (options.redeemFinal) {
    if (customer.stamps < shop.totalStamps) {
      return { success: false, message: "הלקוח עדיין לא השלים את כל החותמות." };
    }
    customer.stamps = 0;
    customer.halfwayClaimed = false;
    customer.lastVisitAt = now;

    await db
      .prepare("UPDATE customers SET stamps = 0, halfway_claimed = 0, last_visit_at = ? WHERE id = ?")
      .bind(now, customer.id)
      .run();

    await recordVisit(db, customer.id, shopSlug, now);
    return { success: true, message: "הפרס הגדול מומש! הכרטיסייה אופסה לסבב חדש.", customer, previousStamps };
  }

  if (!options.bypassCooldown) {
    const hoursSinceLast =
      (Date.now() - new Date(customer.lastVisitAt).getTime()) / (1000 * 60 * 60);
    if (hoursSinceLast < shop.cooldownHours) {
      return {
        success: false,
        message: `כבר קיבלת חותמת בביקור הזה. אפשר לסרוק שוב בעוד ${Math.ceil(
          shop.cooldownHours - hoursSinceLast
        )} שעות.`,
        customer,
        previousStamps,
      };
    }
  }

  if (customer.stamps < shop.totalStamps) {
    customer.stamps += 1;
  }
  customer.totalVisits += 1;
  customer.lastVisitAt = now;

  await db
    .prepare("UPDATE customers SET stamps = ?, total_visits = ?, last_visit_at = ? WHERE id = ?")
    .bind(customer.stamps, customer.totalVisits, now, customer.id)
    .run();

  await recordVisit(db, customer.id, shopSlug, now);
  return { success: true, message: "חותמת נוספה בהצלחה!", customer, previousStamps };
}

export async function savePushSubscription(
  customerId: string,
  shopSlug: string,
  endpoint: string,
  p256dh: string,
  auth: string
) {
  const db = await getD1();
  const now = new Date().toISOString();
  await db
    .prepare(
      `INSERT INTO push_subscriptions (id, customer_id, shop_slug, endpoint, p256dh, auth, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(endpoint) DO UPDATE SET customer_id = excluded.customer_id, p256dh = excluded.p256dh, auth = excluded.auth`
    )
    .bind(`sub-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`, customerId, shopSlug, endpoint, p256dh, auth, now)
    .run();
}

export async function getPushSubscriptionsByShop(shopSlug: string): Promise<PushSubscriptionRow[]> {
  const db = await getD1();
  const rows = await db
    .prepare("SELECT * FROM push_subscriptions WHERE shop_slug = ?")
    .bind(shopSlug)
    .all();
  return rows.results.map((r) => ({
    id: String(r.id),
    customerId: String(r.customer_id),
    shopSlug: String(r.shop_slug),
    endpoint: String(r.endpoint),
    p256dh: String(r.p256dh),
    auth: String(r.auth),
  }));
}

export async function deletePushSubscription(endpoint: string) {
  const db = await getD1();
  await db.prepare("DELETE FROM push_subscriptions WHERE endpoint = ?").bind(endpoint).run();
}

export async function getLastNotifiedAt(customerId: string): Promise<string | null> {
  const db = await getD1();
  const row = await db
    .prepare("SELECT last_notified_at FROM push_logs WHERE customer_id = ?")
    .bind(customerId)
    .first<{ last_notified_at: string }>();
  return row ? row.last_notified_at : null;
}

export async function markCustomerNotified(customerId: string) {
  const db = await getD1();
  const now = new Date().toISOString();
  await db
    .prepare(
      `INSERT INTO push_logs (customer_id, last_notified_at)
       VALUES (?, ?)
       ON CONFLICT(customer_id) DO UPDATE SET last_notified_at = excluded.last_notified_at`
    )
    .bind(customerId, now)
    .run();
}