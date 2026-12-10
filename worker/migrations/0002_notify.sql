-- The "tell me when the next update opens" list.
--
-- One row per address. The address is the primary key so a second
-- signup for the same address updates the row instead of failing,
-- and so the list can never hold the same person twice.
--
-- Nothing here is read by the site. The list exists so a human can
-- read it, and so the site never has to pretend it sent an email it
-- did not send.
create table if not exists notify_signups (
  email      text not null primary key,
  source     text not null default '',
  created_at text not null default (datetime('now'))
) strict;

-- The list is read by date, newest first, so it wants an index on
-- the creation time.
create index if not exists notify_signups_created_at
  on notify_signups (created_at);
