// components/MatchesTabs.tsx
'use client';

import React, { useState } from 'react';
import { matches as dummyMatches } from '@/data/dummy';

type TabKey = 'recent' | 'live' | 'upcoming';

export default function MatchesTabs() {
  const [tab, setTab] = useState<TabKey>('recent');

  const liveMatches = dummyMatches.filter((m) => m.status === 'live');
  const upcoming = dummyMatches.filter((m) => m.status === 'upcoming');
  const recent = dummyMatches.filter((m) => m.status === 'finished');

  const list =
    tab === 'live' ? liveMatches : tab === 'upcoming' ? upcoming : recent;

  return (
    <div>
      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-gray-100 pb-2 mb-3">
        <button
          onClick={() => setTab('recent')}
          className={`text-sm py-1 ${tab === 'recent' ? 'font-semibold text-gray-900' : 'text-gray-600'}`}
        >
          Recent
        </button>

        <button
          onClick={() => setTab('live')}
          className={`flex items-center gap-2 text-sm py-1 ${tab === 'live' ? 'font-semibold text-gray-900' : 'text-gray-600'}`}
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600 blink-dot" />
          Live
          <span className="text-xs text-gray-500 ml-1">
            ({liveMatches.length})
          </span>
        </button>

        <button
          onClick={() => setTab('upcoming')}
          className={`text-sm py-1 ${tab === 'upcoming' ? 'font-semibold text-gray-900' : 'text-gray-600'}`}
        >
          Upcoming
        </button>
      </div>

      {/* List */}
      <div className="space-y-2">
        {list.length === 0 ? (
          <div className="text-sm text-gray-600">
            No matches in this category
          </div>
        ) : (
          list.map((m) => (
            <article
              key={m.id}
              className="flex items-center justify-between bg-white border border-gray-100 rounded-sm px-3 py-2"
            >
              <div>
                <div className="text-sm font-medium text-gray-900">
                  {m.title}
                </div>
                <div className="text-xs text-gray-600">
                  {m.subtitle ?? ''} • {m.date}
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm font-semibold text-gray-800">
                  {m.result}
                </div>
                <div className="mt-1">
                  {m.status === 'live' ? (
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600 blink-dot" />
                      <span className="text-xs text-red-600 font-medium">
                        LIVE
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-500 capitalize">
                      {m.status}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
