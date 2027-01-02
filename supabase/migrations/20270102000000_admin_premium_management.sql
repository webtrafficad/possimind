-- POSSIMIND admin and Premium management
create table if not exists public.premium_category_config (
  category_key text primary key,
  category_name text not null,
  free_features text not null default '',
  premium_features text not null default '',
  premium_enabled boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid
);
alter table public.premium_category_config enable row level security;
revoke all on public.premium_category_config from anon, authenticated;
grant select, insert, update, delete on public.premium_category_config to service_role;

create table if not exists public.admin_premium_overrides (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  active boolean not null default true,
  expires_at timestamptz,
  note text,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists admin_premium_overrides_user_active_idx
  on public.admin_premium_overrides(user_id, active, expires_at);
alter table public.admin_premium_overrides enable row level security;
revoke all on public.admin_premium_overrides from anon, authenticated;
grant select, insert, update, delete on public.admin_premium_overrides to service_role;

insert into public.premium_category_config
(category_key,category_name,free_features,premium_features,premium_enabled,sort_order)
values
('travel','TRAVEL','Travel search and partner services','Saved traveller details, trip organisation, itinerary workspace and tailored travel alerts',true,1),
('daily','DAILY & WORK','Personal tasks, descriptions and due dates','Advanced planning, recurring tasks, priority views and smarter reminders',true,2),
('ai','AI ASSISTANT','Essential text conversations with Possi','Higher usage limits, file and image understanding, voice conversations and help across POSSIMIND categories',true,3),
('finance','FINANCE','Basic market information and external resources','Personal watchlists, custom market alerts, saved views and expanded financial insights',true,4),
('weather','WEATHER','Search weather by city and view forecasts','Saved locations, personalised weather alerts and multi-location planning',true,5),
('sport','SPORT','Essential sports information and links','Followed teams, match reminders, personalised competition views and richer statistics',true,6),
('life','LIFE','Organise essential personal information','Document recognition, extracted dates, warranty and renewal reminders, and expanded secure storage',true,7),
('charge','CHARGE','Find charging stations on the map','Saved vehicles, favourite stations, route-aware charging plans and station alerts where data is available',true,8)
on conflict (category_key) do nothing;
