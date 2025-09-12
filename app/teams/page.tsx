// app/teams/page.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import { teams } from '@/data/dummy';
import TeamCard from '@/components/TeamCard';

export const metadata = { title: 'Teams | Dota Esports Hub' };

export default function TeamsPage() {
  return (
    <main className="bg-gray-50 min-h-screen text-gray-900">
      <Navbar />
      <TopTicker />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-6">
          <h1 className="font-serif text-2xl">Teams</h1>
          <p className="text-sm text-gray-600 mt-1">
            Directory of teams (dummy logos).
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {teams.map((t) => (
            <TeamCard key={t.id} team={t} />
          ))}
        </section>
      </div>
    </main>
  );
}
