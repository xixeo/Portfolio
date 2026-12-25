create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) > 0),
  summary text not null,
  type text not null default '',
  year text not null default '',
  duration text not null default '',
  image text not null default '',
  color text not null default '#8664ff',
  stack text[] not null default '{}',
  contributions jsonb not null default '[]',
  details jsonb not null default '{}',
  published boolean not null default false,
  featured boolean not null default false,
  sort_order integer not null default 0,
  deleted_at timestamptz
);

alter table public.projects enable row level security;
grant select on public.projects to anon, authenticated;
grant insert, update on public.projects to authenticated;

create policy "Read public projects" on public.projects for select
  to anon, authenticated using (published and deleted_at is null);

create policy "Manage projects" on public.projects for all to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'portfolio_admin' = 'true')
  with check ((select auth.jwt()) -> 'app_metadata' ->> 'portfolio_admin' = 'true');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/avif']);

create policy "Admins upload project images" on storage.objects for insert to authenticated
  with check (bucket_id = 'project-images'
    and (select auth.jwt()) -> 'app_metadata' ->> 'portfolio_admin' = 'true');
