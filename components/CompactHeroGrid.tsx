'use client';
import React from 'react';
import { heroes } from '@/data/dummy';

export default function CompactHeroGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {heroes.map((h) => (
        <div
          key={h.id}
          className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-md p-2 flex flex-col items-center"
        >
          <img src={h.img} alt={h.name} className="w-16 h-16 rounded mb-2" />
          <div className="text-sm font-semibold">{h.name}</div>
          <div className="small-muted">{h.win}% WR</div>
        </div>
      ))}
    </div>
  );
}
