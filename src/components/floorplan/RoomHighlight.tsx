'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RoomHighlightProps {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function RoomHighlight({ x, y, width, height }: RoomHighlightProps) {
  return (
    <g>
      {/* Outer glow pulse */}
      <motion.rect
        x={x - 4}
        y={y - 4}
        width={width + 8}
        height={height + 8}
        rx={6}
        fill="#F97316"
        opacity={0.15}
        animate={{ opacity: [0.15, 0.05, 0.15] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Main highlight */}
      <motion.rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={4}
        fill="#F97316"
        fillOpacity={0.25}
        stroke="#F97316"
        strokeWidth={2.5}
        animate={{ strokeOpacity: [1, 0.5, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Pin marker */}
      <motion.g
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
      >
        <circle
          cx={x + width / 2}
          cy={y - 8}
          r={6}
          fill="#F97316"
          stroke="#fff"
          strokeWidth={1.5}
        />
        <polygon
          points={`${x + width / 2 - 4},${y - 3} ${x + width / 2 + 4},${y - 3} ${x + width / 2},${y + 2}`}
          fill="#F97316"
        />
        <text
          x={x + width / 2}
          y={y - 7}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#fff"
          fontSize={6}
          fontWeight={700}
        >
          ★
        </text>
      </motion.g>
    </g>
  );
}
