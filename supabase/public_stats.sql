-- Aggregate-only usage numbers for the public #/stats report (proof of real users).
-- Applied to the live project as migration "public_stats". Safe to re-run. No per-user data leaves this function.
-- Active = signed-in student who opened StudyFox that day (public.user_activity, one row per student per day, America/Chicago).
create or replace function public.public_stats()
returns json language sql stable security definer set search_path = '' as $$
  with today as (select (now() at time zone 'America/Chicago')::date d),
  signups as (select (created_at at time zone 'America/Chicago')::date d from auth.users),
  days as (select generate_series((select d from today) - 89, (select d from today), interval '1 day')::date d),
  weeks as (select generate_series(date_trunc('week', (select d from today) - 7 * 25), date_trunc('week', (select d from today)), interval '1 week')::date w),
  months as (select generate_series(date_trunc('month', (select min(d) from signups)), date_trunc('month', (select d from today)), interval '1 month')::date m)
  select json_build_object(
    'total_users', (select count(*) from signups),
    'since',       (select min(d) from signups),
    'new_today',   (select count(*) from signups where d = (select d from today)),
    'new_7d',      (select count(*) from signups where d > (select d from today) - 7),
    'new_30d',     (select count(*) from signups where d > (select d from today) - 30),
    'new_prev_30d',(select count(*) from signups where d <= (select d from today) - 30 and d > (select d from today) - 60),
    'dau',         (select count(distinct user_id) from public.user_activity where day = (select d from today)),
    'wau',         (select count(distinct user_id) from public.user_activity where day > (select d from today) - 7),
    'mau',         (select count(distinct user_id) from public.user_activity where day > (select d from today) - 30),
    'mau_prev',    (select count(distinct user_id) from public.user_activity where day <= (select d from today) - 30 and day > (select d from today) - 60),
    'platforms',   (select coalesce(json_agg(json_build_object('platform', platform, 'n', n) order by n desc), '[]'::json) from (
                      select coalesce(platform, 'web') platform, count(distinct user_id) n from public.user_activity
                      where day > (select d from today) - 30 group by 1) t),
    'daily',       (select json_agg(json_build_object('d', days.d,
                      'new', (select count(*) from signups s where s.d = days.d),
                      'active', (select count(distinct user_id) from public.user_activity a where a.day = days.d),
                      'total', (select count(*) from signups s where s.d <= days.d)) order by days.d) from days),
    'weekly',      (select json_agg(json_build_object('d', weeks.w,
                      'new', (select count(*) from signups s where s.d >= weeks.w and s.d < weeks.w + 7),
                      'active', (select count(distinct user_id) from public.user_activity a where a.day >= weeks.w and a.day < weeks.w + 7)) order by weeks.w) from weeks),
    'monthly',     (select json_agg(json_build_object('d', months.m,
                      'new', (select count(*) from signups s where s.d >= months.m and s.d < (months.m + interval '1 month')::date),
                      'active', (select count(distinct user_id) from public.user_activity a where a.day >= months.m and a.day < (months.m + interval '1 month')::date),
                      'total', (select count(*) from signups s where s.d < (months.m + interval '1 month')::date)) order by months.m) from months),
    'updated_at',  now()
  );
$$;
revoke all on function public.public_stats() from public;
grant execute on function public.public_stats() to anon, authenticated;
