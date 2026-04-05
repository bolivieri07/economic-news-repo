import Parser from "rss-parser";
import { RawArticle } from "../types";

const parser = new Parser();

export async function scrapeCNBC(): Promise<RawArticle[]> {
  const feed = await parser.parseURL(
    "https://www.cnbc.com/id/20910258/device/rss/rss.html"
  );

  return (feed.items ?? []).slice(0, 20).map((item) => ({
    title: item.title ?? "",
    url: item.link ?? "",
    source: "CNBC",
    summary: item.contentSnippet ?? item.summary ?? null,
    published_at: item.pubDate
      ? new Date(item.pubDate).toISOString()
      : new Date().toISOString(),
  }));
}
