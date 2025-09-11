// components/HeroPickWinChart.tsx
'use client';

import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Scatter,
  Cell,
} from 'recharts';
import { heroes as defaultHeroes } from '@/data/dummy';

export default function HeroPickWinChart({
  heroes = defaultHeroes,
}: {
  heroes?: any[];
}) {
  const data = useMemo(() => {
    return heroes.slice(0, 10).map((h) => ({
      name: h.name,
      pick: Number(h.pick),
      win: Number(h.win),
    }));
  }, [heroes]);

  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold">Hero Pick vs Win</h4>
        <span className="small-muted text-xs">Top 10 heroes</span>
      </div>
      <div style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer>
          <ScatterChart margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
            />
            <XAxis
              type="number"
              dataKey="pick"
              name="Pickrate"
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 11 }}
            />
            <YAxis
              type="number"
              dataKey="win"
              name="Winrate"
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 11 }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                background: '#0b1220',
                border: '1px solid rgba(255,255,255,0.05)',
                fontSize: 12,
              }}
              formatter={(value, name) => [`${value}%`, name]}
            />
            <Scatter data={data} fill="rgba(57,255,20,0.9)">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="rgba(57,255,20,0.7)" />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
