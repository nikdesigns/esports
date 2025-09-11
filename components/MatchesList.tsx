// components/MatchesList.tsx
'use client';
import React from 'react';
import { matches as defaultMatches } from '@/data/dummy';

export default function MatchesList({
  matches = defaultMatches,
}: {
  matches?: any[];
}) {
  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl card-dense">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold">Matches</h4>
        <div className="text-xs text-muted">All regions</div>
      </div>

      <table className="w-full compact-table">
        <thead>
          <tr>
            <th className="text-left pl-0">Match</th>
            <th>Time</th>
            <th className="text-right">Score</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((m) => (
            <tr key={m.id} className="row-divider">
              <td className="pl-0">
                <div className="flex items-center gap-3">
                  <div>
                    <div className="font-medium truncate">{m.title}</div>
                    <div className="small-muted">{m.date}</div>
                  </div>
                </div>
              </td>
              <td className="text-sm small-muted">{m.duration}m</td>
              <td className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <div className="text-sm font-semibold">{m.result}</div>
                  {m.winner ? (
                    <div className="badge-live">{m.winner.split(' ')[0]}</div>
                  ) : null}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
