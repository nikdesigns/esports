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
    <Card className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] shadow-none">
      <CardBody className="p-2">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-medium truncate">{m.title}</div>
            <div className="muted-compact">
              {m.date} • {m.duration}m
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm font-semibold">{score}</div>
            <div className="muted-compact mt-1">{winner || 'TBD'}</div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
