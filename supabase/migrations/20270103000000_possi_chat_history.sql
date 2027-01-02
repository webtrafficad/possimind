-- POSSIMIND Possi chat history
create table if not exists public.possi_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Нов разговор',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists possi_conversations_user_updated_idx
  on public.possi_conversations(user_id, updated_at desc);
alter table public.possi_conversations enable row level security;
grant select, insert, update, delete on public.possi_conversations to authenticated;
revoke all on public.possi_conversations from anon;
drop policy if exists "Users manage their own Possi conversations" on public.possi_conversations;
create policy "Users manage their own Possi conversations"
  on public.possi_conversations for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create table if not exists public.possi_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.possi_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null check (char_length(content) between 1 and 12000),
  created_at timestamptz not null default now()
);
create index if not exists possi_messages_conversation_created_idx
  on public.possi_messages(conversation_id, created_at);
alter table public.possi_messages enable row level security;
grant select, insert, delete on public.possi_messages to authenticated;
revoke all on public.possi_messages from anon;
drop policy if exists "Users read own Possi messages" on public.possi_messages;
create policy "Users read own Possi messages"
  on public.possi_messages for select to authenticated
  using (
    (select auth.uid()) = user_id
    and exists (select 1 from public.possi_conversations c
      where c.id = conversation_id and c.user_id = (select auth.uid()))
  );
drop policy if exists "Users add own Possi messages" on public.possi_messages;
create policy "Users add own Possi messages"
  on public.possi_messages for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.possi_conversations c
      where c.id = conversation_id and c.user_id = (select auth.uid()))
  );
drop policy if exists "Users delete own Possi messages" on public.possi_messages;
create policy "Users delete own Possi messages"
  on public.possi_messages for delete to authenticated
  using (
    (select auth.uid()) = user_id
    and exists (select 1 from public.possi_conversations c
      where c.id = conversation_id and c.user_id = (select auth.uid()))
  );
