-- The exercise ids now carry the track as a prefix, so that one track
-- cannot overwrite another. The old rows are removed and the new
-- column is added in one go. The rows are written again by
-- scripts/sync-courses.mjs straight after this.
delete from public.course_exercises;

alter table public.course_exercises
  add column if not exists exercise_id text not null default '' check(length(exercise_id)<=119);
