'use client';
import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full border-b border-[rgba(255,255,255,0.03)] bg-[rgba(255,255,255,0.02)]">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[var(--accent)] flex items-center justify-center text-black font-bold">
            D
          </div>
          <span className="font-semibold text-sm">Dota Esports Hub</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/heroes" className="hover:text-[var(--accent)]">
            Heroes
          </Link>
          <Link href="/matches" className="hover:text-[var(--accent)]">
            Matches
          </Link>
          <Link href="/leaderboards" className="hover:text-[var(--accent)]">
            Leaderboards
          </Link>
        </div>
      </div>
    </nav>
  );
}
