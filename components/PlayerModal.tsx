// components/PlayerModal.tsx
'use client';

import React, { useMemo } from 'react';
import { topPlayers } from '@/data/dummy';

export default function PlayerModal({
  open,
  playerId,
  onClose,
}: {
  open: boolean;
  playerId: number | null;
  onClose: () => void;
}) {
  const player = useMemo(
    () => topPlayers.find((p) => p.id === playerId) ?? null,
    [playerId]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div
        className="relative bg-[#0b0b0f] border border-[rgba(255,255,255,0.04)] rounded-lg max-w-md w-full p-4 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        {player ? (
          <div className="flex gap-3">
            <img
              src={player.avatar}
              alt={player.name}
              className="w-16 h-16 rounded object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{player.name}</h3>
                <button onClick={onClose} className="text-sm text-muted">
                  Close
                </button>
              </div>

              <div className="text-xs text-muted mt-1">
                {player.team ?? '—'}
              </div>
              <div className="mt-3 text-sm">
                <strong>MMR:</strong> {player.mmr}
              </div>

              <div className="mt-3 text-sm text-muted">
                Recent: {player.recent ?? '—'}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-sm text-muted">Player not found</div>
        )}
      </div>
    </div>
  );
}
