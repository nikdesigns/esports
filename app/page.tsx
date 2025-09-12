// app/page.tsx
'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import MatchesTabs from '@/components/MatchesTabs';
import PlayerModal from '@/components/PlayerModal';

import { heroes, matches, topPlayers, teams } from '@/data/dummy';

/* ---------- helpers ---------- */
function smallNumberFormat(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(0) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'k';
  return String(n);
}
function seededRandomFraction(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return Math.abs(x - Math.floor(x));
}

/* ---------- components (small inline) ---------- */

function LiveBadgeInline() {
  return (
    <div className="flex items-center gap-2">
      <span
        className="inline-block w-2.5 h-2.5 rounded-full bg-red-600 blink-dot"
        aria-hidden
      />
      <span className="text-xs font-semibold text-red-600">LIVE</span>
    </div>
  );
}

function AgeHeatmapPlaceholder() {
  const cols = 12;
  const rows = 6;
  const values = new Array(rows * cols).fill(0).map((_, idx) => {
    const frac = seededRandomFraction(idx);
    return Math.round(frac * 9);
  });

  return (
    <div className="bg-white border border-gray-200 rounded-md p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-serif font-semibold text-gray-900">
          Age heat map of active players
        </div>
        <div className="text-xs text-gray-500">Dota 2</div>
      </div>

      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      >
        {values.map((v, idx) => {
          const raw = 0.06 + (v / 10) * 0.85;
          const opacity = Math.round(raw * 1000) / 1000;
          const bg = `rgba(100,100,100, ${opacity})`;
          return (
            <div
              key={idx}
              className="w-full h-6 rounded-sm"
              style={{ background: bg }}
            />
          );
        })}
      </div>

      <div className="mt-3 text-xs text-gray-600">
        Legend: darker = more players (demo)
      </div>
    </div>
  );
}

function StatPanel({
  title,
  subtitle,
  unit,
  data,
  linkTo,
  valueLabel,
  colorFrom = '#374151',
}: {
  title: string;
  subtitle?: string;
  unit?: string;
  valueLabel?: string;
  data: { label: string; value: number; rightLabel?: string }[];
  linkTo?: string;
  colorFrom?: string;
}) {
  const header = (
    <div className="p-4 border-b border-gray-100 flex items-start justify-between gap-4">
      <div>
        <div className="text-sm font-serif font-semibold text-gray-900">
          {title}
        </div>
        {subtitle ? (
          <div className="text-xs text-gray-500 mt-1">{subtitle}</div>
        ) : null}
      </div>
      {valueLabel ? (
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">{valueLabel}</div>
        </div>
      ) : null}
    </div>
  );

  return (
    <div className="bg-white border border-gray-100 rounded-md overflow-hidden">
      {linkTo ? <Link href={linkTo}>{header}</Link> : header}

      <div style={{ height: 220 }} className="px-3 py-4">
        <div className="flex flex-col gap-3">
          {data.map((d) => (
            <div key={d.label} className="flex items-center gap-3">
              <div className="w-20 text-xs text-gray-600">{d.label}</div>
              <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                  style={{
                    width: `${Math.min(100, (d.value / Math.max(...data.map((x) => x.value))) * 100)}%`,
                    background: colorFrom,
                    height: '100%',
                  }}
                />
              </div>
              <div className="w-28 text-right text-xs font-medium text-gray-800">
                {d.rightLabel ?? d.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 border-t border-gray-100 text-xs text-gray-600">
        {unit ? `Values shown in ${unit}` : 'Data snapshot (demo)'}
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default function Home() {
  const viewersData = useMemo(
    () => [
      { label: '2025', value: 806577 },
      { label: '2024', value: 1513877 },
      { label: '2023', value: 1442274 },
      { label: '2022', value: 1750253 },
      { label: '2021', value: 2741514 },
      { label: '2020', value: 508082 },
    ],
    []
  );

  const prizeData = useMemo(
    () => [
      { label: '2025', value: 14473206, rightLabel: '$14,473,206' },
      { label: '2024', value: 22778727, rightLabel: '$22,778,727' },
      { label: '2023', value: 31097357, rightLabel: '$31,097,357' },
      { label: '2022', value: 32706347, rightLabel: '$32,706,347' },
    ],
    []
  );

  const tournamentsData = useMemo(
    () => [
      { label: '2025', value: 79 },
      { label: '2024', value: 192 },
      { label: '2023', value: 195 },
      { label: '2022', value: 161 },
    ],
    []
  );

  // Player modal state (open/selected)
  const [selectedPlayerId, setSelectedPlayerId] = useState<number | null>(null);

  function openPlayer(id: number) {
    setSelectedPlayerId(id);
  }
  function closePlayer() {
    setSelectedPlayerId(null);
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <Navbar />
      <TopTicker />

      <section className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left (main dashboard) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Hero / Featured area */}
          <div className="bg-white border border-gray-200 rounded-md p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-serif font-semibold tracking-tight text-gray-900">
                  Dota Esports Hub
                </h1>
                <p className="text-sm text-gray-600 mt-1 max-w-xl">
                  Live matches, stats and trends for Dota 2 — compact dashboard
                  with instant insights.
                </p>

                <div className="mt-4 flex flex-wrap gap-2 items-center">
                  <Link
                    href="/matches"
                    className="text-sm px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800"
                  >
                    View all matches
                  </Link>
                  <Link
                    href="/heroes"
                    className="text-sm px-3 py-1 rounded-full bg-green-50 hover:bg-green-100 text-green-700"
                  >
                    Heroes
                  </Link>
                  <Link
                    href="/players/101"
                    className="text-sm px-3 py-1 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700"
                  >
                    Top players
                  </Link>
                </div>
              </div>

              <div className="hidden md:block w-44 text-right">
                <div className="text-xs text-gray-500">Peak viewers</div>
                <div className="text-xl font-bold text-gray-900">2.74M</div>
                <div className="mt-3 text-xs text-gray-500">
                  Total prize pool
                </div>
                <div className="text-lg font-semibold text-gray-900">$350M</div>
              </div>
            </div>
          </div>

          {/* Matches tabs (live/recent/upcoming) */}
          <div className="bg-white border border-gray-100 rounded-md p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-lg font-serif font-semibold text-gray-900">
                Matches
              </div>
              <div className="text-xs text-gray-500">
                Dota 2 •{' '}
                <Link href="/matches" className="underline">
                  Full list
                </Link>
              </div>
            </div>

            <MatchesTabs />
          </div>

          {/* Heatmap + hero pick small */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <AgeHeatmapPlaceholder />
            </div>

            <div className="bg-white border border-gray-100 rounded-md p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-serif font-semibold text-gray-900">
                  Hero pick vs win
                </div>
                <Link href="/heroes" className="text-xs text-gray-500">
                  See all
                </Link>
              </div>

              <div className="space-y-2">
                {heroes.slice(0, 8).map((h) => (
                  <div key={h.id} className="flex items-center gap-3">
                    <div className="w-2/12 text-xs text-gray-600">{h.name}</div>
                    <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        style={{ width: `${Math.min(100, h.pick * 10)}%` }}
                        className="h-2 bg-gray-700"
                      />
                    </div>
                    <div className="w-14 text-right text-xs font-semibold text-gray-800">
                      {h.win}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <aside className="space-y-4">
          {/* Live matches header */}
          <div className="bg-white border border-gray-100 rounded-md p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600 blink-dot" />
                <span className="text-sm font-semibold text-red-600">
                  LIVE matches
                </span>
              </div>
              <Link href="/matches" className="text-xs text-gray-500">
                All
              </Link>
            </div>

            <div className="mt-3 space-y-2">
              {matches
                .filter((m) => m.status === 'live')
                .slice(0, 4)
                .map((m) => (
                  <Link
                    key={m.id}
                    href={`/matches/${m.id}`}
                    className="block bg-white border border-gray-100 rounded-md p-2 hover:bg-gray-50"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {m.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          {m.subtitle ?? ''}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-900">
                          {m.result || '—'}
                        </div>
                        <div className="text-xs text-red-600 mt-1">LIVE</div>
                      </div>
                    </div>
                  </Link>
                ))}

              {matches.filter((m) => m.status === 'live').length === 0 && (
                <div className="text-sm text-gray-600">No live matches</div>
              )}
            </div>
          </div>

          {/* Top players */}
          <div className="bg-white border border-gray-100 rounded-md overflow-hidden">
            <div className="p-3 border-b border-gray-100 flex items-center justify-between">
              <div className="text-sm font-serif font-semibold text-gray-900">
                Top Players
              </div>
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
                        <div className="flex items-center gap-2">
                          <img
                            src={p.avatar}
                            alt={p.name}
                            className="w-8 h-8 rounded object-cover"
                          />
                          <div>
                            <div className="font-medium text-gray-900">
                              {p.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {p.team ?? '—'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 text-right font-semibold">
                        <button
                          onClick={() => openPlayer(p.id)}
                          className="text-gray-900 hover:underline"
                        >
                          {p.mmr}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Teams */}
          <div className="bg-white border border-gray-100 rounded-md p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-serif font-semibold text-gray-900">
                Ongoing Events
              </div>
              <Link href="/teams" className="text-xs text-gray-500">
                Teams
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
                      <div className="font-medium text-gray-900">{t.name}</div>
                      <div className="text-xs text-gray-500">{t.region}</div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-gray-900">
                    {t.rating}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatPanel
            title="All-time Peak Viewers"
            subtitle="The International 10"
            data={viewersData}
            unit="viewers"
            colorFrom="#111827"
            valueLabel={smallNumberFormat(2_741_514)}
            linkTo="/tournaments"
          />
          <StatPanel
            title="Total Prize Pool"
            subtitle="All tournaments"
            data={prizeData}
            unit="USD"
            colorFrom="#111827"
            valueLabel={`$${smallNumberFormat(350_782_195)}`}
            linkTo="/tournaments"
          />
          <StatPanel
            title="Tournaments"
            subtitle="All time"
            data={tournamentsData}
            unit="count"
            colorFrom="#111827"
            valueLabel={String(2526)}
            linkTo="/tournaments"
          />
        </div>
      </section>

      {/* Lower dashboard */}
      <section className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <AgeHeatmapPlaceholder />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="mb-2 text-sm font-serif font-semibold text-gray-900">
                Featured Matches
              </div>
              <div className="space-y-2">
                {matches.slice(0, 3).map((m) => (
                  <Link
                    key={m.id}
                    href={`/matches/${m.id}`}
                    className="block bg-white border border-gray-100 rounded-md p-3 hover:bg-gray-50"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">
                          {m.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          {m.date} • {m.duration || 'TBD'}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-semibold text-gray-900">
                          {m.result || '—'}
                        </div>
                        {m.status === 'live' && (
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-600 blink-dot" />
                            <div className="text-xs text-red-600">LIVE</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-sm font-serif font-semibold text-gray-900">
                Hero Pick vs Win
              </div>
              <div className="space-y-2">
                {heroes.slice(0, 8).map((h) => (
                  <div key={h.id} className="flex items-center gap-3">
                    <div className="w-2/12 text-xs text-gray-600">{h.name}</div>
                    <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        style={{ width: `${Math.min(100, h.pick * 10)}%` }}
                        className="h-2 bg-gray-700"
                      />
                    </div>
                    <div className="w-14 text-right text-xs font-semibold text-gray-800">
                      {h.win}%
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-right">
                <Link href="/heroes" className="text-xs text-gray-500">
                  View all heroes →
                </Link>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          {/* compact news */}
          <div className="bg-white border border-gray-100 rounded-md p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-serif font-semibold text-gray-900">
                News
              </div>
              <div className="text-xs text-gray-500">Now</div>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-600">
                Roster shuffle rumors: Dire Dynasty exploring a 1-for-1
              </li>
              <li className="text-gray-600">
                Patch 7.35 analysis: Snapfire buff sparks new offlane picks
              </li>
              <li className="text-gray-600">
                Upcoming: European Pro League week 2 starts Sep 14
              </li>
            </ul>
          </div>
        </aside>
      </section>

      <footer className="py-8">
        <div className="max-w-6xl mx-auto px-4 text-gray-600 text-sm">
          © 2025 Dota Esports Hub
        </div>
      </footer>

      {/* Player modal */}
      <PlayerModal
        open={selectedPlayerId !== null}
        playerId={selectedPlayerId}
        onClose={() => closePlayer()}
      />
    </main>
  );
}
