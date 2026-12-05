-- Country on daily activity, for the admin console's country breakdown and US-only retention.
-- Applied to the live project as migration "activity_country". Safe to re-run.
-- Only a two-letter country code is stored (from Netlify's edge location data via /api/geo); no IP address.
alter table public.user_activity add column if not exists country text;
alter table public.user_activity drop constraint if exists user_activity_country_code;
alter table public.user_activity add constraint user_activity_country_code check (country is null or country ~ '^[A-Z]{2}$');

-- Students active in the last 7 and 30 days by country (each student counted under their latest known country).
create or replace function public.admin_countries() returns table (country text, active_7d bigint, active_30d bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query
  with c as (
    select distinct on (a.user_id) a.user_id, a.country from public.user_activity a
    where a.country is not null order by a.user_id, a.day desc
  ), last as (
    select a.user_id, max(a.day) as day from public.user_activity a group by 1
  )
  select c.country,
    count(*) filter (where last.day > current_date - 7),
    count(*) filter (where last.day > current_date - 30)
  from c join last on last.user_id = c.user_id
  group by 1 order by 3 desc;
end $$;
revoke all on function public.admin_countries() from public, anon;
grant execute on function public.admin_countries() to authenticated;

-- Retention, optionally only for students seen in one country (e.g. 'US'). Same columns as before.
drop function if exists public.admin_retention();
create or replace function public.admin_retention(p_country text default null) returns table (
  week date, signups bigint, back_day1 bigint, back_week1 bigint, back_day8_30 bigint
) language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query
  with s as (
    select u.id, (u.created_at at time zone 'utc')::date as d from auth.users u
    where p_country is null or exists (select 1 from public.user_activity x where x.user_id = u.id and x.country = p_country)
  ), a as (
    select s.id, s.d, act.day - s.d as n
    from s join public.user_activity act on act.user_id = s.id and act.day > s.d
  )
  select date_trunc('week', s.d)::date,
    count(*),
    case when max(s.d) + 1 < current_date then count(*) filter (where exists (select 1 from a where a.id = s.id and a.n = 1)) end,
    case when max(s.d) + 7 < current_date then count(*) filter (where exists (select 1 from a where a.id = s.id and a.n between 1 and 7)) end,
    case when max(s.d) + 30 < current_date then count(*) filter (where exists (select 1 from a where a.id = s.id and a.n between 8 and 30)) end
  from s
  group by 1
  order by 1;
end $$;
revoke all on function public.admin_retention(text) from public, anon;
grant execute on function public.admin_retention(text) to authenticated;
