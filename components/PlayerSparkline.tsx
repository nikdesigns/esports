// components/PlayerSparkline.tsx
'use client';

import React, { useMemo } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

/** generate deterministic data from id for demo */
function randomSeries(seed: number) {
  const arr = [];
  let val = 10 + (seed % 7) * 3;
  for (let i = 0; i < 8; i++) {
    val += (Math.sin(seed + i * 1.3) * 4 + (seed % 3)) | 0;
    arr.push({ x: i, y: Math.max(0, Math.round(val + (i % 2 ? 1 : -1))) });
  }
  return arr;
}

export default function PlayerSparkline({ seed = 1 }: { seed?: number }) {
  const data = useMemo(() => randomSeries(seed), [seed]);

  return (
    <div style={{ width: 56, height: 18 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="y"
            stroke="rgba(57,255,20,0.9)"
            strokeWidth={1.6}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
