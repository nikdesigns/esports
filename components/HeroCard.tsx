// components/HeroCard.tsx
'use client';

import React from 'react';
import type { Hero } from '@/data/dummy';

export default function HeroCard({ hero }: { hero: Hero }) {
  return (
    <div className="bg-white border border-gray-200 rounded-sm p-3 flex flex-col items-center text-center">
      <img
        src={hero.img}
        alt={hero.name}
        className="w-20 h-20 object-cover rounded-md mb-2"
      />
      <div className="text-sm font-semibold text-gray-900">{hero.name}</div>
      <div className="text-xs text-gray-600 mt-1">{hero.role}</div>
      <div className="w-full mt-3">
        <div className="text-xs text-gray-600">Pick</div>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mt-1">
          <div
            style={{ width: `${Math.min(100, hero.pick * 10)}%` }}
            className="h-2 bg-gray-700"
          />
        </div>
        <div className="text-xs text-gray-700 mt-1">{hero.win}% win</div>
      </div>
    </div>
  );
}
