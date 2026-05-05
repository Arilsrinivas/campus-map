'use client';

import React from 'react';
import { BookOpen, UtensilsCrossed, User, Home, GraduationCap, Trophy, Presentation, Waves } from 'lucide-react';
import { getDestinationById } from '@/lib/search';
import { Destination } from '@/data/destinations';

interface QuickAccessTilesProps {
  onSelect: (destination: Destination) => void;
}

const quickItems = [
  { id: 'LIBRARY', label: 'Library', icon: BookOpen, color: '#0891B2' },
  { id: 'CANTEEN', label: 'Canteen', icon: UtensilsCrossed, color: '#D97706' },
  { id: 'PRINCIPAL', label: "Principal's Office", icon: User, color: '#1A3C6E' },
  { id: 'BOYS_HOSTEL', label: 'Stone Block', icon: Home, color: '#4F46E5' },
  { id: 'GIRLS_HOSTEL', label: 'Hemavathi Block', icon: Home, color: '#DB2777' },
  { id: 'SEMINAR', label: 'Auditorium', icon: Presentation, color: '#9333EA' },
  { id: 'SPORTS', label: 'Sports Complex', icon: Trophy, color: '#16A34A' },
  { id: 'SWIMMING', label: 'Swimming Pool', icon: Waves, color: '#0EA5E9' },
];

export default function QuickAccessTiles({ onSelect }: QuickAccessTilesProps) {
  return (
    <div
      id="quick-access-tiles"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 12,
        padding: '0 4px',
      }}
    >
      {quickItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            className="tile-hover"
            onClick={() => {
              const dest = getDestinationById(item.id);
              if (dest) onSelect(dest);
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              padding: '16px 8px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 'var(--radius-md)',
                background: `${item.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: item.color,
              }}
            >
              <Icon size={22} />
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text-primary)',
                textAlign: 'center',
                lineHeight: 1.2,
              }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
