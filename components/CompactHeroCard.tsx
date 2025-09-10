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
    <Card className="p-0 bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)]">
      <CardBody className="flex items-center gap-3 p-3">
        <img
          src={hero.img}
          alt={hero.name}
          className="w-12 h-12 rounded-md object-cover"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <div className="truncate">
              <div className="text-sm font-semibold leading-snug">
                {hero.name}
              </div>
              <div className="text-xs text-muted truncate">{hero.role}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">{hero.win}%</div>
              <div className="text-xs text-muted">{hero.pick}% pick</div>
            </div>
          </div>
        </div>

        <div className="flex-none">
          <Button size="sm" variant="outline" onClick={() => onOpen?.(hero)}>
            Details
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
