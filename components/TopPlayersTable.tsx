// components/TopPlayersTable.tsx
'use client';

import React from 'react';
import { topPlayers as defaultPlayers } from '@/data/dummy';
import { Card, CardBody } from '@heroui/react';

export default function TopPlayersTable({
  players = defaultPlayers,
}: {
  players?: any[];
}) {
  return (
    <Card className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)]">
      <CardBody className="p-3">
        <h4 className="text-sm font-semibold mb-3">Top Players</h4>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-muted text-xs">
              <th className="text-left font-medium">#</th>
              <th className="text-left font-medium">Player</th>
              <th className="text-left font-medium">Team</th>
              <th className="text-right font-medium">MMR</th>
            </tr>
          </thead>
          <tbody>
            {players.slice(0, 8).map((p, i) => (
              <tr
                key={p.id}
                className="border-t border-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.02)]"
              >
                <td className="py-2">{i + 1}</td>
                <td className="py-2 flex items-center gap-2">
                  <img
                    src={p.avatar}
                    alt={p.name}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="truncate">{p.name}</span>
                </td>
                <td className="py-2 text-muted">{p.team ?? '—'}</td>
                <td className="py-2 text-right font-semibold">{p.mmr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardBody>
    </Card>
  );
}
