// app/print/page.tsx
import React from 'react';
import PrintArticle from '@/components/PrintArticle';

export const metadata = {
  title: 'Printable | Dota Esports Hub',
};

export default function PrintPage() {
  // Server-side: create deterministic date string to avoid hydration mismatch
  const generatedDate = new Date().toLocaleString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }); // e.g. "12 Sep 2025, 15:05"

  // Return only the component tree — no <html> or <body>
  return (
    <main id="print-root">
      <PrintArticle
        title="Dota Esports Hub — Printable Report"
        subtitle="Matches & stats summary"
        date={generatedDate}
      />
    </main>
  );
}
