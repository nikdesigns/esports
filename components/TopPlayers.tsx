// components/TopPlayers.tsx
'use client';

import React from 'react';
import { topPlayers as defaultPlayers } from '@/data/dummy';
import { Card, CardBody } from '@heroui/react';

/** helper to get badge class for top ranks */
function rankClass(rank: number) {
  if (rank === 1) return 'gold';
  if (rank === 2) return 'silver';
  if (rank === 3) return 'bronze';
  return 'default';
}

/** tiny sparkline SVG placeholder — replace with real sparkline later */
function Sparkline({ seed = 1 }: { seed?: number }) {
  const points = '0,14 10,8 20,11 30,4 40,9 50,7 56,10';
  return (
    <svg
      className="lb-spark"
      viewBox="0 0 56 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <polyline
        points={points}
        stroke="rgba(57,255,20,0.5)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <polyline
        points={points}
        stroke="rgba(57,255,20,0.18)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function TopPlayers({
  players = defaultPlayers,
}: {
  players?: any[];
}) {
  return (
    <Card className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)]">
      <CardBody className="p-3">
        <h4 className="text-sm font-semibold mb-3">Top Players</h4>

        <div className="space-y-2">
          {players.slice(0, 8).map((p, i) => {
            const rank = i + 1;
            return (
              <div key={p.id} className="leaderboard-row">
                {/* Rank badge */}
                <div className={`leaderboard-rank ${rankClass(rank)}`}>
                  {rank}
                </div>

                {/* Avatar */}
                <img src={p.avatar} alt={p.name} className="leader-avatar" />

                {/* Name + meta */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="lb-name truncate">{p.name}</div>
                  <div className="lb-meta">
                    {p.country ?? ''} • {p.recent ?? '—'}
                  </div>
                </div>

                {/* Sparkline */}
                <div className="mr-3">
                  <Sparkline seed={i} />
                </div>

                {/* MMR */}
                <div className="lb-mmr">{p.mmr}</div>
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
