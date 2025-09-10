// components/Navbar.tsx
'use client';

import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full border-b border-[rgba(255,255,255,0.03)] bg-[rgba(255,255,255,0.02)] backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent to-neon flex items-center justify-center text-black font-bold shadow-neo">
            D
          </div>
          <div>
            <div className="text-lg font-semibold">Dota Esports Hub</div>
            <div className="text-xs text-muted">Dota 2 • Esports • Stats</div>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/heroes"
            className="text-sm px-3 py-2 rounded-md hover:bg-[rgba(255,255,255,0.02)]"
          >
            Heroes
          </Link>
          <Link
            href="/leaderboards"
            className="text-sm px-3 py-2 rounded-md hover:bg-[rgba(255,255,255,0.02)]"
          >
            Leaderboards
          </Link>
          <button className="text-sm bg-[rgba(255,255,255,0.03)] px-3 py-2 rounded-md">
            Sign in
          </button>
        </div>
      </div>
    </nav>
  );
}
