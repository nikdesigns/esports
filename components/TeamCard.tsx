// components/TeamCard.tsx
'use client';

import React from 'react';
import type { Team } from '@/data/dummy';

export default function TeamCard({ team }: { team: Team }) {
  return (
    <div className="bg-white border border-gray-200 rounded-sm p-3 flex items-center gap-3">
      <img
        src={team.logo}
        alt={team.name}
        className="w-12 h-12 object-cover rounded"
      />
      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900 truncate">{team.name}</div>
        <div className="text-xs text-gray-600">
          {team.region} • {team.record}
        </div>
      </div>
      <div className="text-sm font-semibold text-gray-800">{team.rating}</div>
    </div>
  );
}
