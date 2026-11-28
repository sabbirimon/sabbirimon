-- The accounts in the project and the providers they signed up with.
select id, email, created_at,
       (select string_agg(provider::text, ',') from auth.identities i where i.user_id = u.id) as providers
from auth.users u
order by created_at;

-- The site editors table, with the email of each editor.
select e.id, u.email
from public.site_editors e
join auth.users u on u.id = e.id;
