import Parser from "rss-parser";
import { RawArticle } from "../types";

const parser = new Parser();

export async function scrapeReuters(): Promise<RawArticle[]> {
  const feed = await parser.parseURL(
    "https://feeds.reuters.com/reuters/businessNews"
  );

  return (feed.items ?? []).slice(0, 20).map((item) => ({
    title: item.title ?? "",
    url: item.link ?? "",
    source: "Reuters",
    summary: item.contentSnippet ?? item.summary ?? null,
    published_at: item.pubDate
      ? new Date(item.pubDate).toISOString()
      : new Date().toISOString(),
  }));
}
