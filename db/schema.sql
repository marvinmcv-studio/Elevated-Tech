-- Bookings for the free 20-minute call. One row per slot: the PRIMARY KEY on slot_start
-- makes double-booking impossible, even with two requests at the same moment.
CREATE TABLE IF NOT EXISTS bookings (
  slot_start INTEGER PRIMARY KEY,      -- ms since epoch, UTC
  created_at INTEGER NOT NULL,
  meeting TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT,
  business TEXT,
  needs TEXT,
  notes TEXT,
  ref TEXT,
  tz TEXT
);
