// components/HeroCard.tsx
'use client';

import React from 'react';
import { Card, CardBody, Button, Chip } from '@heroui/react';

export default function HeroCard({ hero }: { hero: any }) {
  return (
    <Card
      isHoverable
      className="flex flex-row items-center p-3 gap-4 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-2xl shadow-lg"
    >
      {/* Left image */}
      <div className="w-36 h-36 flex-shrink-0 overflow-hidden rounded-xl bg-black/40">
        <img
          src={hero.img}
          alt={hero.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right content */}
      <CardBody className="flex flex-col items-start gap-2 p-0">
        {/* Title + subtitle */}
        <div>
          <h3 className="text-lg font-semibold">{hero.name}</h3>
          <p className="text-sm text-muted">{hero.role}</p>
        </div>

        {/* Pricing style (Winrate as price) */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold">{hero.win}% WR</span>
          <span className="line-through text-muted">
            {(hero.win - 5).toFixed(1)}%
          </span>
          <span className="text-green-400 text-sm font-semibold">+5% buff</span>
        </div>

        {/* Pickrate as selectable “sizes” */}
        <div className="flex items-center gap-2 mt-1">
          {['Low', 'Mid', 'High'].map((tier) => (
            <Chip
              key={tier}
              size="sm"
              className="cursor-pointer"
              variant={tier === 'High' ? 'solid' : 'bordered'}
              color={tier === 'High' ? 'primary' : 'default'}
            >
              {tier}
            </Chip>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-2">
          <Button
            size="sm"
            color="primary"
            variant="solid"
            className="font-medium"
          >
            Select
          </Button>
          <Button size="sm" variant="bordered" className="font-medium">
            Compare
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
