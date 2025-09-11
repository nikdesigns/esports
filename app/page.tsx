// app/page.tsx
'use client';

import React, { useMemo } from 'react';
import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import MatchesTabs from '@/components/MatchesTabs';

import { heroes, matches, topPlayers, teams, tournaments } from '@/data/dummy';

/**
 * Charts
 */
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';

/* ---------- Small helpers ---------- */

function smallNumberFormat(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(0) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'k';
  return String(n);
}

/* ---------- Stat Panel component (single card with vertical bars) ---------- */
function StatPanel({
  title,
  subtitle,
  unit,
  data,
  colorFrom = 'rgba(255,90,144,0.9)',
  colorTo = 'rgba(255,90,144,0.25)',
  valueLabel,
}: {
  title: string;
  subtitle?: string;
  unit?: string;
  valueLabel?: string;
  data: { label: string; value: number; rightLabel?: string }[];
  colorFrom?: string;
  colorTo?: string;
}) {
  // Recharts expects numeric x axis. We'll render vertical bars (layout="vertical")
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
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 6, right: 10, left: 6, bottom: 6 }}
          >
            <CartesianGrid stroke="rgba(255,255,255,0.02)" vertical={false} />
            <XAxis
              type="number"
              hide
              domain={[0, 'dataMax + dataMax * 0.15']}
            />
            <YAxis
              type="category"
              dataKey="label"
              width={90}
              tick={{ fontSize: 12, fill: 'rgba(255,255,255,0.85)' }}
            />
            <Tooltip
              wrapperStyle={{
                background: '#0b1220',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
              formatter={(value: any) => {
                if (typeof value === 'number') return [value, unit ?? ''];
                return value;
              }}
            />
            <Bar dataKey="value" barSize={14} radius={[6, 6, 6, 6]}>
              {data.map((entry, index) => {
                // create slight gradient by interpolating alpha
                const alpha = 0.9 - Math.min(index * 0.06, 0.6);
                const fill = colorFrom.replace(/,([^,]+)\)$/, `,${alpha})`);
                return <Cell key={`c-${index}`} fill={fill} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="p-3 border-t border-[rgba(255,255,255,0.02)] text-xs text-muted">
        {unit ? `Values shown in ${unit}` : 'Data snapshot (dummy)'}
      </div>
    </div>
  );
}

/* ---------- Right sidebar: LIVE + Upcoming compact list ---------- */
function RightSidebar({ matchesList }: { matchesList: any[] }) {
  const live = matchesList.filter((m) => m.status === 'live');
  const upcoming = matchesList.filter((m) => m.status === 'upcoming');

  return (
    <div className="space-y-4">
      {/* Live matches card */}
      <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl">
        <div className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded-full bg-[var(--accent)] shadow-neo" />
            <div className="text-sm font-semibold">LIVE matches</div>
          </div>
          <div className="text-xs text-muted">Dota 2</div>
        </div>

        <div className="divide-y divide-[rgba(255,255,255,0.02)]">
          {live.length ? (
            live.map((m) => (
              <div
                key={m.id}
                className="p-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-medium truncate">{m.title}</div>
                  <div className="text-xs text-muted">{m.date}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm font-semibold">{m.result}</div>
                  <div className="text-xs badge-live">LIVE</div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-3 text-sm text-muted">No live matches</div>
          )}
        </div>
      </div>

      {/* Upcoming */}
      <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl">
        <div className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded bg-[rgba(255,255,255,0.04)]" />
            <div className="text-sm font-semibold">Upcoming matches</div>
          </div>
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

/* ---------- Heatmap placeholder (compact grid) ---------- */
function AgeHeatmapPlaceholder() {
  // create small grid values
  const cols = 12;
  const rows = 6;
  const values = new Array(rows * cols)
    .fill(0)
    .map((_, i) => Math.round(Math.random() * 9));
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
          const opacity = 0.06 + (v / 10) * 0.85;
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

/* ---------- Transform dummy data for stat panels ---------- */
function buildViewersPanelData() {
  // Simulate yearly peak viewers from dummy years in matches or static fallback
  const sample = [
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
  return sample;
}

function buildPrizePoolPanelData() {
  const sample = [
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
  return sample;
}

function buildTournamentsPanelData() {
  const sample = [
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
  return sample;
}

/* ---------- Full page render ---------- */

export default function Home() {
  const viewersData = useMemo(() => buildViewersPanelData(), []);
  const prizeData = useMemo(() => buildPrizePoolPanelData(), []);
  const tournamentsData = useMemo(() => buildTournamentsPanelData(), []);

  // Prepare right sidebar matches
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

      {/* lower dashboard: heatmap + featured matches + side leaderboard */}
      <section className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Heatmap + Featured matches stacked */}
        <div className="lg:col-span-2 space-y-4">
          <AgeHeatmapPlaceholder />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              {/* Featured matches */}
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
                          <div className="badge-live">LIVE</div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {/* Hero Pick vs Win (compact): reuse or link to larger chart */}
              <div className="mb-2 text-sm font-semibold">Hero Pick vs Win</div>
              {/* Quick minimal chart using inline bars (fallback if chart lib missing) */}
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

        {/* Right: News + compact Top Players table + teams/tournaments */}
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

          {/* Top players compact table */}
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

          {/* Teams */}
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
