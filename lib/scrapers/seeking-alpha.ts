import Parser from "rss-parser";
import { RawArticle } from "../types";

const parser = new Parser();

export async function scrapeSeekingAlpha(): Promise<RawArticle[]> {
  const feed = await parser.parseURL(
    "https://seekingalpha.com/feed/economy.xml"
  );

  return (feed.items ?? []).slice(0, 20).map((item) => ({
    title: item.title ?? "",
    url: item.link ?? "",
    source: "Seeking Alpha",
    summary: item.contentSnippet ?? item.summary ?? null,
    published_at: item.pubDate
      ? new Date(item.pubDate).toISOString()
      : new Date().toISOString(),
  }));
}
