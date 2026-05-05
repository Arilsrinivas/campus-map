'use client';

import React, { useState } from 'react';
import { X, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getFloorPlan, FloorRoom } from '@/data/floorPlans';
import { Destination } from '@/data/destinations';
import { getBuildingById } from '@/data/buildings';
import { getFloorLabel } from '@/lib/navigation';
import RoomHighlight from './RoomHighlight';

interface FloorPlanViewerProps {
  destination: Destination;
  isOpen: boolean;
  onClose: () => void;
}

const roomColors: Record<string, { fill: string; stroke: string }> = {
  room: { fill: '#EFF6FF', stroke: '#93C5FD' },
  lab: { fill: '#FEF3C7', stroke: '#FCD34D' },
  office: { fill: '#F0FDF4', stroke: '#86EFAC' },
  staircase: { fill: '#F5F3FF', stroke: '#C4B5FD' },
  corridor: { fill: '#F8FAFC', stroke: '#CBD5E1' },
  washroom: { fill: '#FFF1F2', stroke: '#FDA4AF' },
  entrance: { fill: '#ECFDF5', stroke: '#6EE7B7' },
};

export default function FloorPlanViewer({ destination, isOpen, onClose }: FloorPlanViewerProps) {
  const floorPlan = getFloorPlan(destination.buildingId);
  const building = getBuildingById(destination.buildingId);
  const [activeFloor, setActiveFloor] = useState(destination.floor);

  if (!floorPlan || !building) {
    return isOpen ? (
      <FloorPlanOverlay onClose={onClose}>
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
          <Layers size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
          <p style={{ fontSize: 16, fontWeight: 600 }}>Floor plan not available</p>
          <p style={{ fontSize: 13, marginTop: 8 }}>for {building?.name ?? destination.building}</p>
        </div>
      </FloorPlanOverlay>
    ) : null;
  }

  const floorData = floorPlan.floors.find((f) => f.floor === activeFloor);
  const targetRoomId = destination.room;

  return (
    <AnimatePresence>
      {isOpen && (
        <FloorPlanOverlay onClose={onClose}>
          {/* Header */}
          <div style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                {building.name}
              </h3>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                {building.description}
              </p>
            </div>
            <button
              onClick={onClose}
              style={{
                width: 32, height: 32, borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border)', background: 'var(--surface)',
                color: 'var(--text-secondary)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Floor tabs */}
          <div style={{
            display: 'flex', gap: 6, padding: '12px 20px',
            overflowX: 'auto', borderBottom: '1px solid var(--border)',
          }}>
            {floorPlan.floors.map((f) => (
              <button
                key={f.floor}
                onClick={() => setActiveFloor(f.floor)}
                style={{
                  padding: '6px 16px',
                  borderRadius: 'var(--radius-full)',
                  border: 'none',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  background: activeFloor === f.floor ? building.color : 'var(--surface-hover)',
                  color: activeFloor === f.floor ? '#fff' : 'var(--text-secondary)',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {f.floorLabel}
              </button>
            ))}
          </div>

          {/* Floor plan SVG */}
          <div style={{ padding: 20, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {floorData ? (
              <svg
                viewBox={`-10 -10 ${floorPlan.width + 20} ${floorPlan.height + 20}`}
                width="100%"
                style={{ maxHeight: 340 }}
              >
                {/* Floor outline */}
                <rect
                  x={0} y={0}
                  width={floorPlan.width}
                  height={floorPlan.height}
                  rx={8}
                  fill="#F8FAFC"
                  stroke="#E2E8F0"
                  strokeWidth={2}
                />

                {/* Rooms */}
                {floorData.rooms.map((room) => {
                  const colors = roomColors[room.type] ?? roomColors.room;
                  const isTarget = room.id === targetRoomId;

                  return (
                    <g key={room.id}>
                      <rect
                        x={room.x}
                        y={room.y}
                        width={room.width}
                        height={room.height}
                        rx={4}
                        fill={colors.fill}
                        stroke={colors.stroke}
                        strokeWidth={1.5}
                      />
                      <text
                        x={room.x + room.width / 2}
                        y={room.y + room.height / 2}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={room.label.length > 6 ? 8 : 10}
                        fontWeight={600}
                        fill="#475569"
                        fontFamily="Inter, sans-serif"
                      >
                        {room.label}
                      </text>

                      {/* Highlight target room */}
                      {isTarget && activeFloor === destination.floor && (
                        <RoomHighlight
                          x={room.x}
                          y={room.y}
                          width={room.width}
                          height={room.height}
                        />
                      )}
                    </g>
                  );
                })}

                {/* Room type indicators */}
                {floorData.rooms
                  .filter((r) => r.type === 'staircase')
                  .map((room) => (
                    <g key={`icon-${room.id}`}>
                      <text
                        x={room.x + room.width / 2}
                        y={room.y - 6}
                        textAnchor="middle"
                        fontSize={10}
                      >
                        🪜
                      </text>
                    </g>
                  ))}
                {floorData.rooms
                  .filter((r) => r.type === 'entrance')
                  .map((room) => (
                    <g key={`icon-${room.id}`}>
                      <text
                        x={room.x + room.width / 2}
                        y={room.y + room.height + 14}
                        textAnchor="middle"
                        fontSize={8}
                        fill="#059669"
                        fontWeight={600}
                      >
                        ▼ ENTRY
                      </text>
                    </g>
                  ))}
              </svg>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                No floor data for {getFloorLabel(activeFloor)}
              </p>
            )}
          </div>

          {/* Legend */}
          <div style={{
            padding: '12px 20px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            {Object.entries(roomColors).filter(([k]) => k !== 'corridor').map(([type, colors]) => (
              <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 12, height: 12, borderRadius: 3,
                  background: colors.fill, border: `1.5px solid ${colors.stroke}`,
                }} />
                <span style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'capitalize', fontWeight: 500 }}>
                  {type}
                </span>
              </div>
            ))}
          </div>
        </FloorPlanOverlay>
      )}
    </AnimatePresence>
  );
}

function FloorPlanOverlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 95,
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(4px)',
        }}
      />
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 96,
          maxHeight: '85vh',
          borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
          background: 'var(--surface)',
          boxShadow: '0 -4px 30px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 12 }}>
          <div style={{ width: 36, height: 4, borderRadius: 'var(--radius-full)', background: 'var(--text-muted)', opacity: 0.4 }} />
        </div>
        {children}
      </motion.div>
    </>
  );
}
