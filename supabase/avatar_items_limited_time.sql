-- Limited-time fox items: unlock can carry "from" / "until" dates (YYYY-MM-DD, inclusive), and a new
-- kind "login" (just open StudyFox inside the window). See docs/avatar-items.md.
alter table public.avatar_items drop constraint avatar_items_unlock_check;
alter table public.avatar_items add constraint avatar_items_unlock_check check (unlock is null or (
  (   (unlock->>'kind' in ('shares', 'streak', 'questions', 'lessons') and (unlock->>'n')::int > 0)
   or unlock->>'kind' = 'review'
   or (unlock->>'kind' = 'follow' and coalesce(unlock->>'ig', unlock->>'tiktok', unlock->>'yt', unlock->>'x') ~ '^[A-Za-z0-9._]{1,30}$')
   or (unlock->>'kind' = 'link' and unlock->>'url' ~ '^https://[^\s"<>]{4,300}$' and char_length(coalesce(unlock->>'text','')) between 1 and 80)
   or (unlock->>'kind' = 'login' and (unlock ? 'from' or unlock ? 'until')))
  and coalesce(unlock->>'from', '2000-01-01') ~ '^\d{4}-\d{2}-\d{2}$'
  and coalesce(unlock->>'until', '2000-01-01') ~ '^\d{4}-\d{2}-\d{2}$'));

-- Santa hat: log in Dec 6 through Jan 6. Hidden until the site and app updates that know "login" are live
-- (older builds would treat it as free for everyone).
insert into public.avatar_items (part, item_id, name, art, unlock, sort, hidden) values
('hat', 'santahat', 'Santa hat', '<path d="M27 35c3-14 13-23 27-23 11 0 19 7 23 19l-7 3c-3-7-8-11-14-11 8 3 12 8 13 12z" fill="#c8413f"/><path d="M54 12c11 0 19 7 23 19l-4 1c-4-9-10-14-19-15z" fill="#a33331"/><rect x="24" y="31" width="52" height="9" rx="4.5" fill="#f7f5f0"/><circle cx="75" cy="34" r="5.5" fill="#f7f5f0"/>', '{"kind":"login","from":"2026-12-06","until":"2027-01-06"}', 50, true);
