-- Add the exercise_id column to the table that already exists, and
-- fill it with the part of the primary key that comes after the
-- track prefix.
alter table public.course_exercises
  add column if not exists exercise_id text not null default '' check(length(exercise_id)<=119);

update public.course_exercises
  set exercise_id = substring(id from position('--' in id) + 2)
  where exercise_id = '' and position('--' in id) > 0;

update public.course_exercises
  set exercise_id = id
  where exercise_id = '';
