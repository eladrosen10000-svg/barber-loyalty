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
  phone: string;
  stamps: number;
  totalVisits: number;
  halfwayClaimed: boolean;
  lastVisitAt: string;
  createdAt: string;
}

async function getD1(): Promise<D1Database> {
  const { env } = await getCloudflareContext({ async: true });
  return (env as { DB: D1Database }).DB;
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
  return {
    id: String(row.id),
    shopSlug: String(row.shop_slug),
    name: String(row.name),
    phone: String(row.phone),
    stamps: Number(row.stamps ?? 0),
    totalVisits: Number(row.total_visits ?? 0),
    halfwayClaimed: Boolean(row.halfway_claimed),
    lastVisitAt: String(row.last_visit_at),
    createdAt: String(row.created_at),
  };
}

async function ensureDemoShopSeeded(db: D1Database) {
  const existing = await db.prepare("SELECT id FROM shops LIMIT 1").first();
  if (existing) return;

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
      "shop-demo-1",
      "demo",
      "[]",
      "matan-the-barber",
      "מתן דה ברבר",
      "מתן",
      "",
      52,
      "#d97706",
      "https://caliapp.co.il/",
      10,
      5,
      "50% הנחה לתספורת",
      "תספורת מלאה חינם",
      4,
      14,
      "fadeclub-secret-key-2026"
    )
    .run();

  const daysAgo16 = new Date(Date.now() - 16 * 24 * 60 * 60 * 1000).toISOString();
  const daysAgo3 = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();
  const daysAgo45 = new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString();

  await db
    .prepare(
      `INSERT INTO customers (id, shop_slug, name, phone, stamps, total_visits, halfway_claimed, last_visit_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind("cust-1", "matan-the-barber", "יוסי לוי", "050-1234567", 4, 4, 0, daysAgo16, daysAgo45)
    .run();

  await db
    .prepare(
      `INSERT INTO customers (id, shop_slug, name, phone, stamps, total_visits, halfway_claimed, last_visit_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind("cust-2", "matan-the-barber", "איתי מזרחי", "052-7654321", 8, 8, 1, daysAgo3, daysAgo45)
    .run();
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

export async function getShopBySlug(slug: string): Promise<Shop | null> {
  const db = await getD1();
  await ensureDemoShopSeeded(db);
  const row = await db.prepare("SELECT * FROM shops WHERE slug = ?").bind(slug).first();
  return row ? mapShop(row) : null;
}

export async function getOrCreateShopForOwner(
  ownerClerkId: string,
  userEmail?: string
): Promise<Shop> {
  const db = await getD1();
  await ensureDemoShopSeeded(db);

  const normalizedEmail = userEmail?.trim().toLowerCase() || "";
  const allRows = await db.prepare("SELECT * FROM shops").all();
  const shops = allRows.results.map(mapShop);

  const existing = shops.find(
    (s) =>
      s.ownerClerkId === ownerClerkId ||
      (normalizedEmail && s.teamEmails.some((e) => e.toLowerCase() === normalizedEmail))
  );
  if (existing) return existing;

  const demoShop = shops.find((s) => s.ownerClerkId === "demo");
  if (demoShop) {
    const updatedEmails =
      normalizedEmail && !demoShop.teamEmails.includes(normalizedEmail)
        ? [...demoShop.teamEmails, normalizedEmail]
        : demoShop.teamEmails;

    await db
      .prepare("UPDATE shops SET owner_clerk_id = ?, team_emails = ? WHERE id = ?")
      .bind(ownerClerkId, JSON.stringify(updatedEmails), demoShop.id)
      .run();

    return { ...demoShop, ownerClerkId, teamEmails: updatedEmails };
  }

  const newShop: Shop = {
    id: `shop-${Date.now()}`,
    ownerClerkId,
    teamEmails: normalizedEmail ? [normalizedEmail] : [],
    slug: `barber-${Date.now().toString().slice(-4)}`,
    name: "המספרה שלי",
    barberName: "הספר הראשי",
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
  if (!current) return null;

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

export async function getCustomersByShop(shopSlug: string): Promise<Customer[]> {
  const db = await getD1();
  const rows = await db
    .prepare("SELECT * FROM customers WHERE shop_slug = ? ORDER BY last_visit_at DESC")
    .bind(shopSlug)
    .all();
  return rows.results.map(mapCustomer);
}

export async function getCustomerByPhone(shopSlug: string, phone: string): Promise<Customer | null> {
  const clean = phone.replace(/\D/g, "");
  const customers = await getCustomersByShop(shopSlug);
  return customers.find((c) => c.phone.replace(/\D/g, "") === clean) || null;
}

export async function registerCustomer(
  shopSlug: string,
  name: string,
  phone: string
): Promise<Customer> {
  const existing = await getCustomerByPhone(shopSlug, phone);
  if (existing) return existing;

  const db = await getD1();
  const now = new Date().toISOString();
  const newCustomer: Customer = {
    id: `cust-${Date.now()}`,
    shopSlug,
    name: name.trim(),
    phone: phone.trim(),
    stamps: 1,
    totalVisits: 1,
    halfwayClaimed: false,
    lastVisitAt: now,
    createdAt: now,
  };

  await db
    .prepare(
      `INSERT INTO customers (id, shop_slug, name, phone, stamps, total_visits, halfway_claimed, last_visit_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      newCustomer.id,
      newCustomer.shopSlug,
      newCustomer.name,
      newCustomer.phone,
      newCustomer.stamps,
      newCustomer.totalVisits,
      0,
      newCustomer.lastVisitAt,
      newCustomer.createdAt
    )
    .run();

  return newCustomer;
}

export async function addStampToCustomer(
  shopSlug: string,
  customerId: string,
  options: { bypassCooldown?: boolean; redeemFinal?: boolean } = {}
): Promise<{ success: boolean; message: string; customer?: Customer }> {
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

    return { success: true, message: "הפרס הגדול מומש! הכרטיסייה אופסה לסבב חדש.", customer };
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

  return { success: true, message: "חותמת נוספה בהצלחה!", customer };
}