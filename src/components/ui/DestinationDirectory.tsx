'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, MapPin } from 'lucide-react';
import { destinations, Destination } from '@/data/destinations';

interface DestinationDirectoryProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (destination: Destination) => void;
}

type GroupKey = string;

function groupByDept(): Record<GroupKey, Destination[]> {
  const groups: Record<GroupKey, Destination[]> = {};
  for (const dest of destinations) {
    const key = dest.dept ?? 'Facilities';
    if (!groups[key]) groups[key] = [];
    groups[key].push(dest);
  }
  return groups;
}

const deptLabels: Record<string, string> = {
  CSE: 'Computer Science',
  ECE: 'Electronics & Communication',
  ME: 'Mechanical Engineering',
  CE: 'Civil Engineering',
  MCA: 'MCA',
  'S&H': 'Science & Humanities',
  Facilities: 'Campus Facilities',
};

const deptColors: Record<string, string> = {
  CSE: '#2563EB', ECE: '#7C3AED', ME: '#DC2626', CE: '#EA580C',
  MCA: '#2563EB', 'S&H': '#059669', Facilities: '#0891B2',
};

export default function DestinationDirectory({ isOpen, onClose, onSelect }: DestinationDirectoryProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const groups = groupByDept();

  const toggleGroup = (key: string) => {
    const next = new Set(expanded);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setExpanded(next);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, zIndex: 80,
            background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)',
          }}
        />
      )}

      {/* Panel */}
      <div
        id="destination-directory"
        style={{
          position: 'fixed',
          top: 0,
          right: isOpen ? 0 : '-100%',
          bottom: 0,
          width: '100%',
          maxWidth: 380,
          zIndex: 85,
          background: 'var(--surface)',
          boxShadow: isOpen ? '-4px 0 30px rgba(0,0,0,0.15)' : 'none',
          transition: 'right 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        <div style={{ padding: '80px 20px 20px' }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
            Destination Directory
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>
            Browse all campus locations
          </p>

          {Object.entries(groups).map(([key, dests]) => (
            <div key={key} style={{ marginBottom: 8 }}>
              <button
                onClick={() => toggleGroup(key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  width: '100%', padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  background: expanded.has(key) ? `${deptColors[key] ?? '#6B7280'}12` : 'transparent',
                  cursor: 'pointer', fontFamily: 'inherit',
                  transition: 'background 0.15s ease',
                }}
              >
                <div style={{
                  width: 8, height: 8, borderRadius: 'var(--radius-full)',
                  background: deptColors[key] ?? '#6B7280',
                }} />
                <span style={{ flex: 1, textAlign: 'left', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                  {deptLabels[key] ?? key}
                </span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', marginRight: 4 }}>
                  {dests.length}
                </span>
                {expanded.has(key) ? <ChevronDown size={16} style={{ color: 'var(--text-muted)' }} /> : <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />}
              </button>

              {expanded.has(key) && (
                <div style={{ paddingLeft: 18, marginTop: 4 }}>
                  {dests.map((dest) => (
                    <button
                      key={dest.id}
                      onClick={() => { onSelect(dest); onClose(); }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        width: '100%', padding: '10px 12px',
                        border: 'none', background: 'transparent',
                        cursor: 'pointer', fontFamily: 'inherit',
                        borderRadius: 'var(--radius-sm)',
                        transition: 'background 0.15s ease',
                        textAlign: 'left',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--surface-hover)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <MapPin size={14} style={{ color: deptColors[key] ?? '#6B7280', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
                          {dest.name}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                          {dest.building} • {dest.floor === 0 ? 'GF' : `F${dest.floor}`} • {dest.room}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
