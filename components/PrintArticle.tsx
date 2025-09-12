// components/PrintArticle.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import { matches, topPlayers, heroes } from '@/data/dummy';

export default function PrintArticle({
  title = 'Dota Esports — Printable Summary',
  subtitle = 'Compact printable report',
  date = 'Sep 2025',
}: {
  title?: string;
  subtitle?: string;
  date?: string; // <-- expect a server-provided string for determinism
}) {
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Scroll to top in the client when rendered
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, []);

  const onPrint = () => {
    window.print();
  };

  return (
    <div
      className="print-article max-w-5xl mx-auto px-6 py-8 bg-white text-black"
      ref={contentRef}
    >
      <div className="print-controls mb-6">
        <button
          onClick={onPrint}
          className="inline-block px-3 py-2 border border-gray-700 rounded-sm text-sm bg-gray-100 print:hidden"
          aria-label="Print article"
        >
          Print / Save as PDF
        </button>
      </div>

      <article className="prose prose-sm lg:prose-base">
        <header className="mb-6">
          <h1 className="text-2xl font-serif">{title}</h1>
          <p className="text-sm text-gray-700">
            {subtitle} — {date}
          </p>
          <hr className="my-4" />
        </header>

        <section>
          <h2 className="font-serif">Summary</h2>
          <p>
            This printable view contains a compact summary of the matches, top
            players and hero stats. It's formatted for printing: minimal color,
            consistent typography, and page-break-friendly rules.
          </p>
        </section>

        <section>
          <h2 className="font-serif mt-6">Recent Matches</h2>
          <table className="print-table w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-1 pr-3">Match</th>
                <th className="text-left py-1 pr-3">Date</th>
                <th className="text-left py-1 pr-3">Result</th>
                <th className="text-left py-1 pr-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((m) => (
                <tr key={m.id}>
                  <td className="py-2 pr-3">{m.title}</td>
                  <td className="py-2 pr-3">{m.date}</td>
                  <td className="py-2 pr-3">{m.result || '—'}</td>
                  <td className="py-2 pr-3">{m.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="font-serif mt-6">Top Players</h2>
          <ol className="list-decimal pl-5">
            {topPlayers.map((p) => (
              <li key={p.id} className="mb-2">
                <strong>{p.name}</strong> — {p.team ?? '—'} — {p.mmr} MMR
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="font-serif mt-6">Hero Snapshot</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {heroes.map((h) => (
              <div key={h.id} className="py-2 border-b border-gray-200">
                <div className="text-sm font-medium">{h.name}</div>
                <div className="text-xs text-gray-700">
                  {h.role} — win {h.win}% — pick {h.pick}%
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-8 text-xs text-gray-700">
          Report generated: {date}
        </footer>
      </article>
    </div>
  );
}
