// components/HeroModal.tsx
'use client';

import React from 'react';
import { Card, CardBody } from '@heroui/react';

export default function HeroModal({
  hero,
  open,
  onClose,
}: {
  hero: any | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!open || !hero) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <Card className="relative z-10 w-full max-w-md p-0">
        <CardBody className="p-4">
          <div className="flex items-start gap-4">
            <img
              src={hero.img}
              alt={hero.name}
              className="w-20 h-20 rounded-md object-cover"
            />
            <div>
              <div className="text-lg font-bold">{hero.name}</div>
              <div className="text-xs text-muted">{hero.role}</div>
              <div className="mt-3 text-sm">
                Winrate: <span className="font-semibold">{hero.win}%</span>
              </div>
              <div className="text-sm text-muted">Pickrate: {hero.pick}%</div>
            </div>
          </div>

          <div className="mt-4 text-sm text-muted">
            This panel is ready for abilities, pro builds and counters.
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={onClose}
              className="px-3 py-2 rounded-md border border-[rgba(255,255,255,0.04)]"
            >
              Close
            </button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
