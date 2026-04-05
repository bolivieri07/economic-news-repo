import { RawArticle } from "../types";
import { scrapeReuters } from "./reuters";
import { scrapeCNBC } from "./cnbc";
import { scrapeMarketWatch } from "./marketwatch";
import { scrapeYahooFinance } from "./yahoo-finance";
import { scrapeSeekingAlpha } from "./seeking-alpha";

const scrapers: Array<() => Promise<RawArticle[]>> = [
  scrapeReuters,
  scrapeCNBC,
  scrapeMarketWatch,
  scrapeYahooFinance,
  scrapeSeekingAlpha,
];

export async function runAllScrapers(): Promise<RawArticle[]> {
  const results = await Promise.allSettled(scrapers.map((fn) => fn()));

  const articles: RawArticle[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      articles.push(...result.value);
    } else {
      console.warn("[scraper] One source failed:", result.reason);
    }
  }

  // Deduplicate by URL
  const seen = new Set<string>();
  return articles.filter((a) => {
    if (!a.url || seen.has(a.url)) return false;
    seen.add(a.url);
    return true;
  });
}
