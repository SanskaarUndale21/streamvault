-- StreamVault Database Schema
-- Run this in your Supabase SQL editor

-- 1. Users table (extends Supabase auth.users)
create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  name text not null default 'User',
  plan text not null default 'free' check (plan in ('free', 'basic', 'premium')),
  created_at timestamptz default now() not null
);

-- 2. Payments table
create table if not exists public.payments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  plan text not null check (plan in ('free', 'basic', 'premium')),
  card_last4 text not null,
  status text not null default 'success',
  created_at timestamptz default now() not null
);

-- 3. Blogs table
create table if not exists public.blogs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  title text not null,
  content text not null,
  excerpt text,
  cover_image text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Row Level Security
alter table public.users enable row level security;
alter table public.payments enable row level security;
alter table public.blogs enable row level security;

-- Users policies
create policy "Users can view own profile"
  on public.users for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.users for insert with check (auth.uid() = id);

-- Payments policies
create policy "Users can view own payments"
  on public.payments for select using (auth.uid() = user_id);

create policy "Users can insert own payments"
  on public.payments for insert with check (auth.uid() = user_id);

-- Blogs policies (public read, authenticated write)
create policy "Anyone can read blogs"
  on public.blogs for select to anon, authenticated using (true);

create policy "Authenticated users can insert blogs"
  on public.blogs for insert to authenticated with check (auth.uid() = user_id);

create policy "Users can update own blogs"
  on public.blogs for update to authenticated using (auth.uid() = user_id);

create policy "Users can delete own blogs"
  on public.blogs for delete to authenticated using (auth.uid() = user_id);

-- Updated_at trigger for blogs
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at
  before update on public.blogs
  for each row execute function public.handle_updated_at();
