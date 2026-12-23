CREATE TABLE IF NOT EXISTS enquiries (
  id            SERIAL PRIMARY KEY,
  student       TEXT NOT NULL,
  parent        TEXT NOT NULL,
  phone         TEXT NOT NULL,
  email         TEXT NOT NULL,
  current_class TEXT NOT NULL,
  course        TEXT NOT NULL,
  batch         TEXT NOT NULL,
  message       TEXT NOT NULL DEFAULT '',
  demo          BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subscribers (
  email      TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
