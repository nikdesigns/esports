// app/matches/[id]/page.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import { matches as matchesData } from '@/data/dummy';

interface Props {
  params: { id: string };
}

export default function MatchPage({ params }: Props) {
  const id = Number(params.id);
  const match = matchesData.find((m) => m.id === id);

  return (
    <main className="min-h-screen bg-[#07060b] text-white antialiased">
      <Navbar />
      <TopTicker />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {!match ? (
          <div className="bg-[#0b0b10] border border-[rgba(255,255,255,0.03)] rounded-lg p-6">
            <h1 className="text-xl font-semibold">Match not found</h1>
            <p className="text-sm text-muted mt-2">
              No match with id {params.id} found in dummy data.
            </p>
          </div>
        ) : (
          <article className="bg-gradient-to-br from-[#0b0b10] to-[#071018] border border-[rgba(255,255,255,0.03)] rounded-lg p-6">
            <header className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold">{match.title}</h1>
                <div className="text-xs text-muted mt-1">
                  {match.subtitle ?? '—'}
                </div>
                <div className="text-xs text-muted mt-1">
                  {match.date} • {match.duration ? `${match.duration}m` : 'TBD'}
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold">{match.result || '—'}</div>
                {match.status === 'live' ? (
                  <div className="text-xs text-red-400 mt-1">LIVE</div>
                ) : (
                  <div className="text-xs text-muted mt-1">{match.status}</div>
                )}
              </div>
            </header>

            <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.02)] rounded-lg p-3">
                <h3 className="text-sm font-semibold mb-2">Overview</h3>
                <p className="text-sm text-muted">
                  This is a demo match page. You will wire live stats from
                  OpenDota later.
                </p>
                <ul className="text-sm text-muted mt-3 space-y-1">
                  <li>Match ID: {match.id}</li>
                  <li>Lobby: {match.lobby || '—'}</li>
                </ul>
              </div>

              <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.02)] rounded-lg p-3">
                <h3 className="text-sm font-semibold mb-2">Teams</h3>
                <div className="text-sm text-muted">
                  Radiant vs Dire — demo.
                </div>
              </div>
            </section>

            <section className="mt-6">
              <h3 className="text-sm font-semibold mb-2">Detailed stats</h3>
              <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.02)] rounded-lg p-3 text-sm text-muted">
                Stats placeholder — charts and per-player details will be added
                when wiring OpenDota.
              </div>
            </section>
          </article>
        )}
      </div>
    </main>
  );
}
