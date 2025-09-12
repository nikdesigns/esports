// app/players/[id]/page.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import { topPlayers } from '@/data/dummy';

interface Props {
  params: { id: string };
}

export default function PlayerPage({ params }: Props) {
  const id = Number(params.id);
  const player = topPlayers.find((p) => p.id === id);

  if (!player) {
    return (
      <main className="min-h-screen bg-gray-50 text-gray-900">
        <Navbar />
        <TopTicker />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white border border-gray-200 rounded-sm p-6">
            <h1 className="font-serif text-xl">Player not found</h1>
            <p className="text-sm text-gray-600 mt-2">
              No player with id {params.id} in dummy data.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />
      <TopTicker />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <article className="bg-white border border-gray-200 rounded-sm p-6">
          <div className="flex items-start gap-4">
            <img
              src={player.avatar}
              alt={player.name}
              className="w-20 h-20 rounded object-cover"
            />
            <div>
              <h1 className="font-serif text-2xl text-gray-900">
                {player.name}
              </h1>
              <div className="text-xs text-gray-600 mt-1">
                {player.team ?? '—'} · {player.country ?? '—'}
              </div>
              <div className="mt-3 text-sm">
                <strong>MMR:</strong> {player.mmr}
              </div>
              <div className="mt-2 text-sm text-gray-700">
                Recent: {player.recent ?? '—'}
              </div>
            </div>
          </div>

          <section className="mt-6">
            <h3 className="font-serif text-base mb-2">Match history (demo)</h3>
            <div className="text-sm text-gray-600">
              Match list will show here when wired to real API.
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
