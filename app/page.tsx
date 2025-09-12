// app/page.tsx
import React, { useMemo } from 'react';
import Link from 'next/link';

import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import MatchesTabs from '@/components/MatchesTabs';

import { heroes, matches, topPlayers, teams } from '@/data/dummy';

/* helpers */
function smallNumberFormat(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'k';
  return String(n);
}

/* Deterministic seeded fraction (stable) */
function seededFraction(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return Math.abs(x - Math.floor(x));
}

function HeatmapPlaceholder() {
  const cols = 12;
  const rows = 4;
  const values = new Array(rows * cols)
    .fill(0)
    .map((_, i) => Math.round(seededFraction(i) * 9));

  return (
    <div className="bg-white border border-gray-200 rounded-sm p-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-serif text-sm text-gray-900">
          Player density (demo)
        </h3>
        <span className="text-xs text-gray-500">snapshot</span>
      </div>

      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      >
        {values.map((v, idx) => {
          const opacity = 0.06 + (v / 10) * 0.85;
          return (
            <div
              key={idx}
              className="w-full h-6 rounded-sm"
              style={{ background: `rgba(120,120,120, ${opacity})` }}
            />
          );
        })}
      </div>

      <p className="mt-2 text-xs text-gray-600">Darker = more players (demo)</p>
    </div>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="inline-block w-2.5 h-2.5 rounded-full bg-red-600"
        aria-hidden
      />
      <span className="text-xs font-medium text-red-600">LIVE</span>
    </span>
  );
}

export const metadata = {
  title: 'Home | Dota Esports Hub',
};

export default function Home() {
  const liveMatches = useMemo(
    () => matches.filter((m) => m.status === 'live'),
    []
  );
  const recentMatches = useMemo(
    () => matches.filter((m) => m.status === 'finished'),
    []
  );
  const upcomingMatches = useMemo(
    () => matches.filter((m) => m.status === 'upcoming'),
    []
  );

  return (
    <main className="bg-gray-50 text-gray-900 min-h-screen antialiased">
      <Navbar />
      <TopTicker />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-6">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="font-serif text-2xl text-gray-900">
                Dota Esports Hub
              </h1>
              <p className="text-sm text-gray-600 mt-1 max-w-xl">
                Clean, compact Dota 2 coverage — live matches, hero snapshots,
                player rankings and tournament stats.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/matches"
                  className="text-sm px-3 py-1 rounded-sm bg-white border border-gray-200 text-gray-800 hover:bg-gray-100"
                >
                  View matches
                </Link>
                <Link
                  href="/heroes"
                  className="text-sm px-3 py-1 rounded-sm bg-white border border-gray-200 text-gray-800 hover:bg-gray-100"
                >
                  Heroes
                </Link>
                <Link
                  href="/teams"
                  className="text-sm px-3 py-1 rounded-sm bg-white border border-gray-200 text-gray-800 hover:bg-gray-100"
                >
                  Teams
                </Link>
                <Link
                  href="/tournaments"
                  className="text-sm px-3 py-1 rounded-sm bg-white border border-gray-200 text-gray-800 hover:bg-gray-100"
                >
                  Tournaments
                </Link>
              </div>
            </div>

            <div className="hidden md:block text-right">
              <div className="text-xs text-gray-500">Peak viewers</div>
              <div className="text-2xl font-semibold">2.74M</div>
              <div className="mt-3 text-xs text-gray-500">Total prize pool</div>
              <div className="text-lg font-medium">$350M</div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 space-y-4">
            <div className="bg-white border border-gray-200 rounded-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-serif text-lg text-gray-900">Matches</h2>
                <div className="text-xs text-gray-500">
                  <Link href="/matches" className="hover:underline">
                    Full list
                  </Link>
                </div>
              </div>

              <MatchesTabs />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <HeatmapPlaceholder />

              <div className="bg-white border border-gray-200 rounded-sm p-3">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-sm text-gray-900">
                    Top hero picks
                  </h3>
                  <Link href="/heroes" className="text-xs text-gray-500">
                    See all
                  </Link>
                </div>

                <div className="space-y-2">
                  {heroes.slice(0, 8).map((h) => (
                    <div key={h.id} className="flex items-center gap-3">
                      <div className="w-3/12 text-xs text-gray-600">
                        {h.name}
                      </div>
                      <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          style={{ width: `${Math.min(100, h.pick * 10)}%` }}
                          className="h-2 bg-gray-700"
                        />
                      </div>
                      <div className="w-12 text-right text-xs font-medium text-gray-800">
                        {h.win}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-sm p-3">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <LiveBadge />
                  <h4 className="text-sm font-semibold text-gray-900">
                    Live matches
                  </h4>
                </div>
                <Link href="/matches" className="text-xs text-gray-500">
                  All
                </Link>
              </div>

              <div className="space-y-2">
                {liveMatches.length ? (
                  liveMatches.slice(0, 6).map((m) => (
                    <Link
                      key={m.id}
                      href="/matches"
                      className="block p-2 rounded-sm hover:bg-gray-50 border border-transparent"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {m.title}
                          </div>
                          <div className="text-xs text-gray-600">
                            {m.subtitle ?? ''}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-gray-800">
                            {m.result || '—'}
                          </div>
                          <div className="text-xs text-red-600 mt-1">LIVE</div>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="text-sm text-gray-600">No live matches</div>
                )}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-sm">
              <div className="px-3 py-3 border-b border-gray-100 flex items-center justify-between">
                <h4 className="font-serif text-sm text-gray-900">
                  Top players
                </h4>
                <Link href="/players/101" className="text-xs text-gray-500">
                  View
                </Link>
              </div>

              <div className="p-3">
                <table className="w-full text-sm">
                  <tbody>
                    {topPlayers.slice(0, 6).map((p, i) => (
                      <tr key={p.id} className="border-t border-gray-100">
                        <td className="py-2 w-6 text-sm text-gray-700">
                          {i + 1}
                        </td>
                        <td className="py-2">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.avatar}
                              alt={p.name}
                              className="w-8 h-8 rounded object-cover"
                            />
                            <div>
                              <div className="text-sm text-gray-900">
                                {p.name}
                              </div>
                              <div className="text-xs text-gray-600">
                                {p.team ?? '—'}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 text-right font-medium text-gray-800">
                          <Link
                            href={`/players/${p.id}`}
                            className="hover:underline"
                          >
                            {p.mmr}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-sm p-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-serif text-sm text-gray-900">Teams</h4>
                <Link href="/teams" className="text-xs text-gray-500">
                  All
                </Link>
              </div>

              <ul className="space-y-2 text-sm">
                {teams.slice(0, 4).map((t) => (
                  <li key={t.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={t.logo}
                        alt={t.name}
                        className="w-8 h-8 rounded object-cover"
                      />
                      <div>
                        <div className="text-sm text-gray-900">{t.name}</div>
                        <div className="text-xs text-gray-600">{t.region}</div>
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-gray-800">
                      {t.rating}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-sm text-gray-900">
                All-time peak viewers
              </h3>
              <Link href="/tournaments" className="text-xs text-gray-500">
                Details
              </Link>
            </div>
            <div className="text-2xl font-semibold">2.74M</div>
            <div className="mt-3 text-sm text-gray-600">
              The International (peak)
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-sm text-gray-900">
                Total prize pool
              </h3>
              <Link href="/tournaments" className="text-xs text-gray-500">
                Details
              </Link>
            </div>
            <div className="text-2xl font-semibold">$350M</div>
            <div className="mt-3 text-sm text-gray-600">
              All tournaments (demo)
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-sm text-gray-900">Tournaments</h3>
              <Link href="/tournaments" className="text-xs text-gray-500">
                See list
              </Link>
            </div>
            <div className="text-2xl font-semibold">2,526</div>
            <div className="mt-3 text-sm text-gray-600">All-time (demo)</div>
          </div>
        </section>

        <footer className="mt-8 text-xs text-gray-600">
          © 2025 Dota Esports Hub — content-first view
        </footer>
      </div>
    </main>
  );
}
