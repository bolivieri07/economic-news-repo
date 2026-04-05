import { createServerClient } from "@/lib/supabase/server";
import { Article } from "@/lib/types";

const CATEGORIES = [
  "All",
  "Macro",
  "Markets",
  "Policy",
  "Trade",
  "Labor",
  "Energy",
];

const SOURCES = ["All", "Reuters", "CNBC", "MarketWatch", "Yahoo Finance", "Seeking Alpha"];

interface PageProps {
  searchParams: Promise<{ category?: string; source?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { category, source } = await searchParams;
  const supabase = await createServerClient();

  let query = supabase
    .from("articles")
    .select("*")
    .order("relevance_score", { ascending: false })
    .order("published_at", { ascending: false })
    .limit(50);

  if (category && category !== "All") {
    query = query.eq("category", category);
  }
  if (source && source !== "All") {
    query = query.eq("source", source);
  }

  const { data: articles, error } = await query;

  if (error) {
    console.error("Failed to fetch articles:", error.message);
  }

  return (
    <div>
      {/* Filters */}
      <div className="mb-6 space-y-3">
        <FilterBar
          label="Category"
          options={CATEGORIES}
          param="category"
          current={category ?? "All"}
        />
        <FilterBar
          label="Source"
          options={SOURCES}
          param="source"
          current={source ?? "All"}
        />
      </div>

      {/* Article list */}
      {!articles || articles.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No articles yet.</p>
          <p className="text-sm mt-1">
            The scraper runs every hour — check back soon.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {articles.map((article: Article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterBar({
  label,
  options,
  param,
  current,
}: {
  label: string;
  options: string[];
  param: string;
  current: string;
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">
        {label}
      </span>
      {options.map((opt) => (
        <a
          key={opt}
          href={`?${param}=${encodeURIComponent(opt)}`}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            current === opt
              ? "bg-blue-600 text-white"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
          }`}
        >
          {opt}
        </a>
      ))}
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const score = article.relevance_score ?? 0;
  const scoreColor =
    score >= 8
      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      : score >= 5
      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400";

  return (
    <li className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 line-clamp-2"
          >
            {article.title}
          </a>
          {article.summary && (
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {article.summary}
            </p>
          )}
          <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
            <span className="font-medium text-gray-500 dark:text-gray-400">
              {article.source}
            </span>
            {article.category && (
              <span className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded">
                {article.category}
              </span>
            )}
            <span>
              {new Date(article.published_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>
        <div
          className={`shrink-0 text-sm font-bold px-2 py-1 rounded ${scoreColor}`}
          title="AI relevance score (0–10)"
        >
          {score.toFixed(1)}
        </div>
      </div>
    </li>
  );
}
