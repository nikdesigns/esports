// components/StatsOverview.tsx
'use client';
import React from 'react';
import { matches, teams, topPlayers } from '@/data/dummy';
import { Card, CardBody } from '@heroui/react';

function kpiClass() {
  return 'bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-md p-3';
}

export default function StatsOverview() {
  const live = matches.filter((m) => m.status === 'live').length;
  const upcoming = matches.filter((m) => m.status === 'upcoming').length;
  const totalTeams = teams.length;
  const topCount = Math.min(8, topPlayers.length);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <Card className={kpiClass()}>
        <CardBody className="p-3">
          <div className="text-xs text-muted">Live</div>
          <div className="text-xl font-bold">{live}</div>
          <div className="text-xs small-muted mt-1">Ongoing matches</div>
        </CardBody>
      </Card>

      <Card className={kpiClass()}>
        <CardBody className="p-3">
          <div className="text-xs text-muted">Upcoming</div>
          <div className="text-xl font-bold">{upcoming}</div>
          <div className="text-xs small-muted mt-1">Soon to start</div>
        </CardBody>
      </Card>

      <Card className={kpiClass()}>
        <CardBody className="p-3">
          <div className="text-xs text-muted">Teams</div>
          <div className="text-xl font-bold">{totalTeams}</div>
          <div className="text-xs small-muted mt-1">Registered teams</div>
        </CardBody>
      </Card>

      <Card className={kpiClass()}>
        <CardBody className="p-3">
          <div className="text-xs text-muted">Top Players</div>
          <div className="text-xl font-bold">{topCount}</div>
          <div className="text-xs small-muted mt-1">Leaderboard size</div>
        </CardBody>
      </Card>
    </div>
  );
}
