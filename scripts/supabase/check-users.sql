-- Every account in the project, with the providers it signed up with.
select u.id, u.email, u.created_at,
       (select string_agg(i.provider::text, ',') from auth.identities i where i.user_id = u.id) as providers,
       (select count(*) from public.site_editors e where e.id = u.id) as is_editor
from auth.users u
order by u.created_at;
