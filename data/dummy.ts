// data/dummy.ts
export type Hero = {
  id: number;
  name: string;
  role: string;
  img: string;
  win: number;
  pick: number;
};

export type Match = {
  id: string;
  title: string;
  date: string;
  result: string;
  duration?: number;
  winner?: string;
  status: 'live' | 'upcoming' | 'finished';
  subtitle?: string;
};

export type Player = {
  id: number;
  name: string;
  mmr: number;
  avatar: string;
  team?: string;
  country?: string;
  recent?: string;
};

export type Team = {
  id: string;
  name: string;
  logo: string;
  region?: string;
  record?: string;
  rating?: number;
  points?: number;
};

export type Tournament = {
  id: string;
  name: string;
  date?: string;
  prize?: string;
  teams?: number;
};

export const heroes: Hero[] = [
  {
    id: 1,
    name: 'Invoker',
    role: 'Mid / Carry',
    img: '/images/invoker.png',
    win: 54.1,
    pick: 7.3,
  },
  {
    id: 2,
    name: 'Pudge',
    role: 'Roamer',
    img: '/images/pudge.png',
    win: 48.2,
    pick: 5.0,
  },
  {
    id: 3,
    name: 'Phantom Assassin',
    role: 'Carry',
    img: '/images/pa.png',
    win: 52.4,
    pick: 6.1,
  },
  {
    id: 4,
    name: 'Crystal Maiden',
    role: 'Support',
    img: '/images/cm.png',
    win: 46.8,
    pick: 4.2,
  },
  {
    id: 5,
    name: 'Juggernaut',
    role: 'Carry',
    img: '/images/juggernaut.png',
    win: 51.2,
    pick: 4.9,
  },
  {
    id: 6,
    name: 'Lion',
    role: 'Support',
    img: '/images/lion.png',
    win: 47.6,
    pick: 3.8,
  },
  {
    id: 7,
    name: 'Mars',
    role: 'Offlane',
    img: '/images/mars.png',
    win: 50.3,
    pick: 2.9,
  },
  {
    id: 8,
    name: 'Snapfire',
    role: 'Support',
    img: '/images/snapfire.png',
    win: 49.1,
    pick: 3.4,
  },
];

export const matches: Match[] = [
  {
    id: 'm1',
    title: 'Eternal Fire vs Night Owls',
    date: '2025-08-31',
    result: '2 - 1',
    duration: 48,
    winner: 'Eternal Fire',
    status: 'finished',
    subtitle: 'Group Stage',
  },
  {
    id: 'm2',
    title: 'Radiant Rampage vs Dire Dynasty',
    date: '2025-09-02',
    result: '0 - 2',
    duration: 36,
    winner: 'Dire Dynasty',
    status: 'finished',
    subtitle: 'Quarterfinals',
  },
  {
    id: 'm3',
    title: 'Ancient Guardians vs Roshan Slayers',
    date: '2025-09-04',
    result: '1 - 2',
    duration: 52,
    winner: 'Roshan Slayers',
    status: 'live',
    subtitle: 'Playoffs, Day 1',
  },
  {
    id: 'm4',
    title: 'Shadow Hunters vs Divine Five',
    date: '2025-09-06',
    result: '0 - 0',
    duration: 0,
    winner: '',
    status: 'upcoming',
    subtitle: 'Upcoming',
  },
  {
    id: 'm5',
    title: 'Blink Dagger Clan vs BKB Bros',
    date: '2025-09-08',
    result: '2 - 1',
    duration: 44,
    winner: 'Blink Dagger Clan',
    status: 'finished',
    subtitle: 'Group Stage',
  },
  {
    id: 'm6',
    title: 'Ancients United vs Dire Avengers',
    date: '2025-09-10',
    result: '2 - 1',
    duration: 50,
    winner: 'Ancients United',
    status: 'finished',
    subtitle: 'Semifinals',
  },
];

export const topPlayers: Player[] = [
  {
    id: 101,
    name: 'PlayerOne',
    mmr: 8123,
    avatar: '/images/players/p1.png',
    team: 'Radiant',
    country: 'EU',
    recent: 'W W L W',
  },
  {
    id: 102,
    name: 'ShadowBlade',
    mmr: 7910,
    avatar: '/images/players/p2.png',
    team: 'Dire',
    country: 'NA',
    recent: 'W L W W',
  },
  {
    id: 103,
    name: 'ArcWarden',
    mmr: 7650,
    avatar: '/images/players/p3.png',
    team: 'Ancients United',
    country: 'SEA',
    recent: 'L W L L',
  },
  {
    id: 104,
    name: 'MoonMeander',
    mmr: 7332,
    avatar: '/images/players/p4.png',
    team: 'Eternal Fire',
    country: 'CIS',
    recent: 'W W W L',
  },
];

export const teams: Team[] = [
  {
    id: 't1',
    name: 'Team Radiant',
    logo: '/images/teams/radiant.png',
    region: 'EU',
    record: '12-3',
    rating: 98,
    points: 2480,
  },
  {
    id: 't2',
    name: 'Dire Dynasty',
    logo: '/images/teams/dire.png',
    region: 'NA',
    record: '10-4',
    rating: 94,
    points: 2370,
  },
  {
    id: 't3',
    name: 'Eternal Fire',
    logo: '/images/teams/eternal.png',
    region: 'EU',
    record: '11-5',
    rating: 92,
    points: 2305,
  },
  {
    id: 't4',
    name: 'Roshan Slayers',
    logo: '/images/teams/roshan.png',
    region: 'SEA',
    record: '9-6',
    rating: 90,
    points: 2210,
  },
  {
    id: 't5',
    name: 'Blink Dagger Clan',
    logo: '/images/teams/blink.png',
    region: 'SA',
    record: '8-7',
    rating: 88,
    points: 2145,
  },
  {
    id: 't6',
    name: 'Ancients United',
    logo: '/images/teams/ancients.png',
    region: 'CIS',
    record: '7-8',
    rating: 86,
    points: 2050,
  },
];

export const tournaments: Tournament[] = [
  {
    id: 'tr1',
    name: 'European Pro League',
    date: 'Sep 2025',
    prize: '$150,000',
    teams: 16,
  },
  {
    id: 'tr2',
    name: 'SEA Championship',
    date: 'Oct 2025',
    prize: '$75,000',
    teams: 12,
  },
  {
    id: 'tr3',
    name: 'North America Cup',
    date: 'Nov 2025',
    prize: '$50,000',
    teams: 8,
  },
  {
    id: 'tr4',
    name: 'CIS Invitational',
    date: 'Dec 2025',
    prize: '$40,000',
    teams: 10,
  },
];
