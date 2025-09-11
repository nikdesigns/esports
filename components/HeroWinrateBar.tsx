// components/HeroWinrateBar.tsx
'use client';

import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  LabelList,
} from 'recharts';
import type { Hero } from '@/types'; // optional type hint (see note)

type Props = { heroes: any[]; height?: number };

export default function HeroWinrateBar({ heroes, height = 220 }: Props) {
  // sort by winrate desc, take top 8
  const data = useMemo(() => {
    return [...heroes]
      .sort((a, b) => b.win - a.win)
      .slice(0, 8)
      .map((h) => ({ name: h.name, win: Number(h.win), pick: Number(h.pick) }));
  }, [heroes]);

  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold">Top Winrates</h4>
        <div className="small-muted text-xs">Win %</div>
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 6, right: 8, left: 0, bottom: 6 }}
          >
            <XAxis type="number" domain={[0, 'dataMax + 5']} hide />
            <YAxis
              dataKey="name"
              type="category"
              width={110}
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              wrapperStyle={{
                background: '#0b1220',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
              contentStyle={{
                background: 'transparent',
                border: 'none',
                padding: 8,
              }}
            />
            <Bar dataKey="win" radius={[6, 6, 6, 6]} barSize={12}>
              <LabelList
                dataKey="win"
                position="right"
                formatter={(val: any) => `${val}%`}
              />
              {data.map((entry, idx) => {
                const color = `rgba(57,255,20, ${0.85 - idx * 0.07})`; // subtle gradient by index
                return <Cell key={`cell-${idx}`} fill={color} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
