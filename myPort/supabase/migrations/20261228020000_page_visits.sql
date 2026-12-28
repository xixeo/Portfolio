-- 방문 통계. 방문자를 알아볼 수 있는 값(IP, 기기, 식별자)은 받지도 저장하지도 않고, 날짜별 합계만 남긴다.
-- 여러 번 실행해도 안전하며, 이미 쌓인 통계는 건드리지 않는다.
create table if not exists public.page_visits (
  day date not null,
  path text not null,
  referrer text not null default '', -- 들어온 사이트의 주소. 직접 방문했거나 사이트 안에서 이동했으면 빈 값
  views integer not null default 0,  -- 화면을 본 횟수
  visits integer not null default 0, -- 그중 새로 들어온 횟수
  primary key (day, path, referrer)
);

alter table public.page_visits enable row level security;
revoke all on public.page_visits from anon, authenticated;
grant select on public.page_visits to authenticated;

do $$ begin
  create policy "Admins read visits" on public.page_visits for select to authenticated
    using ((select auth.jwt()) -> 'app_metadata' ->> 'portfolio_admin' = 'true');
exception when duplicate_object then null; end $$;

-- 방문자는 테이블에 직접 쓰지 못하고 이 함수로만 1씩 더한다. 공개된 화면이 아니면 세지 않는다.
create or replace function public.record_visit(page text, source text, entry boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Asia/Seoul')::date;
  origin text := '';
begin
  if page is null or not (page = '/' or exists (
    select 1 from public.projects
    where '/projects/' || slug = page and published and deleted_at is null
  )) then
    return;
  end if;

  if entry and source ~ '^[a-z0-9.-]{1,100}$' then
    origin := source;
    -- 누가 가짜 주소를 계속 보내도 하루에 늘어나는 줄 수를 제한한다.
    if (select count(*) from public.page_visits where day = today) >= 500 then
      origin := '';
    end if;
  end if;

  insert into public.page_visits as saved (day, path, referrer, views, visits)
  values (today, page, origin, 1, case when entry then 1 else 0 end)
  on conflict (day, path, referrer) do update
    set views = saved.views + 1, visits = saved.visits + excluded.visits;
end $$;

revoke execute on function public.record_visit(text, text, boolean) from public;
grant execute on function public.record_visit(text, text, boolean) to anon, authenticated;

-- 관리자 화면에 보여줄 합계. 호출한 사람의 권한으로 읽으므로 관리자가 아니면 빈 결과가 나온다.
create or replace function public.visit_stats(since date default null)
returns json language sql stable security invoker set search_path = '' as $$
  with chosen as (
    select * from public.page_visits where since is null or day >= since
  )
  select json_build_object(
    'days', (select coalesce(json_agg(d order by d.day), '[]') from (
      select day, sum(views) as views, sum(visits) as visits from chosen group by day) d),
    'pages', (select coalesce(json_agg(p), '[]') from (
      select path, sum(views) as views from chosen group by path order by 2 desc, 1 limit 10) p),
    'referrers', (select coalesce(json_agg(r), '[]') from (
      select referrer, sum(visits) as visits from chosen where visits > 0 group by referrer order by 2 desc, 1 limit 10) r)
  )
$$;

revoke execute on function public.visit_stats(date) from public, anon;
grant execute on function public.visit_stats(date) to authenticated;
