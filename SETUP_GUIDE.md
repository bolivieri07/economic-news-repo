# Setup Guide

## 1 — Create GitHub repo (5 min)

1. Go to github.com → New repository → name it `economic-news-repo`
2. Push this project:
   ```bash
   git remote add origin https://github.com/<you>/economic-news-repo.git
   git push -u origin main
   ```

## 2 — Create Supabase project (10 min)

1. Go to [supabase.com](https://supabase.com) → New project
2. Choose a region close to your Vercel deployment region
3. Note your **Project URL** and **anon public key** (Settings → API)

## 3 — Run database.sql (5 min)

1. In your Supabase project → SQL Editor → New query
2. Paste the contents of `database.sql` and click **Run**
3. Confirm the `articles` table appears in Table Editor

## 4 — Get API credentials (5 min)

| Key | Where to get it |
|-----|----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API → anon public |
| `ANTHROPIC_API_KEY` | console.anthropic.com → API Keys |
| `CRON_SECRET` | Run `openssl rand -hex 32` in your terminal |

## 5 — Create .env.local (2 min)

```bash
cp .env.example .env.local
# Fill in all four values
```

## 6 — Test locally (10 min)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll see an empty feed.

Trigger a manual scrape (in a second terminal):
```bash
curl -H "Authorization: Bearer <your CRON_SECRET>" \
  http://localhost:3000/api/jobs/scrape-news
```

Then rank the scraped articles:
```bash
curl -H "Authorization: Bearer <your CRON_SECRET>" \
  http://localhost:3000/api/jobs/rank-news
```

Refresh the page — articles should appear ranked by relevance score.

## 7 — Deploy to Vercel (10 min)

1. Go to [vercel.com](https://vercel.com) → New Project → import your GitHub repo
2. Add all four environment variables from `.env.local`
3. Deploy

## 8 — Enable cron jobs (automatic)

Vercel reads `vercel.json` and registers the cron jobs automatically on deploy:

| Cron | Schedule |
|------|----------|
| `/api/jobs/scrape-news` | Every hour at :00 |
| `/api/jobs/rank-news` | Every hour at :15 |

No extra setup needed — Vercel sends `Authorization: Bearer <CRON_SECRET>` automatically.
