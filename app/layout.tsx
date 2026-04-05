import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Economic News",
  description: "AI-ranked economic news from top financial sources",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-5xl mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Economic News
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              AI-ranked headlines from top financial sources
            </p>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
