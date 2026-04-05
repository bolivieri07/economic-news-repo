import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { rankArticles } from "@/lib/claude-api";

// Runs 15 minutes after scraping (see vercel.json) to rank new articles.
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = await createServerClient();

    // Fetch articles that haven't been ranked yet
    const { data: unranked, error: fetchError } = await supabase
      .from("articles")
      .select("id, title, summary")
      .is("relevance_score", null)
      .limit(20);

    if (fetchError) throw fetchError;
    if (!unranked || unranked.length === 0) {
      return NextResponse.json({ message: "No unranked articles" });
    }

    const ranked = await rankArticles(unranked);

    // Batch update scores and categories
    const updates = ranked.map(({ id, relevance_score, category }) =>
      supabase
        .from("articles")
        .update({ relevance_score, category })
        .eq("id", id)
    );
    await Promise.all(updates);

    return NextResponse.json({
      message: `Ranked ${ranked.length} articles`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[rank-news]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
