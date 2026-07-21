-- OpenGuild generic community schema.
-- Review in your own Supabase project before running in production.

create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  headline text not null default '' check (char_length(headline) <= 160),
  bio text not null default '' check (char_length(bio) <= 1000),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null check (char_length(title) between 1 and 160),
  provider text not null check (char_length(provider) between 1 and 160),
  topic text not null,
  format text not null,
  summary text not null default '' check (char_length(summary) <= 1200),
  url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.saved_programs (
  user_id uuid not null references auth.users(id) on delete cascade,
  program_id uuid not null references public.programs(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, program_id)
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.reactions (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null default 'like' check (kind in ('like', 'useful', 'celebrate')),
  created_at timestamptz not null default now(),
  primary key (post_id, user_id, kind)
);

create index programs_topic_published_idx on public.programs (topic, published);
create index posts_created_at_idx on public.posts (created_at desc);
create index comments_post_created_at_idx on public.comments (post_id, created_at);

alter table public.profiles enable row level security;
alter table public.programs enable row level security;
alter table public.saved_programs enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.reactions enable row level security;

create policy "profiles visible to members" on public.profiles for select to authenticated using (true);
create policy "members insert own profile" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "members update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "published programs are public" on public.programs for select to anon, authenticated using (published = true);

create policy "members view own saves" on public.saved_programs for select to authenticated using ((select auth.uid()) = user_id);
create policy "members save for self" on public.saved_programs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "members remove own saves" on public.saved_programs for delete to authenticated using ((select auth.uid()) = user_id);

create policy "members read posts" on public.posts for select to authenticated using (true);
create policy "members create own posts" on public.posts for insert to authenticated with check ((select auth.uid()) = author_id);
create policy "members update own posts" on public.posts for update to authenticated using ((select auth.uid()) = author_id) with check ((select auth.uid()) = author_id);
create policy "members delete own posts" on public.posts for delete to authenticated using ((select auth.uid()) = author_id);

create policy "members read comments" on public.comments for select to authenticated using (true);
create policy "members create own comments" on public.comments for insert to authenticated with check ((select auth.uid()) = author_id);
create policy "members update own comments" on public.comments for update to authenticated using ((select auth.uid()) = author_id) with check ((select auth.uid()) = author_id);
create policy "members delete own comments" on public.comments for delete to authenticated using ((select auth.uid()) = author_id);

create policy "members read reactions" on public.reactions for select to authenticated using (true);
create policy "members react as self" on public.reactions for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "members remove own reactions" on public.reactions for delete to authenticated using ((select auth.uid()) = user_id);

-- Program publishing and moderation intentionally have no browser-write policy.
-- Perform those operations from a trusted server or Edge Function with an audit trail.
