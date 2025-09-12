// app/tournaments/page.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import { tournaments } from '@/data/dummy';

export const metadata = { title: 'Tournaments | Dota Esports Hub' };

export default function TournamentsPage() {
  return (
    <main className="bg-gray-50 min-h-screen text-gray-900">
      <Navbar />
      <TopTicker />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <header className="mb-6">
          <h1 className="font-serif text-2xl">Tournaments</h1>
          <p className="text-sm text-gray-600 mt-1">
            Past & upcoming tournaments (demo).
          </p>
        </header>

        <section className="bg-white border border-gray-200 rounded-sm p-4">
          <ul className="space-y-3">
            {tournaments.map((tr) => (
              <li key={tr.id} className="py-3 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{tr.name}</div>
                    <div className="text-xs text-gray-600">
                      {tr.date} • {tr.teams} teams
                    </div>
                  </div>
                  <div className="text-sm text-gray-700">{tr.prize}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
