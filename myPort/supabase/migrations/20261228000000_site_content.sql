-- 홈 문구. 한 줄만 두고, 기본값과 다른 문구만 content에 저장한다.
-- 여러 번 실행해도 안전하며, 이미 있는 테이블과 저장된 문구는 건드리지 않는다.
create table if not exists public.site_content (
  id boolean primary key default true check (id),
  content jsonb not null default '{}' check (jsonb_typeof(content) = 'object')
);

alter table public.site_content enable row level security;
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;

do $$ begin
  create policy "Read site content" on public.site_content for select
    to anon, authenticated using (true);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Manage site content" on public.site_content for all to authenticated
    using ((select auth.jwt()) -> 'app_metadata' ->> 'portfolio_admin' = 'true')
    with check ((select auth.jwt()) -> 'app_metadata' ->> 'portfolio_admin' = 'true');
exception when duplicate_object then null; end $$;
