CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_code TEXT NOT NULL,
  booking_date DATE NOT NULL,
  session_time TEXT NOT NULL CHECK (session_time IN ('19:00', '20:00', '21:00', '22:00')),
  customer_name TEXT NOT NULL,
  customer_wa TEXT NOT NULL,
  customer_email TEXT,
  main_service TEXT NOT NULL,
  addons TEXT[] DEFAULT '{}',
  total_price INTEGER NOT NULL,
  status TEXT DEFAULT 'booked' CHECK (status IN ('booked', 'locked_by_barber')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_booking_slot UNIQUE (booking_date, session_time)
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

ALTER TABLE app_settings DISABLE ROW LEVEL SECURITY;
