'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building } from '@/data/buildings';

interface BuildingShapeProps {
  building: Building;
  isHighlighted: boolean;
  isDestination: boolean;
  onClick: () => void;
}

export default function BuildingShape({ building, isHighlighted, isDestination, onClick }: BuildingShapeProps) {
  const { position, dimensions, color, shortName } = building;

  return (
    <g
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      {/* Building shadow */}
      <rect
        x={position.x + 3}
        y={position.y + 3}
        width={dimensions.width}
        height={dimensions.height}
        rx={6}
        fill="rgba(0,0,0,0.08)"
      />

      {/* Building body */}
      <motion.rect
        x={position.x}
        y={position.y}
        width={dimensions.width}
        height={dimensions.height}
        rx={6}
        fill={color}
        fillOpacity={isHighlighted ? 1 : 0.7}
        stroke={isDestination ? '#F97316' : isHighlighted ? '#fff' : 'rgba(255,255,255,0.3)'}
        strokeWidth={isDestination ? 3 : 1.5}
        animate={isDestination ? {
          strokeOpacity: [1, 0.4, 1],
          scale: [1, 1.02, 1],
        } : {}}
        transition={isDestination ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {}}
        style={{ transformOrigin: `${position.x + dimensions.width / 2}px ${position.y + dimensions.height / 2}px` }}
      />

      {/* Destination ring */}
      {isDestination && (
        <motion.rect
          x={position.x - 4}
          y={position.y - 4}
          width={dimensions.width + 8}
          height={dimensions.height + 8}
          rx={10}
          fill="none"
          stroke="#F97316"
          strokeWidth={2}
          strokeDasharray="6 4"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Building label */}
      <text
        x={position.x + dimensions.width / 2}
        y={position.y + dimensions.height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#ffffff"
        fontSize={shortName.length > 7 ? 9 : 11}
        fontWeight={700}
        fontFamily="Inter, system-ui, sans-serif"
        style={{ pointerEvents: 'none', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
      >
        {shortName}
      </text>
    </g>
  );
}
