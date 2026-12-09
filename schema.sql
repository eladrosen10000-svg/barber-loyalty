-- schema.sql
CREATE TABLE IF NOT EXISTS shops (
  id TEXT PRIMARY KEY,
  owner_clerk_id TEXT NOT NULL,
  team_emails TEXT NOT NULL DEFAULT '[]',
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  barber_name TEXT NOT NULL,
  logo_url TEXT NOT NULL DEFAULT '',
  logo_size INTEGER NOT NULL DEFAULT 52,
  accent_color TEXT NOT NULL DEFAULT '#d97706',
  cali_url TEXT NOT NULL DEFAULT '',
  total_stamps INTEGER NOT NULL DEFAULT 10,
  halfway_at INTEGER NOT NULL DEFAULT 5,
  halfway_reward TEXT NOT NULL DEFAULT '',
  final_reward TEXT NOT NULL DEFAULT '',
  cooldown_hours INTEGER NOT NULL DEFAULT 4,
  reminder_days INTEGER NOT NULL DEFAULT 14,
  station_secret TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  shop_slug TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  stamps INTEGER NOT NULL DEFAULT 1,
  total_visits INTEGER NOT NULL DEFAULT 1,
  halfway_claimed INTEGER NOT NULL DEFAULT 0,
  last_visit_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);