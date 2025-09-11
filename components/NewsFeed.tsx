// components/NewsFeed.tsx
'use client';
import React from 'react';
import { Card, CardBody } from '@heroui/react';

const news = [
  {
    id: 'n1',
    text: 'Roster shuffle rumors: Dire Dynasty exploring a 1-for-1',
    time: '2h',
  },
  {
    id: 'n2',
    text: 'Patch 7.35 analysis: Snapfire buff sparks new offlane picks',
    time: '8h',
  },
  {
    id: 'n3',
    text: 'Upcoming: European Pro League week 2 starts tomorrow',
    time: '1d',
  },
];

export default function NewsFeed() {
  return (
    <Card className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)]">
      <CardBody className="p-3">
        <h4 className="text-sm font-semibold mb-2">News</h4>
        <ul className="space-y-2">
          {news.map((n) => (
            <li key={n.id} className="flex items-start justify-between">
              <div className="min-w-0">
                <div className="text-sm">{n.text}</div>
              </div>
              <div className="small-muted text-xs ml-3">{n.time}</div>
            </li>
          ))}
        </ul>
      </CardBody>
    </Card>
  );
}
