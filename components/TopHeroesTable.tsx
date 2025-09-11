'use client';
import React from 'react';
import { heroes } from '@/data/dummy';

export default function TopHeroesTable() {
  return (
    <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-3">
      <h4 className="text-sm font-semibold mb-2">Top Heroes</h4>
      <ul className="space-y-2">
        {heroes.slice(0, 8).map((h, idx) => (
          <li key={h.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={h.img} alt={h.name} className="w-8 h-8 rounded-md" />
              <div>
                <div className="text-sm font-medium">
                  {idx + 1}. {h.name}
                </div>
                <div className="small-muted">{h.role}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold">{h.win}%</div>
              <div className="small-muted text-xs">{h.pick}% pick</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
