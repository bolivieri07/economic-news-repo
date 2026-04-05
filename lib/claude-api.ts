import Anthropic from "@anthropic-ai/sdk";
import { RankedResult } from "./types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

interface ArticleInput {
  id: string;
  title: string;
  summary: string | null;
}

interface RankingResponse {
  articles: {
    id: string;
    relevance_score: number;
    category: string;
  }[];
}

const CATEGORIES = ["Macro", "Markets", "Policy", "Trade", "Labor", "Energy"];

export async function rankArticles(
  articles: ArticleInput[]
): Promise<RankedResult[]> {
  if (articles.length === 0) return [];

  const prompt = `You are an economic news analyst. For each article below, assign:
1. relevance_score: a float from 0–10 indicating economic significance (10 = major market-moving event)
2. category: one of [${CATEGORIES.join(", ")}]

Return ONLY valid JSON in this exact shape:
{
  "articles": [
    { "id": "<id>", "relevance_score": <float>, "category": "<category>" }
  ]
}

Articles:
${articles
  .map(
    (a, i) =>
      `${i + 1}. id="${a.id}" title="${a.title}"${a.summary ? ` summary="${a.summary}"` : ""}`
  )
  .join("\n")}`;

  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";

  // Extract JSON from the response (handles markdown code fences)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error(`Claude returned non-JSON response: ${text}`);
  }

  const parsed: RankingResponse = JSON.parse(jsonMatch[0]);
  return parsed.articles;
}
