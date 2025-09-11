// components/HeroCard.tsx
'use client';

import React from 'react';
import { Card, CardBody, CardFooter, Button } from '@heroui/react';

export default function HeroCard({ hero }: { hero: any }) {
  return (
    <Card className="flex items-center gap-3 bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.03)] shadow-none rounded-[10px]">
      {/* Image */}
      <div className="w-28 h-28 flex-shrink-0 rounded-[8px] overflow-hidden bg-black/30">
        <img
          src={hero.img}
          alt={hero.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <CardBody className="p-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h4 className="h-compact text-white truncate">{hero.name}</h4>
            <div className="muted-compact mt-1">{hero.role}</div>
          </div>

          <div className="text-right">
            <div className="text-sm font-semibold">{hero.win}%</div>
            <div className="muted-compact mt-1">{hero.pick}% pick</div>
          </div>
        </div>
      </CardBody>

      <CardFooter className="p-0">
        <div className="flex items-center gap-2 ml-2">
          <Button
            size="sm"
            variant="solid"
            className="px-3 py-1 text-sm bg-[var(--accent)] text-black"
          >
            View
          </Button>
          <Button size="sm" variant="outline" className="px-3 py-1 text-sm">
            Compare
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
