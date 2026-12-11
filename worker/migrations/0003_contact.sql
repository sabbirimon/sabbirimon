-- The "get in touch" form on the Ticket Rush pages.
--
-- One row per message. A visitor fills in the form, the Worker validates it
-- and writes it here, and a human reads the table. The site never pretends
-- it sent a message it did not send.
--
-- The address and the name are personal data, so the endpoint only ever
-- reports a count - never an address - when it is read.
create table if not exists contact_messages (
  id         integer primary key autoincrement,
  name       text not null default '',
  email      text not null default '',
  org        text not null default '',
  role       text not null default '',
  size       text not null default '',
  msg        text not null default '',
  call       integer not null default 0,
  times      text not null default '',
  created_at text not null default (datetime('now'))
) strict;

-- The list is read newest first, so it wants an index on the creation time.
create index if not exists contact_messages_created_at
  on contact_messages (created_at);
