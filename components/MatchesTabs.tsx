'use client';
import React, { useState } from 'react';
import { matches as allMatches } from '@/data/dummy';

const tabs = ['Live', 'Upcoming', 'Finished'];

export default function MatchesTabs() {
  const [active, setActive] = useState('Live');

  const filtered = allMatches.filter((m) => {
    if (active === 'Live') return m.status === 'live';
    if (active === 'Upcoming') return m.status === 'upcoming';
    return m.status === 'finished';
  });

  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl card-dense">
      <div className="flex items-center gap-3 mb-3">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`px-3 py-1 rounded-md text-sm ${
              active === t
                ? 'bg-[var(--accent)] text-black font-medium'
                : 'text-muted'
            }`}
          >
            {t}
          </button>
        ))}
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
          {filtered.map((m) => (
            <tr key={m.id} className="row-divider">
              <td className="pl-0">
                <div className="font-medium">{m.title}</div>
                <div className="small-muted">{m.date}</div>
              </td>
              <td className="small-muted">{m.duration}m</td>
              <td className="text-right">
                <span className="font-semibold">{m.result}</span>
                {m.status === 'live' && (
                  <span className="ml-2 badge-live">LIVE</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
