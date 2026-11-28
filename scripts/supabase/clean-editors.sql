-- The editor table is rebuilt from the allowlist. The account that
-- used to be on the table is not on the list, so it is taken off.
delete from public.site_editors e
  where not exists (
    select 1 from auth.users u
    where u.id = e.id
      and lower(u.email) = any (select email from public.admin_emails)
  );

-- The allowlist itself.
select email, added_at from public.admin_emails order by email;

-- The editors that are on the table now, with their addresses.
select e.id, u.email
from public.site_editors e
join auth.users u on u.id = e.id
order by u.email;
