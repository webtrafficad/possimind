-- POSSIMIND v9 setup: run once in Supabase SQL Editor.
-- Avatar images are publicly readable by URL, but only the owning user can upload/update/delete their own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('possimind-avatars', 'possimind-avatars', true, 3145728, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 3145728,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif'];

drop policy if exists "Avatar images are publicly readable" on storage.objects;
create policy "Avatar images are publicly readable"
on storage.objects for select
using (bucket_id = 'possimind-avatars');

drop policy if exists "Users upload their own avatar" on storage.objects;
create policy "Users upload their own avatar"
on storage.objects for insert to authenticated
with check (bucket_id = 'possimind-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users update their own avatar" on storage.objects;
create policy "Users update their own avatar"
on storage.objects for update to authenticated
using (bucket_id = 'possimind-avatars' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'possimind-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users delete their own avatar" on storage.objects;
create policy "Users delete their own avatar"
on storage.objects for delete to authenticated
using (bucket_id = 'possimind-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create table if not exists public.user_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text not null default '',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists user_notifications_user_created_idx
  on public.user_notifications (user_id, created_at desc);
alter table public.user_notifications enable row level security;

drop policy if exists "Users read their own notifications" on public.user_notifications;
create policy "Users read their own notifications"
on public.user_notifications for select to authenticated
using (auth.uid() = user_id);
drop policy if exists "Users update their own notifications" on public.user_notifications;
create policy "Users update their own notifications"
on public.user_notifications for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
-- Inserts should be performed by trusted server-side code (e.g. Supabase Edge Function), not the browser.
