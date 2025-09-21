'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

type Anime = { id: number; anime_name: string };

export default function Home() {
  const [anime, setAnime] = useState<Anime[]>([]);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    fetchAnime();
  }, []);

  async function fetchAnime() {
    const { data } = await supabase.from('anime').select('*').order('id', { ascending: true });
    setAnime(data || []);
  }

  async function addAnime() {
    if (!newTitle.trim()) return;
    await supabase.from('anime').insert({ anime_name: newTitle });
    setNewTitle('');
    fetchAnime();
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">✨ 我的動漫清單</h2>
      <ul className="w-full max-w-md space-y-2 mb-6">
        {anime.map((a) => (
          <li key={a.id} className="rounded bg-white px-4 py-2 shadow">
            {a.anime_name}
          </li>
        ))}
      </ul>
      <div className="flex space-x-2">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="輸入新動漫"
          className="border rounded px-3 py-2 w-64"
        />
        <button
          onClick={addAnime}
          className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
        >
          ➕ Add
        </button>
      </div>
    </div>
  );
}
