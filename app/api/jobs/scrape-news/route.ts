import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { runAllScrapers } from "@/lib/scrapers";

// Vercel cron hits this endpoint every hour (see vercel.json).
// Protect it with a shared secret so only Vercel (or you) can trigger it.
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const articles = await runAllScrapers();
    if (articles.length === 0) {
      return NextResponse.json({ message: "No new articles found" });
    }

    const supabase = await createServerClient();

    // Upsert by URL to avoid duplicates
    const { error } = await supabase
      .from("articles")
      .upsert(articles, { onConflict: "url", ignoreDuplicates: true });

    if (error) throw error;

    return NextResponse.json({
      message: `Scraped and stored ${articles.length} articles`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[scrape-news]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
