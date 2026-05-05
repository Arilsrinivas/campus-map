import Fuse from 'fuse.js';
import { destinations, Destination } from '@/data/destinations';
import { mapLocations, MapLocation } from '@/data/mapLocations';

const fuse = new Fuse(destinations, {
  keys: [
    { name: 'id', weight: 0.3 },
    { name: 'name', weight: 0.3 },
    { name: 'keywords', weight: 0.2 },
    { name: 'dept', weight: 0.05 },
    { name: 'building', weight: 0.15 },
  ],
  threshold: 0.4,
  includeScore: true,
  minMatchCharLength: 1,
});

const locationFuse = new Fuse(mapLocations, {
  keys: [
    { name: 'id', weight: 0.3 },
    { name: 'name', weight: 0.7 },
  ],
  threshold: 0.4,
  includeScore: true,
  minMatchCharLength: 1,
});

export interface SearchResult {
  item: Destination;
  score: number;
}

export function searchDestinations(query: string): SearchResult[] {
  if (!query.trim()) return [];

  const results = fuse.search(query);
  return results
    .map((r) => ({
      item: r.item,
      score: r.score ?? 1,
    }))
    .slice(0, 8);
}

export function searchLocations(query: string): MapLocation[] {
  if (!query.trim()) return [];
  return locationFuse.search(query).map((r) => r.item).slice(0, 8);
}

export function getDestinationById(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id);
}

const RECENT_KEY = 'mce_nav_recent';
const MAX_RECENT = 5;

export function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(RECENT_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const recent = getRecentSearches().filter((r) => r !== id);
    recent.unshift(id);
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, MAX_RECENT)));
  } catch {
    /* empty */
  }
}
