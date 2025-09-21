'use client';

import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

type Anime = { id: number; anime_name: string };

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Anime[]>([]);
  const [searched, setSearched] = useState(false);

  async function handleSearch() {
  if (!query.trim()) return;
  const { data } = await supabase
    .from('anime')
    .select('*')
    .ilike('title', `%${query}%`); // 模糊搜尋
  setResults(data || []);
  setSearched(true);
}


  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">🔍 漫畫搜尋</h2>
      <div className="flex space-x-2 mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="輸入漫畫名稱"
          className="border rounded px-3 py-2 w-64"
        />
        <button
          onClick={handleSearch}
          className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
        >
          搜尋
        </button>
      </div>

      {searched && results.length > 0 && (
  <p className="text-green-600 font-semibold mb-4">有找到！</p>
)}

      {searched && results.length === 0 && (
        <p className="text-gray-500">無搜尋結果</p>
      )}

      <ul className="w-full max-w-md space-y-2">
        {results.map((a) => (
          <li key={a.id} className="rounded bg-white px-4 py-2 shadow">
            {a.anime_name}
          </li>
        ))}
      </ul>
    </div>
  );
}
