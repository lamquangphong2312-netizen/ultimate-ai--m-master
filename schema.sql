-- Run in Supabase SQL Editor. Enable RLS before exposing user data.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  grade smallint check (grade between 10 and 12),
  created_at timestamptz not null default now()
);
create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  mode text not null,
  duration_minutes integer not null default 0 check (duration_minutes >= 0),
  created_at timestamptz not null default now()
);
create table if not exists public.question_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  topic text,
  question_text text not null,
  answer_text text,
  is_correct boolean,
  error_tag text,
  attempted_at timestamptz not null default now()
);
create table if not exists public.study_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exam_date date not null,
  subjects text[] not null,
  plan_json jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.study_sessions enable row level security;
alter table public.question_attempts enable row level security;
alter table public.study_plans enable row level security;
create policy "profile owner" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "sessions owner" on public.study_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "attempts owner" on public.question_attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "plans owner" on public.study_plans for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
