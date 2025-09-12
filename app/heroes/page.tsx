// app/heroes/page.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import TopTicker from '@/components/TopTicker';
import { heroes } from '@/data/dummy';
import HeroCard from '@/components/HeroCard';

export const metadata = { title: 'Heroes | Dota Esports Hub' };

export default function HeroesPage() {
  return (
    <main className="bg-gray-50 text-gray-900 min-h-screen">
      <Navbar />
      <TopTicker />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-6">
          <h1 className="font-serif text-2xl">Heroes</h1>
          <p className="text-sm text-gray-600 mt-1">
            Browse hero pick/win snapshots (dummy data).
          </p>
        </header>

        <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {heroes.map((h) => (
            <HeroCard key={h.id} hero={h} />
          ))}
        </section>
      </div>
    </main>
  );
}
