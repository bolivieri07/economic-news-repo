-- Economic News — Supabase schema
-- Run this in the Supabase SQL editor to set up your database.

create extension if not exists "pgcrypto";

create table if not exists articles (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  url          text not null unique,
  source       text not null,
  summary      text,
  published_at timestamptz not null,
  relevance_score numeric(4, 2),   -- 0.00 – 10.00, set by Claude
  category     text,               -- Macro | Markets | Policy | Trade | Labor | Energy
  created_at   timestamptz not null default now()
);

-- Index for the default sort order on the feed page
create index if not exists articles_score_date_idx
  on articles (relevance_score desc nulls last, published_at desc);

-- Index for category filter
create index if not exists articles_category_idx
  on articles (category);

-- Index for source filter
create index if not exists articles_source_idx
  on articles (source);

-- Row-level security (optional but recommended)
alter table articles enable row level security;

-- Allow public read access (no auth required to view articles)
create policy "Public read" on articles
  for select using (true);

-- Only service-role key (used by cron jobs) can insert/update
create policy "Service insert" on articles
  for insert with check (true);

create policy "Service update" on articles
  for update using (true);
