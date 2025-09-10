// app/page.tsx
'use client';

import Navbar from '@/components/Navbar';
import HeroBanner from '@/components/HeroBanner';
import CompactHeroCard from '@/components/CompactHeroCard';
import HeroModal from '@/components/HeroModal';
import MatchCard from '@/components/MatchCard';
import HeroUIProbe from '@/components/HeroUIProbe';
import HeroCard from '@/components/HeroCard';
import { heroes, matches, topPlayers } from '@/data/dummy';
import { useState } from 'react';

export default function Home() {
  const [openHero, setOpenHero] = useState<any | null>(null);
  const open = Boolean(openHero);

  return (
    <main className="min-h-screen text-white">
      <Navbar />
      <HeroBanner />

      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Trending Heroes</h3>
            <div className="text-xs text-muted">Updated: Sep 2025</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {heroes.map((h) => (
              <HeroCard key={h.id} hero={h} />
            ))}
          </div>

          <div className="mt-4">
            <h4 className="text-lg font-semibold mb-2">Recent Matches</h4>
            <div className="grid grid-cols-1 gap-3">
              {matches.map((m) => (
                <MatchCard key={m.id} m={m} />
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="p-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.03)]">
            <h4 className="text-sm font-semibold mb-3">Top Players</h4>
            <ul className="space-y-3">
              {topPlayers.map((p) => (
                <li key={p.id} className="flex items-center gap-3">
                  <img
                    src={p.avatar}
                    alt={p.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 text-sm">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-muted">MMR {p.mmr}</div>
                  </div>
                  <div className="font-semibold">{p.mmr}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.03)]">
            <h4 className="text-sm font-semibold mb-3">Quick Actions</h4>
            <div className="flex flex-col gap-2">
              <button className="px-3 py-2 rounded-md bg-[var(--accent)] text-black font-medium">
                Start match scan
              </button>
              <button className="px-3 py-2 rounded-md border border-[rgba(255,255,255,0.04)]">
                Import replay
              </button>
            </div>
          </div>
        </aside>
      </div>

      <HeroModal
        hero={openHero}
        open={open}
        onClose={() => setOpenHero(null)}
      />

      <footer className="py-6">
        <div className="max-w-6xl mx-auto px-6 text-muted text-sm">
          © 2025 Dota Esports Hub — HeroUI
        </div>
      </footer>
    </main>
  );
}
