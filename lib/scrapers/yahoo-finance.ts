import Parser from "rss-parser";
import { RawArticle } from "../types";

const parser = new Parser();

export async function scrapeYahooFinance(): Promise<RawArticle[]> {
  const feed = await parser.parseURL(
    "https://finance.yahoo.com/news/rssindex"
  );

  return (feed.items ?? []).slice(0, 20).map((item) => ({
    title: item.title ?? "",
    url: item.link ?? "",
    source: "Yahoo Finance",
    summary: item.contentSnippet ?? item.summary ?? null,
    published_at: item.pubDate
      ? new Date(item.pubDate).toISOString()
      : new Date().toISOString(),
  }));
}
