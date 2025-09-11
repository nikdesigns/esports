// components/FeaturedMatches.tsx
'use client';
import React from 'react';
import { matches as defaultMatches } from '@/data/dummy';
import { Card, CardBody, Button } from '@heroui/react';

/**
 * Shows the most important 3 matches (live first), compact horizontal style
 */
export default function FeaturedMatches({
  matches = defaultMatches,
}: {
  matches?: any[];
}) {
  // pick live first then upcoming then finished; limit 3
  const sorted = [...matches]
    .sort((a, b) => {
      const order = { live: 0, upcoming: 1, finished: 2 };
      return (order[a.status] ?? 3) - (order[b.status] ?? 3);
    })
    .slice(0, 3);

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold">Featured Matches</h4>
      <div className="flex flex-col gap-2">
        {sorted.map((m) => (
          <Card
            key={m.id}
            className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)]"
          >
            <CardBody className="p-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-medium truncate">{m.title}</div>
                <div className="small-muted text-xs">
                  {m.date} • {m.duration || 'TBD'}m
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-sm font-semibold">{m.result}</div>
                {m.status === 'live' ? (
                  <div className="badge-live">LIVE</div>
                ) : null}
                <Button size="sm" variant="ghost" className="text-sm">
                  View
                </Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
