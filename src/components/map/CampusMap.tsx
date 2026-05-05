'use client';

import React, { useState, useRef, useEffect } from 'react';
import { mapLocations } from '@/data/mapLocations';
import { GraphNode } from '@/data/campusGraph';

interface CampusMapProps {
  highlightedLocationId: string | null;
  onMarkerClick: (locationId: string) => void;
  pathNodes?: GraphNode[] | null;
}

export default function CampusMap({ highlightedLocationId, onMarkerClick, pathNodes }: CampusMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (highlightedLocationId && mapRef.current) {
      const marker = mapRef.current.querySelector(
        `[data-location-id="${highlightedLocationId}"]`
      );
      if (marker) {
        marker.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    }
  }, [highlightedLocationId]);

  return (
    <div
      id="campus-map"
      ref={mapRef}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 'var(--radius-lg)',
        overflow: 'auto',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: 400,
        }}
      >
        <img
          src="/campus-map.png"
          alt="MCE Campus Map"
          draggable={false}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            userSelect: 'none',
          }}
        />

        {/* Path rendering has been removed */}

        {mapLocations.map((loc) => {
          const isHighlighted = highlightedLocationId === loc.id;
          const isHovered = hoveredId === loc.id;

          return (
            <div
              key={loc.id}
              data-location-id={loc.id}
              onClick={() => onMarkerClick(loc.id)}
              onMouseEnter={() => setHoveredId(loc.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                position: 'absolute',
                left: `${loc.x}%`,
                top: `${loc.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: isHighlighted ? 30 : isHovered ? 20 : 10,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                pointerEvents: 'auto',
              }}
            >
              {isHighlighted && (
                <div
                  style={{
                    position: 'absolute',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'rgba(249, 115, 22, 0.2)',
                    animation: 'pulse-glow 2s ease-in-out infinite',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              )}

              <div
                style={{
                  width: isHighlighted ? 20 : isHovered ? 16 : 12,
                  height: isHighlighted ? 20 : isHovered ? 16 : 12,
                  borderRadius: '50%',
                  background: isHighlighted
                    ? '#F97316'
                    : isHovered
                      ? 'var(--primary-light)'
                      : 'var(--primary)',
                  border: `2px solid ${isHighlighted ? '#fff' : 'rgba(255,255,255,0.8)'}`,
                  boxShadow: isHighlighted
                    ? '0 0 12px rgba(249, 115, 22, 0.6), 0 2px 8px rgba(0,0,0,0.3)'
                    : isHovered
                      ? '0 0 8px rgba(26, 60, 110, 0.4), 0 2px 6px rgba(0,0,0,0.2)'
                      : '0 1px 4px rgba(0,0,0,0.3)',
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {isHighlighted && (
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: '#fff',
                    }}
                  />
                )}
              </div>

              <div
                style={{
                  fontSize: 7,
                  fontWeight: 700,
                  color: isHighlighted ? '#F97316' : 'var(--primary)',
                  background: isHighlighted
                    ? 'rgba(255,255,255,0.95)'
                    : 'rgba(255,255,255,0.85)',
                  padding: '1px 4px',
                  borderRadius: 3,
                  marginTop: 2,
                  whiteSpace: 'nowrap',
                  lineHeight: 1.2,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                  border: isHighlighted ? '1px solid #F97316' : '1px solid rgba(0,0,0,0.08)',
                  transition: 'all 0.25s ease',
                  maxWidth: isHovered || isHighlighted ? 'none' : 60,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {loc.id}
              </div>

              {(isHovered || isHighlighted) && (
                <div
                  className="animate-float-in"
                  style={{
                    position: 'absolute',
                    bottom: 'calc(100% + 8px)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--surface)',
                    color: 'var(--text-primary)',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-lg)',
                    border: '1px solid var(--border)',
                    whiteSpace: 'nowrap',
                    fontSize: 11,
                    fontWeight: 600,
                    zIndex: 50,
                    pointerEvents: 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 'var(--radius-sm)',
                        background: isHighlighted ? '#F97316' : 'var(--primary)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 8,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {loc.id}
                    </span>
                    <span>{loc.name}</span>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: -4,
                      left: '50%',
                      transform: 'translateX(-50%) rotate(45deg)',
                      width: 8,
                      height: 8,
                      background: 'var(--surface)',
                      borderRight: '1px solid var(--border)',
                      borderBottom: '1px solid var(--border)',
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
