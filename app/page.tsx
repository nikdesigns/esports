// app/matches/page.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import { matches } from '@/data/dummy';

export const metadata = { title: 'Matches | Dota Esports Hub' };

export default function MatchesPage() {
  const recent = matches.filter((m) => m.status === 'finished');
  const live = matches.filter((m) => m.status === 'live');
  const upcoming = matches.filter((m) => m.status === 'upcoming');

  return (
    <main className="bg-gray-50 text-gray-900 min-h-screen">
      <Navbar />
      <TopTicker />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <header className="mb-6">
          <h1 className="font-serif text-2xl text-gray-900">Matches</h1>
          <p className="text-sm text-gray-600 mt-1">
            All matches, live and upcoming — compact view.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <h3 className="font-serif text-sm mb-3">Live</h3>
            {live.length ? (
              <ul className="space-y-2">
                {live.map((m) => (
                  <li key={m.id} className="flex items-start justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{m.title}</div>
                      <div className="text-xs text-gray-600">
                        {m.subtitle ?? ''} • {m.date}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-800">
                        {m.result}
                      </div>
                      <div className="text-xs text-red-600 mt-1">LIVE</div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-sm text-gray-600">No live matches</div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <h3 className="font-serif text-sm mb-3">Recent</h3>
            {recent.slice(0, 8).map((m) => (
              <div key={m.id} className="py-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{m.title}</div>
                    <div className="text-xs text-gray-600">{m.date}</div>
                  </div>
                  <div className="text-right text-sm font-semibold">
                    {m.result}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <h3 className="font-serif text-sm mb-3">Upcoming</h3>
            {upcoming.length ? (
              <ul className="space-y-2">
                {upcoming.map((m) => (
                  <li key={m.id}>
                    <div className="font-medium text-gray-900">{m.title}</div>
                    <div className="text-xs text-gray-600">
                      {m.date} • {m.duration ? `${m.duration}m` : 'TBD'}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-sm text-gray-600">No upcoming matches</div>
            )}
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-sm p-4">
          <h2 className="font-serif text-lg mb-3">All matches</h2>
          <div className="space-y-3">
            {matches.map((m) => (
              <article key={m.id} className="border-t border-gray-100 py-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {m.title}
                    </h3>
                    <p className="text-xs text-gray-600">
                      {m.subtitle ?? ''} • {m.date}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-800">
                      {m.result || '—'}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 capitalize">
                      {m.status}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
