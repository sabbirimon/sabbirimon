begin;
-- Run in the IMON World Supabase SQL editor.
--
-- This adds the course curriculum to the admin panel. Until now the panel
-- could edit the four site notices, the generic library items, the site
-- preferences and the member list, but not the courses themselves.
--
-- The tables here mirror the way the content is written on disk:
--
--   course_tracks    one row per track, the same shape as docs/lab-tracks.js
--   course_chapters  one row per chapter of a track, the same shape as the
--                    chapter modules in docs/*-chapters.js
--   course_exercises one row per exercise of a track, the same shape as
--                    docs/data/lab-track-<id>.json
--   course_questions one row per question of a quiz bank
--   course_cases     one row per case of an exam paper
--
-- Every table has the same three columns for the admin panel: a slug to
-- key the row, a revision number so two editors cannot overwrite each
-- other, and a published flag so a draft is invisible to learners.

create table if not exists public.course_tracks (
  id text primary key check(id ~ '^[a-z0-9][a-z0-9-]{0,59}$'),
  title text not null check(length(trim(title)) between 1 and 120),
  subject text not null default '' check(length(subject)<=200),
  summary text not null default '' check(length(summary)<=1000),
  lab text not null default '' check(length(lab)<=120),
  chapters text not null default '' check(length(chapters)<=120),
  quiz text not null default '' check(length(quiz)<=60),
  exam text not null default '' check(length(exam)<=60),
  editor text not null default '' check(length(editor)<=60),
  accent text not null default 'mint' check(length(accent)<=30),
  published boolean not null default false,
  revision integer not null default 1 check(revision>=1)
);
alter table public.course_tracks enable row level security;
revoke all on public.course_tracks from public,anon,authenticated;
grant select on public.course_tracks to anon,authenticated;
drop policy if exists course_tracks_public on public.course_tracks;
create policy course_tracks_public on public.course_tracks for select using(published);
drop policy if exists course_tracks_edit on public.course_tracks;
create policy course_tracks_edit on public.course_tracks for select to authenticated using(public.can_edit_site());

create table if not exists public.course_chapters (
  id text primary key check(id ~ '^[a-z0-9][a-z0-9-]{0,119}$'),
  track text not null references public.course_tracks(id) on delete cascade,
  title text not null check(length(trim(title)) between 1 and 160),
  goal text not null default '' check(length(goal)<=1000),
  outcome text not null default '' check(length(outcome)<=1000),
  material jsonb not null default '[]'::jsonb check(jsonb_typeof(material)='array'),
  exam text not null default '' check(length(exam)<=2000),
  published boolean not null default false,
  revision integer not null default 1 check(revision>=1)
);
alter table public.course_chapters enable row level security;
revoke all on public.course_chapters from public,anon,authenticated;
grant select on public.course_chapters to anon,authenticated;
drop policy if exists course_chapters_public on public.course_chapters;
create policy course_chapters_public on public.course_chapters for select using(published);
drop policy if exists course_chapters_edit on public.course_chapters;
create policy course_chapters_edit on public.course_chapters for select to authenticated using(public.can_edit_site());

create table if not exists public.course_exercises (
  id text primary key check(id ~ '^[a-z0-9][a-z0-9-]{0,119}$'),
  -- The id the exercise has in its track file on disk. Two tracks can
  -- use the same exercise id, so the primary key above carries the
  -- track as well and this column keeps the original.
  exercise_id text not null default '' check(length(exercise_id)<=119),
  track text not null references public.course_tracks(id) on delete cascade,
  chapter text not null check(length(chapter)<=200),
  title text not null check(length(trim(title)) between 1 and 200),
  brief text not null default '' check(length(brief)<=4000),
  language text not null default '' check(length(language)<=40),
  xp integer not null default 20 check(xp between 0 and 500),
  starter jsonb not null default '{}'::jsonb check(jsonb_typeof(starter)='object'),
  must_contain jsonb not null default '[]'::jsonb check(jsonb_typeof(must_contain)='array'),
  must_match jsonb not null default '[]'::jsonb check(jsonb_typeof(must_match)='array'),
  origin text not null default '' check(length(origin)<=300),
  published boolean not null default false,
  revision integer not null default 1 check(revision>=1)
);
alter table public.course_exercises enable row level security;
revoke all on public.course_exercises from public,anon,authenticated;
grant select on public.course_exercises to anon,authenticated;
drop policy if exists course_exercises_public on public.course_exercises;
create policy course_exercises_public on public.course_exercises for select using(published);
drop policy if exists course_exercises_edit on public.course_exercises;
create policy course_exercises_edit on public.course_exercises for select to authenticated using(public.can_edit_site());

create table if not exists public.course_questions (
  id bigint generated always as identity primary key,
  track text not null check(length(track)<=60),
  position integer not null default 0 check(position>=0),
  prompt text not null check(length(trim(prompt)) between 1 and 800),
  options jsonb not null check(jsonb_typeof(options)='array' and jsonb_array_length(options) between 2 and 8),
  answer integer not null check(answer>=0),
  explanation text not null default '' check(length(explanation)<=2000),
  published boolean not null default false,
  revision integer not null default 1 check(revision>=1),
  unique(track,position)
);
alter table public.course_questions enable row level security;
revoke all on public.course_questions from public,anon,authenticated;
grant select on public.course_questions to anon,authenticated;
drop policy if exists course_questions_public on public.course_questions;
create policy course_questions_public on public.course_questions for select using(published);
drop policy if exists course_questions_edit on public.course_questions;
create policy course_questions_edit on public.course_questions for select to authenticated using(public.can_edit_site());

create table if not exists public.course_cases (
  id bigint generated always as identity primary key,
  track text not null check(length(track)<=60),
  position integer not null default 0 check(position>=0),
  title text not null check(length(trim(title)) between 1 and 200),
  brief text not null default '' check(length(brief)<=4000),
  tasks jsonb not null check(jsonb_typeof(tasks)='array'),
  published boolean not null default false,
  revision integer not null default 1 check(revision>=1),
  unique(track,position)
);
alter table public.course_cases enable row level security;
revoke all on public.course_cases from public,anon,authenticated;
grant select on public.course_cases to anon,authenticated;
drop policy if exists course_cases_public on public.course_cases;
create policy course_cases_public on public.course_cases for select using(published);
drop policy if exists course_cases_edit on public.course_cases;
create policy course_cases_edit on public.course_cases for select to authenticated using(public.can_edit_site());

create table if not exists public.course_content_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  action text not null,
  target text not null
);
alter table public.course_content_log enable row level security;
revoke all on public.course_content_log from public,anon,authenticated;

-- The operations the admin panel calls. They are separate from
-- manage_site so that the curriculum has its own permission check and
-- its own audit trail, and so a mistake in one cannot touch the other.
create or replace function public.manage_course(op text, args jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  target_id text=args->>'id';
  target_track text=args->>'track';
  doc jsonb=args->'item';
  row_key text; rev int; out jsonb; count_rows int; exercise_doc jsonb;
begin
  if not public.can_edit_site() then raise exception 'Owner required' using errcode='42501'; end if;

  if op='overview' then
    select jsonb_build_object(
      'tracks',(select coalesce(jsonb_agg(to_jsonb(t)-'revision' order by id),'[]') from public.course_tracks t),
      'chapters',(select count(*) from public.course_chapters),
      'exercises',(select count(*) from public.course_exercises),
      'questions',(select count(*) from public.course_questions),
      'cases',(select count(*) from public.course_cases)
    ) into out; return out;

  elsif op='list' then
    if target_track is null then raise exception 'Pick a track first'; end if;
    select jsonb_build_object(
      'chapters',(select coalesce(jsonb_agg(to_jsonb(c)-'revision' order by title),'[]') from public.course_chapters c where c.track=target_track),
      'exercises',(select coalesce(jsonb_agg(to_jsonb(e)-'revision' order by chapter,id),'[]') from public.course_exercises e where e.track=target_track),
      'questions',(select coalesce(jsonb_agg(to_jsonb(q)-'revision' order by position),'[]') from public.course_questions q where q.track=target_track),
      'cases',(select coalesce(jsonb_agg(to_jsonb(c)-'revision' order by position),'[]') from public.course_cases c where c.track=target_track)
    ) into out; return out;

  elsif op='save-track' then
    if target_id !~ '^[a-z0-9][a-z0-9-]{0,59}$' then raise exception 'The track id must be lowercase letters, numbers and dashes'; end if;
    if jsonb_typeof(doc->'title') is distinct from 'string' or length(trim(doc->>'title')) not between 1 and 120 then raise exception 'Give the track a title'; end if;
    if (args->>'revision')::int=0 then
      insert into public.course_tracks(id,title,subject,summary,lab,chapters,quiz,exam,editor,accent,published)
      values(target_id,doc->>'title',coalesce(doc->>'subject',''),coalesce(doc->>'summary',''),coalesce(doc->>'lab',''),
        coalesce(doc->>'chapters',''),coalesce(doc->>'quiz',''),coalesce(doc->>'exam',''),coalesce(doc->>'editor',''),
        coalesce(doc->>'accent','mint'),coalesce((doc->>'published')::boolean,false)) returning revision into rev;
    else
      update public.course_tracks set title=doc->>'title',subject=coalesce(doc->>'subject',''),summary=coalesce(doc->>'summary',''),
        lab=coalesce(doc->>'lab',''),chapters=coalesce(doc->>'chapters',''),quiz=coalesce(doc->>'quiz',''),exam=coalesce(doc->>'exam',''),
        editor=coalesce(doc->>'editor',''),accent=coalesce(doc->>'accent','mint'),published=coalesce((doc->>'published')::boolean,false),
        revision=revision+1 where id=target_id and revision=(args->>'revision')::int returning revision into rev;
      if not found then raise exception 'Revision conflict. Reload before saving.'; end if;
    end if;
    insert into public.course_content_log(action,target) values('save-track',target_id);
    return jsonb_build_object('revision',rev);

  elsif op='save-chapter' then
    if target_id !~ '^[a-z0-9][a-z0-9-]{0,119}$' then raise exception 'The chapter id must be lowercase letters, numbers and dashes'; end if;
    if not exists(select 1 from public.course_tracks where id=target_track) then raise exception 'Save the track before its chapters'; end if;
    if jsonb_typeof(doc->'title') is distinct from 'string' or length(trim(doc->>'title')) not between 1 and 160 then raise exception 'Give the chapter a title'; end if;
    if jsonb_typeof(coalesce(doc->'material','[]'::jsonb)) is distinct from 'array' then raise exception 'The study material must be a list of blocks'; end if;
    if (args->>'revision')::int=0 then
      insert into public.course_chapters(id,track,title,goal,outcome,material,exam,published)
      values(target_id,target_track,doc->>'title',coalesce(doc->>'goal',''),coalesce(doc->>'outcome',''),
        coalesce(doc->'material','[]'::jsonb),coalesce(doc->>'exam',''),coalesce((doc->>'published')::boolean,false)) returning revision into rev;
    else
      update public.course_chapters set title=doc->>'title',goal=coalesce(doc->>'goal',''),outcome=coalesce(doc->>'outcome',''),
        material=coalesce(doc->'material','[]'::jsonb),exam=coalesce(doc->>'exam',''),published=coalesce((doc->>'published')::boolean,false),
        revision=revision+1 where id=target_id and revision=(args->>'revision')::int returning revision into rev;
      if not found then raise exception 'Revision conflict. Reload before saving.'; end if;
    end if;
    insert into public.course_content_log(action,target) values('save-chapter',target_id);
    return jsonb_build_object('revision',rev);

  elsif op='save-exercise' then
    if target_id !~ '^[a-z0-9][a-z0-9-]{0,119}$' then raise exception 'The exercise id must be lowercase letters, numbers and dashes'; end if;
    if not exists(select 1 from public.course_tracks where id=target_track) then raise exception 'Save the track before its exercises'; end if;
    if jsonb_typeof(doc->'title') is distinct from 'string' or length(trim(doc->>'title')) not between 1 and 200 then raise exception 'Give the exercise a title'; end if;
    if jsonb_typeof(coalesce(doc->'starter','{}'::jsonb)) is distinct from 'object' then raise exception 'The starter code must be a set of files'; end if;
    if jsonb_typeof(coalesce(doc->'mustContain','[]'::jsonb)) is distinct from 'array' then raise exception 'The must-contain list must be a list'; end if;
    if jsonb_typeof(coalesce(doc->'mustMatch','[]'::jsonb)) is distinct from 'array' then raise exception 'The must-match list must be a list'; end if;
    if (args->>'revision')::int=0 then
      insert into public.course_exercises(id,exercise_id,track,chapter,title,brief,language,xp,starter,must_contain,must_match,origin,published)
      values(target_id,coalesce(doc->>'exerciseId',''),target_track,coalesce(doc->>'chapter',''),doc->>'title',coalesce(doc->>'brief',''),coalesce(doc->>'language',''),
        coalesce((doc->>'xp')::int,20),coalesce(doc->'starter','{}'::jsonb),coalesce(doc->'mustContain','[]'::jsonb),
        coalesce(doc->'mustMatch','[]'::jsonb),coalesce(doc->>'origin',''),coalesce((doc->>'published')::boolean,false)) returning revision into rev;
    else
      update public.course_exercises set chapter=coalesce(doc->>'chapter',''),title=doc->>'title',brief=coalesce(doc->>'brief',''),
        language=coalesce(doc->>'language',''),xp=coalesce((doc->>'xp')::int,20),starter=coalesce(doc->'starter','{}'::jsonb),
        must_contain=coalesce(doc->'mustContain','[]'::jsonb),must_match=coalesce(doc->'mustMatch','[]'::jsonb),
        origin=coalesce(doc->>'origin',''),published=coalesce((doc->>'published')::boolean,false),
        revision=revision+1 where id=target_id and revision=(args->>'revision')::int returning revision into rev;
      if not found then raise exception 'Revision conflict. Reload before saving.'; end if;
    end if;
    insert into public.course_content_log(action,target) values('save-exercise',target_id);
    return jsonb_build_object('revision',rev);

  elsif op='save-question' then
    if not exists(select 1 from public.course_tracks where id=target_track) then raise exception 'Save the track before its questions'; end if;
    if jsonb_typeof(doc->'prompt') is distinct from 'string' or length(trim(doc->>'prompt')) not between 1 and 800 then raise exception 'Give the question a prompt'; end if;
    if jsonb_typeof(doc->'options') is distinct from 'array' or jsonb_array_length(doc->'options') not between 2 and 8 then raise exception 'A question needs between two and eight options'; end if;
    if (doc->>'answer') is null or (doc->>'answer')::int<0 or (doc->>'answer')::int>=jsonb_array_length(doc->'options') then raise exception 'Pick one of the options as the answer'; end if;
    if jsonb_typeof(doc->'options')='array' then
      for row_key in select jsonb_array_elements_text(doc->'options') loop
        if length(trim(row_key))=0 then raise exception 'An option cannot be empty'; end if;
      end loop;
    end if;
    if (args->>'id') is null or (args->>'id')='' then
      insert into public.course_questions(track,position,prompt,options,answer,explanation,published)
      values(target_track,coalesce((doc->>'position')::int,(select coalesce(max(position),-1)+1 from public.course_questions where track=target_track)),
        doc->>'prompt',doc->'options',(doc->>'answer')::int,coalesce(doc->>'explanation',''),coalesce((doc->>'published')::boolean,false)) returning revision into rev;
    else
      update public.course_questions set prompt=doc->>'prompt',options=doc->'options',answer=(doc->>'answer')::int,
        explanation=coalesce(doc->>'explanation',''),published=coalesce((doc->>'published')::boolean,false),
        revision=revision+1 where id=(args->>'id')::bigint and revision=(args->>'revision')::int returning revision into rev;
      if not found then raise exception 'Revision conflict. Reload before saving.'; end if;
    end if;
    insert into public.course_content_log(action,target) values('save-question',target_track);
    return jsonb_build_object('revision',rev);

  elsif op='save-case' then
    if not exists(select 1 from public.course_tracks where id=target_track) then raise exception 'Save the track before its exam cases'; end if;
    if jsonb_typeof(doc->'title') is distinct from 'string' or length(trim(doc->>'title')) not between 1 and 200 then raise exception 'Give the case a title'; end if;
    if jsonb_typeof(coalesce(doc->'tasks','[]'::jsonb)) is distinct from 'array' then raise exception 'The case needs a list of tasks'; end if;
    if (args->>'id') is null or (args->>'id')='' then
      insert into public.course_cases(track,position,title,brief,tasks,published)
      values(target_track,coalesce((doc->>'position')::int,(select coalesce(max(position),-1)+1 from public.course_cases where track=target_track)),
        doc->>'title',coalesce(doc->>'brief',''),coalesce(doc->'tasks','[]'::jsonb),coalesce((doc->>'published')::boolean,false)) returning revision into rev;
    else
      update public.course_cases set title=doc->>'title',brief=coalesce(doc->>'brief',''),tasks=coalesce(doc->'tasks','[]'::jsonb),
        published=coalesce((doc->>'published')::boolean,false),
        revision=revision+1 where id=(args->>'id')::bigint and revision=(args->>'revision')::int returning revision into rev;
      if not found then raise exception 'Revision conflict. Reload before saving.'; end if;
    end if;
    insert into public.course_content_log(action,target) values('save-case',target_track);
    return jsonb_build_object('revision',rev);

  elsif op='delete' then
    if target_id is null or target_id='' then raise exception 'Nothing to delete'; end if;
    if args->>'confirm' is distinct from target_id then raise exception 'Type the exact id to confirm'; end if;
    -- Each delete says how many rows it removed, so a stale revision
    -- is caught rather than silently doing nothing.
    if args->>'kind'='chapter' then
      delete from public.course_chapters where id=target_id and revision=(args->>'revision')::int;
    elsif args->>'kind'='exercise' then
      delete from public.course_exercises where id=target_id and revision=(args->>'revision')::int;
    elsif args->>'kind'='question' then
      delete from public.course_questions where id=(args->>'id')::bigint and revision=(args->>'revision')::int;
    elsif args->>'kind'='case' then
      delete from public.course_cases where id=(args->>'id')::bigint and revision=(args->>'revision')::int;
    elsif args->>'kind'='track' then
      delete from public.course_tracks where id=target_id and revision=(args->>'revision')::int;
    else raise exception 'Unknown content kind'; end if;
    if not found then raise exception 'Revision conflict. Reload before deleting.'; end if;
    insert into public.course_content_log(action,target) values('delete-'||args->>'kind',target_id);
    return 'true'::jsonb;

  elsif op='import' then
    -- Bring a whole track in from a document the editor pastes in. The
    -- document is the same shape the track file uses on disk, so the
    -- exercises come across with their own chapter, title and checks.
    if jsonb_typeof(doc->'exercises') is distinct from 'array' then raise exception 'The document needs an exercises list'; end if;
    if target_track !~ '^[a-z0-9][a-z0-9-]{0,59}$' then raise exception 'Pick a track id first'; end if;
    if not exists(select 1 from public.course_tracks where id=target_track) then raise exception 'The track does not exist yet. Save the track first.'; end if;
    select count(*) into count_rows from jsonb_array_elements(doc->'exercises') e where jsonb_typeof(e->'id') is distinct from 'string'
      or (e->>'id') !~ '^[a-z0-9][a-z0-9-]{0,119}$';
    if count_rows>0 then raise exception 'Every exercise needs an id of lowercase letters, numbers and dashes'; end if;
    -- A duplicate id inside one document would make the count wrong, so
    -- it is caught before anything is written.
    select count(*) into count_rows from (
      select e->>'id' as id from jsonb_array_elements(doc->'exercises') e group by e->>'id' having count(*)>1
    ) d;
    if count_rows>0 then raise exception 'The same exercise id appears twice in the document'; end if;
    for exercise_doc in select value from jsonb_array_elements(doc->'exercises') loop
      insert into public.course_exercises(id,exercise_id,track,chapter,title,brief,language,xp,starter,must_contain,must_match,origin,published)
      values(target_track||'--'||exercise_doc->>'id',coalesce(exercise_doc->>'id',''),target_track,coalesce(exercise_doc->>'chapter',''),coalesce(exercise_doc->>'title',exercise_doc->>'id'),
        coalesce(exercise_doc->>'brief',''),coalesce(exercise_doc->>'language',''),coalesce((exercise_doc->>'xp')::int,20),
        coalesce(exercise_doc->'starter','{}'::jsonb),coalesce(exercise_doc->'mustContain','[]'::jsonb),
        coalesce(exercise_doc->'mustMatch','[]'::jsonb),coalesce(exercise_doc->>'origin',''),
        coalesce((exercise_doc->>'published')::boolean,false))
      on conflict(id) do update set track=excluded.track,chapter=excluded.chapter,title=excluded.title,brief=excluded.brief,
        language=excluded.language,xp=excluded.xp,starter=excluded.starter,must_contain=excluded.must_contain,
        must_match=excluded.must_match,origin=excluded.origin,revision=public.course_exercises.revision+1;
    end loop;
    insert into public.course_content_log(action,target) values('import',target_track);
    return jsonb_build_object('imported',jsonb_array_length(doc->'exercises'));

  elsif op='export' then
    -- The whole track as one document, the same shape the track file
    -- uses, so it can be checked in or pasted back in.
    select jsonb_build_object('exercises',(select coalesce(jsonb_agg(jsonb_build_object(
      'id',e.exercise_id,'chapter',e.chapter,'title',e.title,'brief',e.brief,'language',e.language,'xp',e.xp,
      'starter',e.starter,'mustContain',e.must_contain,'mustMatch',e.must_match,'origin',e.origin) order by e.id),'[]')
      from public.course_exercises e where e.track=target_track)) into out;
    return out;

  elsif op='log' then
    select coalesce(jsonb_agg(to_jsonb(l)),'[]') into out from (
      select id,at,action,target from public.course_content_log order by id desc limit 100
    ) l; return out;

  else raise exception 'Unknown operation'; end if;
  return 'true'::jsonb;
end $$;
revoke all on function public.manage_course(text,jsonb) from public,anon;
grant execute on function public.manage_course(text,jsonb) to authenticated;
commit;
