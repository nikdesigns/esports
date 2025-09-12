// components/TopTicker.tsx
'use client';

import React from 'react';

const items = [
  'Patch 7.35: Minor hero balance changes — summary.',
  'European Pro League — Week 2 starts Sep 14, 2025.',
  'Roshan Slayers beat Ancient Guardians — detailed stats coming.',
];

export default function TopTicker() {
  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-2 text-sm text-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <strong className="text-xs font-serif text-gray-900">Latest</strong>
          <div className="hidden sm:block">
            <span className="text-sm text-gray-700">{items[0]}</span>
          </div>
        </div>

        <div className="text-xs text-gray-500">Updated Sep 2025</div>
      </div>
    </div>
  );
}
