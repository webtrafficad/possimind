-- Run in Supabase SQL Editor. Owner-only notification and Web Push subscription tables.
create table if not exists public.user_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text not null default '', is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists user_notifications_user_created_idx on public.user_notifications(user_id,created_at desc);
alter table public.user_notifications enable row level security;
drop policy if exists "Users read own notifications" on public.user_notifications;
create policy "Users read own notifications" on public.user_notifications for select to authenticated using (auth.uid()=user_id);
drop policy if exists "Users update own notifications" on public.user_notifications;
create policy "Users update own notifications" on public.user_notifications for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);

create table if not exists public.user_push_subscriptions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique, subscription jsonb not null, updated_at timestamptz not null default now()
);
create index if not exists user_push_subscriptions_user_idx on public.user_push_subscriptions(user_id);
alter table public.user_push_subscriptions enable row level security;
drop policy if exists "Users manage own push subscriptions" on public.user_push_subscriptions;
create policy "Users manage own push subscriptions" on public.user_push_subscriptions for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);

-- Enable Realtime for user_notifications in Supabase publication if not already present:
-- alter publication supabase_realtime add table public.user_notifications;
