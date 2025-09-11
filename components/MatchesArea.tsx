// components/MatchesArea.tsx
'use client';

import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

type Props = { matches: any[]; height?: number };

export default function MatchesArea({ matches, height = 200 }: Props) {
  // transform matches to daily buckets (simple grouping by date)
  const data = useMemo(() => {
    const map = new Map<
      string,
      { date: string; count: number; avgDuration: number }
    >();
    matches.forEach((m) => {
      const date = m.date || 'Unknown';
      const cur = map.get(date) ?? { date, count: 0, avgDuration: 0 };
      cur.count += 1;
      cur.avgDuration += m.duration || 0;
      map.set(date, cur);
    });
    const arr = Array.from(map.values()).map((d) => ({
      date: d.date,
      matches: d.count,
      avgDuration: d.count ? Math.round(d.avgDuration / d.count) : 0,
    }));
    // sort by date string (your dummy dates are YYYY-MM-DD so safe)
    arr.sort((a, b) => (a.date > b.date ? 1 : -1));
    return arr;
  }, [matches]);

  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold">Match Volume</h4>
        <div className="small-muted text-xs">by day</div>
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <AreaChart
            data={data}
            margin={{ top: 8, right: 12, left: 0, bottom: 6 }}
          >
            <defs>
              <linearGradient id="gradMatches" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="rgba(57,255,20,0.28)"
                  stopOpacity={1}
                />
                <stop
                  offset="100%"
                  stopColor="rgba(57,255,20,0.04)"
                  stopOpacity={1}
                />
              </linearGradient>
            </defs>

            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <CartesianGrid stroke="rgba(255,255,255,0.02)" vertical={false} />
            <Tooltip
              wrapperStyle={{
                background: '#0b1220',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
              formatter={(v: any, name: any) => [
                v,
                name === 'matches' ? 'Matches' : 'Avg duration (m)',
              ]}
            />
            <Area
              type="monotone"
              dataKey="matches"
              stroke="rgba(57,255,20,0.9)"
              fill="url(#gradMatches)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
