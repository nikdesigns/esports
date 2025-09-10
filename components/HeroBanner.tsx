'use client';
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden header-hero rounded-b-3xl">
      <div className="max-w-6xl mx-auto px-6 py-12 flex items-center gap-8">
        <div className="flex-1">
          <motion.h1
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight"
          >
            Dota Esports Hub
          </motion.h1>

          <p className="mt-3 text-muted max-w-xl">
            Compact, data-forward esports UI — designed for pro match insights
            and beautiful stat displays.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <a className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[var(--accent)] text-black font-semibold shadow-neo">
              Explore heroes
            </a>
            <a className="px-3 py-2 rounded-full border border-[rgba(255,255,255,0.04)] text-sm">
              Leaderboards
            </a>
          </div>

          <div className="mt-6 flex gap-3 items-center">
            <div className="text-xs text-muted">Pro tip:</div>
            <div className="text-sm">
              Use <span className="font-medium">Shift</span> to compare matches
              instantly.
            </div>
          </div>
        </div>

        <div className="w-44 h-44 relative hidden md:block">
          <div className="absolute -right-8 -top-8 w-56 h-56 rounded-full bg-gradient-to-br from-[rgba(124,58,237,0.18)] to-[rgba(0,211,255,0.06)] blur-3xl" />
          <Image
            src="/images/invoker.jpg"
            alt="Invokersplash"
            fill
            className="object-cover rounded-2xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
