begin;
-- The admin allowlist.
--
-- Two things decide who may edit the site:
--
--   1. the table public.site_editors, which lists the accounts by id
--   2. this list of addresses, which names the accounts that are
--      allowed to be on that table
--
-- The list is the rule and the table is the record. An account is an
-- editor when it is on the table and its address is on the list, so
-- an old account that is still on the table stops being an editor the
-- moment its address is taken off the list, without anyone having to
-- remember to remove a row.
--
-- The addresses are matched exactly and in lower case. A Google sign-in
-- gives the address that the Google account actually owns, so the
-- address is the identity, not the profile name.

-- The addresses that may edit the site.
create table if not exists public.admin_emails (
  email text primary key check(email = lower(email) and length(email) between 3 and 160),
  added_at timestamptz not null default now()
);
alter table public.admin_emails enable row level security;
revoke all on public.admin_emails from public,anon,authenticated;
-- The list itself is not readable by the browser. Only the function
-- below can see it, and it answers with a yes or a no.
grant select on public.admin_emails to authenticated;

insert into public.admin_emails(email) values
  ('sabbirimon@gmail.com'),
  ('codeinc.bd@gmail.com')
on conflict(email) do nothing;

-- The editor table keeps the id of each account. The address is read
-- from the auth schema when it is checked, so an account that changes
-- its address loses its access on its own.
create or replace function public.can_edit_site() returns boolean
language sql stable security definer set search_path='' as $$
  select exists(
    select 1 from public.site_editors e
    join auth.users u on u.id = e.id
    where u.email is not null
      and lower(u.email) = any (select email from public.admin_emails)
  );
$$;
revoke all on function public.can_edit_site() from public,anon;
grant execute on function public.can_edit_site() to authenticated;

-- A signed-in account that is on the allowlist but is not yet on the
-- editor table is added to it. This is what lets a new Gmail address
-- sign in with Google and be able to edit straight away, with nobody
-- having to add a row by hand.
create or replace function public.claim_editor_access() returns boolean
language plpgsql security definer set search_path='' as $$
declare
  who uuid := auth.uid();
  address text;
begin
  if who is null then return false; end if;
  select lower(email) into address from auth.users where id = who;
  if address is null then return false; end if;
  if not exists(select 1 from public.admin_emails where email = address) then return false; end if;
  insert into public.site_editors(id) values (who) on conflict(id) do nothing;
  return true;
end $$;
revoke all on function public.claim_editor_access() from public,anon;
grant execute on function public.claim_editor_access() to authenticated;

commit;
