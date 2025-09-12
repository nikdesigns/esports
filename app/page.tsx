// app/page.tsx
'use client';

import React, { useMemo } from 'react';
import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import MatchesTabs from '@/components/MatchesTabs';

import { heroes, matches, topPlayers, teams, tournaments } from '@/data/dummy';

/* Optional chart components — keep imports only if the files exist */
import HeroWinrateBar from '@/components/HeroWinrateBar';
import TopHeroesTable from '@/components/TopHeroesTable';
import FeaturedMatches from '@/components/FeaturedMatches';
import StatsOverview from '@/components/StatsOverview';
import HeroPickWinChart from '@/components/HeroPickWinChart';
import TopPlayersTable from '@/components/TopPlayersTable';
import TopTeamsTable from '@/components/TopTeamsTable';
import TopTournaments from '@/components/TopTournaments';
import NewsFeed from '@/components/NewsFeed';

/* ---------- helpers ---------- */
function smallNumberFormat(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(0) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'k';
  return String(n);
}

/* ---------- Live match card ---------- */
function LiveMatchCard({ m }: { m: any }) {
  const parts = String(m.title).split(' ');
  const leftName = parts[0] ?? '';
  const rightName = parts[parts.length - 1] ?? '';

  const findLogo = (name: string) => {
    const t = teams.find(
      (team) =>
        team.name.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(team.name.toLowerCase())
    );
    return t?.logo ?? '/images/teams/placeholder.png';
  };

  const leftLogo = findLogo(leftName);
  const rightLogo = findLogo(rightName);

  return (
    <div className="relative rounded-xl overflow-hidden">
      <div
        className="w-full rounded-xl"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.45), rgba(0,0,0,0.12))',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.02)',
        }}
      >
        <div className="flex items-center gap-4 p-3">
          <div className="flex items-center">
            <div
              className="flex items-center justify-center rounded-l-md text-xs font-semibold"
              style={{
                background:
                  'linear-gradient(180deg, rgba(122,20,20,0.95), rgba(80,20,20,0.9))',
                color: 'rgba(255,230,230,0.95)',
                width: 52,
                height: 52,
                transform: 'rotate(-90deg)',
                transformOrigin: 'center',
                marginLeft: -8,
                marginRight: 6,
                boxShadow: 'inset 0 -10px 30px rgba(0,0,0,0.4)',
              }}
            >
              LIVE
            </div>
          </div>

          <div className="flex-1 flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={leftLogo}
                alt="left"
                className="w-8 h-8 rounded object-cover"
              />
              <div className="text-sm font-semibold truncate">{m.title}</div>
              <img
                src={rightLogo}
                alt="right"
                className="w-8 h-8 rounded object-cover ml-2"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xs text-muted mr-2">{m.date}</div>
            <button
              className="px-3 py-1 rounded-md text-sm font-medium"
              style={{
                background: 'rgba(255,255,255,0.06)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              Stats
            </button>
          </div>
        </div>

        <div className="px-3 pb-3">
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted">
              {m.subtitle ?? 'Playoffs, Day 1'}
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm font-semibold">{m.result}</div>
              <div className="text-xs badge-live">LIVE</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Right sidebar ---------- */
function RightSidebar({ matchesList }: { matchesList: any[] }) {
  const live = matchesList.filter((m) => m.status === 'live');
  const upcoming = matchesList.filter((m) => m.status === 'upcoming');

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded-full bg-[var(--accent)] shadow-neo" />
            <div className="text-sm font-semibold">LIVE matches</div>
          </div>
          <div className="text-xs text-muted">Dota 2</div>
        </div>

        <div className="space-y-3">
          {live.length ? (
            live.map((m) => <LiveMatchCard key={m.id} m={m} />)
          ) : (
            <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3 text-sm text-muted">
              No live matches
            </div>
          )}
        </div>
      </div>

      <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl">
        <div className="p-3 flex items-center justify-between">
          <div className="text-sm font-semibold">Upcoming matches</div>
          <div className="text-xs text-muted">GMT+0</div>
        </div>

        <div className="divide-y divide-[rgba(255,255,255,0.02)]">
          {upcoming.slice(0, 6).map((m) => (
            <div key={m.id} className="p-3 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{m.title}</div>
                <div className="text-xs text-muted">
                  {m.date} • {m.duration || 'TBD'}
                </div>
              </div>
              <div className="text-xs text-muted">View</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Deterministic heatmap ---------- */
function seededRandomFraction(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return Math.abs(x - Math.floor(x));
}

function AgeHeatmapPlaceholder() {
  const cols = 12;
  const rows = 6;
  const values = new Array(rows * cols).fill(0).map((_, idx) => {
    const frac = seededRandomFraction(idx);
    return Math.round(frac * 9);
  });

  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-semibold">
          Age heat map of active players
        </div>
        <div className="text-xs text-muted">Dota 2</div>
      </div>

      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      >
        {values.map((v, idx) => {
          const raw = 0.06 + (v / 10) * 0.85;
          const opacity = Math.round(raw * 1000) / 1000;
          return (
            <div
              key={idx}
              className="w-full h-6 rounded-sm"
              style={{ background: `rgba(57,255,20, ${opacity})` }}
            />
          );
        })}
      </div>

      <div className="mt-3 text-xs text-muted">
        Legend: darker = more players (demo)
      </div>
    </div>
  );
}

/* ---------- StatPanel & helpers (same as before) ---------- */
function StatPanel({
  title,
  subtitle,
  unit,
  data,
  colorFrom = 'rgba(255,90,144,0.95)',
  valueLabel,
}: {
  title: string;
  subtitle?: string;
  unit?: string;
  valueLabel?: string;
  data: { label: string; value: number; rightLabel?: string }[];
  colorFrom?: string;
}) {
  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl overflow-hidden">
      <div className="p-4 border-b border-[rgba(255,255,255,0.02)] flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold">{title}</div>
          {subtitle ? (
            <div className="text-xs text-muted mt-1">{subtitle}</div>
          ) : null}
        </div>
        {valueLabel ? (
          <div className="text-right">
            <div className="text-2xl font-bold">{valueLabel}</div>
          </div>
        ) : null}
      </div>

      <div style={{ height: 260 }} className="px-3 py-4">
        <div className="flex flex-col gap-3">
          {data.map((d) => (
            <div key={d.label} className="flex items-center gap-3">
              <div className="w-20 text-xs text-muted">{d.label}</div>
              <div className="flex-1 bg-[rgba(255,255,255,0.02)] rounded-full h-2 overflow-hidden">
                <div
                  style={{
                    width: `${Math.min(100, (d.value / Math.max(...data.map((x) => x.value))) * 100)}%`,
                    background: colorFrom,
                    height: '100%',
                  }}
                />
              </div>
              <div className="w-28 text-right text-xs font-medium">
                {d.rightLabel ?? d.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 border-t border-[rgba(255,255,255,0.02)] text-xs text-muted">
        {unit ? `Values shown in ${unit}` : 'Data snapshot (demo)'}
      </div>
    </div>
  );
}

/* ---------- Demo panel data ---------- */
function buildViewersPanelData() {
  return [
    { label: '2025', value: 806577 },
    { label: '2024', value: 1513877 },
    { label: '2023', value: 1442274 },
    { label: '2022', value: 1750253 },
    { label: '2021', value: 2741514 },
    { label: '2020', value: 508082 },
    { label: '2019', value: 1965328 },
    { label: '2018', value: 1205979 },
    { label: '2017', value: 925375 },
  ];
}

function buildPrizePoolPanelData() {
  return [
    { label: '2025', value: 14473206, rightLabel: '$14,473,206' },
    { label: '2024', value: 22778727, rightLabel: '$22,778,727' },
    { label: '2023', value: 31097357, rightLabel: '$31,097,357' },
    { label: '2022', value: 32706347, rightLabel: '$32,706,347' },
    { label: '2021', value: 49070764, rightLabel: '$49,070,764' },
    { label: '2020', value: 9933200, rightLabel: '$9,933,200' },
    { label: '2019', value: 46430871, rightLabel: '$46,430,871' },
    { label: '2018', value: 40492092, rightLabel: '$40,492,092' },
    { label: '2017', value: 35454882, rightLabel: '$35,454,882' },
  ];
}

function buildTournamentsPanelData() {
  return [
    { label: '2025', value: 79 },
    { label: '2024', value: 192 },
    { label: '2023', value: 195 },
    { label: '2022', value: 161 },
    { label: '2021', value: 176 },
    { label: '2020', value: 256 },
    { label: '2019', value: 209 },
    { label: '2018', value: 111 },
    { label: '2017', value: 69 },
  ];
}

/* ---------- Page component ---------- */
export default function Home() {
  const viewersData = useMemo(() => buildViewersPanelData(), []);
  const prizeData = useMemo(() => buildPrizePoolPanelData(), []);
  const tournamentsData = useMemo(() => buildTournamentsPanelData(), []);

  const allMatches = matches ?? [];
  const rightMatches = allMatches.slice(0, 8);

  return (
    <main className="min-h-screen text-white">
      <Navbar />
      <TopTicker />

      {/* top: matches area */}
      <section className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <MatchesTabs />
        </div>

        <aside className="space-y-4">
          <RightSidebar matchesList={rightMatches} />
        </aside>
      </section>

      {/* big 3-panel stats */}
      <section className="max-w-6xl mx-auto px-4 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatPanel
            title="All-time Peak Viewers"
            subtitle="The International 10"
            data={viewersData}
            unit="viewers"
            colorFrom="rgba(255,54,141,1)"
            valueLabel={smallNumberFormat(2_741_514)}
          />

          <StatPanel
            title="Total Prize Pool"
            subtitle="All tournaments"
            data={prizeData}
            unit="USD"
            colorFrom="rgba(57,255,20,0.95)"
            valueLabel={`$${smallNumberFormat(350_782_195)}`}
          />

          <StatPanel
            title="Tournaments"
            subtitle="All time"
            data={tournamentsData}
            unit="count"
            colorFrom="rgba(95,176,255,0.95)"
            valueLabel={String(2526)}
          />
        </div>
      </section>

      {/* lower dashboard */}
      <section className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <AgeHeatmapPlaceholder />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="mb-2 text-sm font-semibold">Featured Matches</div>
              <div className="space-y-2">
                {matches.slice(0, 3).map((m) => (
                  <div
                    key={m.id}
                    className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-lg p-3"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{m.title}</div>
                        <div className="text-xs text-muted">
                          {m.date} • {m.duration || 'TBD'}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-semibold">{m.result}</div>
                        {m.status === 'live' && (
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500 blink-dot" />
                            <span className="text-xs font-semibold text-red-400">
                              LIVE
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold">Hero Pick vs Win</div>
              <div className="space-y-2">
                {heroes.slice(0, 8).map((h) => (
                  <div key={h.id} className="flex items-center gap-3">
                    <div className="w-2/12 text-xs text-muted">{h.name}</div>
                    <div className="flex-1 bg-[rgba(255,255,255,0.02)] rounded-full h-2 overflow-hidden">
                      <div
                        style={{ width: `${Math.min(100, h.pick * 10)}%` }}
                        className="h-2 bg-[rgba(57,255,20,0.9)]"
                      />
                    </div>
                    <div className="w-14 text-right text-xs font-semibold">
                      {h.win}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold">News</div>
              <div className="text-xs text-muted">Now</div>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="text-muted">
                Roster shuffle rumors: Dire Dynasty exploring a 1-for-1
              </li>
              <li className="text-muted">
                Patch 7.35 analysis: Snapfire buff sparks new offlane picks
              </li>
              <li className="text-muted">
                Upcoming: European Pro League week 2 starts tomorrow
              </li>
            </ul>
          </div>

          <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl overflow-hidden">
            <div className="p-3 border-b border-[rgba(255,255,255,0.02)]">
              <div className="text-sm font-semibold">Top Players</div>
            </div>
            <div className="p-3">
              <table className="w-full text-sm">
                <tbody>
                  {topPlayers.slice(0, 6).map((p, i) => (
                    <tr
                      key={p.id}
                      className="border-t border-[rgba(255,255,255,0.02)]"
                    >
                      <td className="py-2 w-6 text-sm">{i + 1}</td>
                      <td className="py-2">
                        <div className="flex items-center gap-2">
                          <img
                            src={p.avatar}
                            alt={p.name}
                            className="w-8 h-8 rounded object-cover"
                          />
                          <div>
                            <div className="font-medium">{p.name}</div>
                            <div className="text-xs text-muted">
                              {p.team ?? '—'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 text-right font-semibold">{p.mmr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold">Ongoing Events</div>
              <div className="text-xs text-muted">Dota 2</div>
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
                      <div className="font-medium">{t.name}</div>
                      <div className="text-xs text-muted">{t.region}</div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold">{t.rating}</div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <footer className="py-6">
        <div className="max-w-6xl mx-auto px-4 text-muted text-sm">
          © 2025 Dota Esports Hub
        </div>
      </footer>
    </main>
  );
}
