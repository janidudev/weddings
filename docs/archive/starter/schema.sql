CREATE TABLE IF NOT EXISTS services (
 slug text PRIMARY KEY, description text NOT NULL, revision integer NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS enquiries (
 id uuid PRIMARY KEY, service text NOT NULL, email text NOT NULL,
 message text NOT NULL, created bigint NOT NULL,
 status text NOT NULL DEFAULT 'new' CHECK(status IN ('new','contacted','closed'))
);
CREATE INDEX IF NOT EXISTS enquiries_recent ON enquiries(created DESC,id DESC);
CREATE INDEX IF NOT EXISTS enquiries_service ON enquiries(service);
