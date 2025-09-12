// components/Navbar.tsx
'use client';

import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <header className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-baseline gap-3">
            <span className="font-serif text-lg text-gray-900 leading-tight">
              Dota Esports Hub
            </span>
            <span className="text-xs text-gray-500">
              live · stats · reference
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-3 text-sm">
          <Link href="/matches" className="text-gray-700 hover:underline">
            Matches
          </Link>
          <Link href="/heroes" className="text-gray-700 hover:underline">
            Heroes
          </Link>
          <Link href="/teams" className="text-gray-700 hover:underline">
            Teams
          </Link>
          <Link href="/tournaments" className="text-gray-700 hover:underline">
            Tournaments
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <label htmlFor="site-search" className="sr-only">
              Search
            </label>
            <input
              id="site-search"
              placeholder="Search players, teams..."
              className="text-sm px-3 py-1 border border-gray-200 rounded-sm bg-white focus:outline-none focus:ring-1 focus:ring-gray-200"
            />
          </div>

          <div className="text-sm">
            <Link href="/about" className="text-gray-600 hover:underline">
              About
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
