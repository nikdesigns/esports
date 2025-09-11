'use client';
import React from 'react';

export default function TopTicker({
  days = ['Live', 'Mon Sep 8', 'Tue Sep 9', 'Today'],
}: {
  days?: string[];
}) {
  return (
    <div className="ticker text-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center gap-3 overflow-x-auto">
        {days.map((d, i) => (
          <div key={i} className="item">
            {d}
          </div>
        ))}
        <div className="ml-auto small-muted">European Pro League · Ongoing</div>
      </div>
    </div>
  );
}
