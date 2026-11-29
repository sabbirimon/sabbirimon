-- The tables the edge Worker keeps for the site.
--
-- The site used to keep a learner's progress in the browser only, so
-- clearing the cache lost it. These tables are the server-side copy.
-- The browser still keeps a local copy and still works with no
-- network at all; the server copy is what lets a learner move
-- between devices.
--
-- Every table is STRICT, so a column cannot hold a value of the
-- wrong type. That turns a mistake into a clear error instead of a
-- quiet wrong answer.
--
-- The tables are named without a schema. D1 has no schemas of its
-- own: it has one database, and the names in here are the names the
-- Worker asks for.

-- The progress of one learner on one exercise.
--
-- A learner is identified by a key the browser generates and keeps.
-- The key is not an account and not a name: it is an opaque string
-- that only the browser that made it knows.
create table if not exists learning_progress (
  learner text not null,
  track text not null,
  exercise text not null,
  correct integer not null default 0,
  attempts integer not null default 0,
  xp integer not null default 0,
  updated_at text not null default (datetime('now')),
  primary key (learner, track, exercise)
) strict;

-- A row per learner, holding the total. The Worker keeps this in step
-- with the rows above so that the workbench does not have to add up
-- every exercise to show a total.
create table if not exists learning_totals (
  learner text not null primary key,
  xp integer not null default 0,
  completed integer not null default 0,
  updated_at text not null default (datetime('now'))
) strict;

-- The daily question of the arcade, and who has done it.
--
-- The date is the key, so each day is one row and the row is written
-- once. The winner is the learner with the most points on that day.
create table if not exists daily_scores (
  day text not null,
  learner text not null,
  score integer not null default 0,
  updated_at text not null default (datetime('now')),
  primary key (day, learner)
) strict;

-- An index for the leaderboard, which always asks for the best
-- scores of a day in order.
create index if not exists daily_scores_by_day
  on daily_scores (day, score desc);
