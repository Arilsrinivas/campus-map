'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { GraphNode } from '@/data/campusGraph';

interface AnimatedPathProps {
  pathNodes: GraphNode[];
}

export default function AnimatedPath({ pathNodes }: AnimatedPathProps) {
  const pathData = useMemo(() => {
    if (pathNodes.length < 2) return '';
    
    // Create smooth curve through nodes
    const points = pathNodes.map((n) => ({ x: n.x, y: n.y }));
    
    let d = `M ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cpx1 = prev.x + (curr.x - prev.x) * 0.5;
      const cpy1 = prev.y;
      const cpx2 = prev.x + (curr.x - prev.x) * 0.5;
      const cpy2 = curr.y;
      d += ` C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${curr.x} ${curr.y}`;
    }

    return d;
  }, [pathNodes]);

  const pathLength = useMemo(() => {
    let total = 0;
    for (let i = 1; i < pathNodes.length; i++) {
      const dx = pathNodes[i].x - pathNodes[i - 1].x;
      const dy = pathNodes[i].y - pathNodes[i - 1].y;
      total += Math.sqrt(dx * dx + dy * dy);
    }
    return total * 1.4; // Approximate for curves
  }, [pathNodes]);

  if (pathNodes.length < 2) return null;

  return (
    <g>
      {/* Path glow */}
      <motion.path
        d={pathData}
        fill="none"
        stroke="#F97316"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.15}
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />

      {/* Main path */}
      <motion.path
        d={pathData}
        fill="none"
        stroke="#F97316"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      />

      {/* Dotted overlay */}
      <motion.path
        d={pathData}
        fill="none"
        stroke="#ffffff"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeDasharray="4 8"
        opacity={0.6}
        strokeDashoffset={pathLength}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      />

      {/* Start marker */}
      <motion.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
      >
        <circle cx={pathNodes[0].x} cy={pathNodes[0].y} r={8} fill="#1A3C6E" stroke="#fff" strokeWidth={2.5} />
        <circle cx={pathNodes[0].x} cy={pathNodes[0].y} r={3} fill="#fff" />
      </motion.g>

      {/* End marker */}
      <motion.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
      >
        <motion.circle
          cx={pathNodes[pathNodes.length - 1].x}
          cy={pathNodes[pathNodes.length - 1].y}
          r={12}
          fill="#F97316"
          opacity={0.2}
          animate={{ r: [12, 18, 12], opacity: [0.2, 0.05, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle
          cx={pathNodes[pathNodes.length - 1].x}
          cy={pathNodes[pathNodes.length - 1].y}
          r={8}
          fill="#F97316"
          stroke="#fff"
          strokeWidth={2.5}
        />
        <text
          x={pathNodes[pathNodes.length - 1].x}
          y={pathNodes[pathNodes.length - 1].y}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#fff"
          fontSize={8}
          fontWeight={700}
        >
          ★
        </text>
      </motion.g>

      {/* Direction arrows along path */}
      {pathNodes.slice(1, -1).map((node, i) => {
        const prev = pathNodes[i];
        const angle = Math.atan2(node.y - prev.y, node.x - prev.x) * (180 / Math.PI);
        return (
          <motion.g
            key={`arrow-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.8 + i * 0.15 }}
          >
            <g transform={`translate(${node.x}, ${node.y}) rotate(${angle})`}>
              <polygon points="0,-3 6,0 0,3" fill="#F97316" />
            </g>
          </motion.g>
        );
      })}
    </g>
  );
}
