import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Anime Recommender',
  description: 'Prototype with Next.js + Supabase',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-amber-400 text-black py-4 shadow">
          <div className="container mx-auto flex justify-between items-center px-4">
            <h1 className="text-xl font-bold flex items-center space-x-2">
              😼 AniMeow 漫貓
            </h1>
            <nav className="space-x-4">
              <Link href="/" className="hover:underline">
                首頁
              </Link>
              <Link href="/search" className="hover:underline">
                搜尋
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-200 text-gray-600 py-3 text-center text-sm">
          © {new Date().getFullYear()} Anime Recommender. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
