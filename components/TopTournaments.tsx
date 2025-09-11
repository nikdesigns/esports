// components/TopTournaments.tsx
'use client';
import React from 'react';
import { tournaments as defaultTournaments } from '@/data/dummy';

export default function TopTournaments({
  tournaments = defaultTournaments,
}: {
  tournaments?: any[];
}) {
  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3">
      <h4 className="text-sm font-semibold mb-2">Top Tournaments</h4>

      <ul className="space-y-2">
        {tournaments.slice(0, 5).map((tr) => (
          <li key={tr.id} className="flex items-center justify-between">
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{tr.name}</div>
              <div className="small-muted text-xs">{tr.date}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold">{tr.prize}</div>
              <div className="small-muted text-xs">{tr.teams} teams</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
