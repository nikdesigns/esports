// components/MatchCard.tsx
'use client';

import React from 'react';
import { Card, CardBody } from '@heroui/react';

export default function MatchCard({ m }: { m: any }) {
  const scoreMatch = String(m.result).match(/(\d+)\s*-\s*(\d+)/);
  const score = scoreMatch
    ? `${scoreMatch[1]} - ${scoreMatch[2]}`
    : m.result || '—';
  const winner = m.winner ?? '';

  return (
    <Card className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)]">
      <CardBody className="p-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="font-semibold truncate">{m.title}</div>
            <div className="text-xs text-muted truncate">
              {m.date} • {m.duration} mins
            </div>
            <div className="text-xs text-muted mt-2">{m.result}</div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-br from-[rgba(124,58,237,0.12)] to-[rgba(0,211,255,0.06)] border border-[rgba(255,255,255,0.04)]">
              {score}
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="text-sm font-medium">{winner || 'TBD'}</span>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-md ${winner ? 'bg-green-500/20 text-green-300 border border-green-500/10' : 'bg-[rgba(255,255,255,0.03)] text-muted'}`}
              >
                {winner ? 'Winner' : '—'}
              </span>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
