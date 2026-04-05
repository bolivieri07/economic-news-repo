# Economic News

An AI-powered economic news aggregator that scrapes headlines from 5 financial sources every hour, then uses Claude to rank and categorize them by economic relevance.

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router) + Tailwind CSS |
| Database | Supabase (PostgreSQL) |
| AI Ranking | Anthropic Claude (claude-haiku) |
| Deployment | Vercel |
| Scheduling | Vercel Cron Jobs |

## Features

- **5 news sources** — Reuters, CNBC, MarketWatch, Yahoo Finance, Seeking Alpha
- **Hourly scraping** via Vercel cron (`:00`) using RSS feeds
- **AI ranking** via Claude (`:15`) — 0–10 relevance score per article
- **Category tagging** — Macro, Markets, Policy, Trade, Labor, Energy
- **Filter UI** — filter by category or source
- **Deduplication** — URL-based upsert prevents duplicate articles

## Project Structure

```
├── app/
│   ├── api/jobs/
│   │   ├── scrape-news/route.ts   # Hourly scraper endpoint
│   │   └── rank-news/route.ts     # Hourly ranking endpoint
│   ├── page.tsx                   # News feed with filters
│   └── layout.tsx                 # Root layout
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Browser Supabase client
│   │   └── server.ts              # Server Supabase client
│   ├── claude-api.ts              # Claude ranking logic
│   ├── types.ts                   # Shared TypeScript types
│   └── scrapers/
│       ├── index.ts               # Runs all scrapers in parallel
│       ├── reuters.ts
│       ├── cnbc.ts
│       ├── marketwatch.ts
│       ├── yahoo-finance.ts
│       └── seeking-alpha.ts
├── database.sql                   # Supabase schema
├── vercel.json                    # Cron job configuration
└── .env.example                   # Environment variable template
```

## Quick Start

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for step-by-step instructions.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude |
| `CRON_SECRET` | Shared secret to authenticate cron endpoints |
