-- Admin console "Retention" chart: for each weekly sign-up cohort, how many students came back.
-- Applied to the live project as migration "admin_retention". Safe to re-run. Admins only, totals only.
-- A student "came back" on a day when they have a user_activity row (one per student per day) after the
-- day they signed up. Windows that haven't fully passed yet return null so a new week doesn't look worse.
create or replace function public.admin_retention() returns table (
  week date, signups bigint, back_day1 bigint, back_week1 bigint, back_day8_30 bigint
) language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query
  with s as (
    select u.id, (u.created_at at time zone 'utc')::date as d from auth.users u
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
revoke all on function public.admin_retention() from public, anon;
grant execute on function public.admin_retention() to authenticated;
