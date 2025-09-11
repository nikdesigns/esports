// components/CompactHeroCard.tsx
'use client';

import React from 'react';
import { Card, CardBody, Button } from '@heroui/react';

export default function CompactHeroCard({
  hero,
  onOpen,
}: {
  hero: any;
  onOpen?: (h: any) => void;
}) {
  return (
    <Card className="card-compact bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] shadow-none">
      <CardBody className="flex items-center gap-3 p-2">
        <img
          src={hero.img}
          alt={hero.name}
          className="w-12 h-12 rounded-sm object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate">
              <div className="text-sm font-semibold leading-tight">
                {hero.name}
              </div>
              <div className="muted-compact truncate">{hero.role}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold">{hero.win}%</div>
            </div>
          </div>
          <div className="mt-1 flex gap-2">
            <Button
              size="xs"
              variant="outline"
              className="px-2 py-1 text-xs"
              onClick={() => onOpen?.(hero)}
            >
              Details
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
