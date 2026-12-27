-- POSSIMIND: Initial database schema
-- This migration describes the initial database structure.

create table if not exists public.profiles (
    user_id uuid primary key references auth.users(id) on delete cascade,
    display_name text,
    created_at timestamptz default now()
);

create table if not exists public.user_settings (
    user_id uuid primary key references auth.users(id) on delete cascade,
    language text,
    timezone text,
    notifications_enabled boolean default true,
    created_at timestamptz default now()
);

create table if not exists public.categories (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    name text not null,
    icon text,
    sort_order integer default 0,
    created_at timestamptz default now(),
    unique (id, user_id)
);

create table if not exists public.tasks (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    category_id uuid,
    title text not null,
    description text,
    status text,
    due_at timestamptz,
    created_at timestamptz default now(),
    unique (id, user_id),
    foreign key (category_id, user_id)
        references public.categories(id, user_id)
        on delete cascade
);

create table if not exists public.reminders (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    task_id uuid,
    title text,
    reminder_at timestamptz,
    is_active boolean default true,
    created_at timestamptz default now(),
    foreign key (task_id, user_id)
        references public.tasks(id, user_id)
        on delete cascade
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;
alter table public.categories enable row level security;
alter table public.tasks enable row level security;
alter table public.reminders enable row level security;

-- Profiles
drop policy if exists profiles_own_data on public.profiles;
create policy profiles_own_data
on public.profiles
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- User settings
drop policy if exists user_settings_own_data on public.user_settings;
create policy user_settings_own_data
on public.user_settings
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Categories
drop policy if exists categories_own_data on public.categories;
create policy categories_own_data
on public.categories
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Tasks
drop policy if exists tasks_own_data on public.tasks;
create policy tasks_own_data
on public.tasks
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Reminders
drop policy if exists reminders_own_data on public.reminders;
create policy reminders_own_data
on public.reminders
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
