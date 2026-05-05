'use client';

import React from 'react';
import { X, Clock, MapPin, Navigation, ArrowRight, Building2, Layers, Share2, Flag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavigationState, getFloorLabel } from '@/lib/navigation';

interface NavigationCardProps {
  navState: NavigationState;
  onClose: () => void;
  onViewFloorPlan: () => void;
  onStepChange: (step: 'campus' | 'building' | 'floor' | 'summary') => void;
}

export default function NavigationCard({ navState, onClose, onViewFloorPlan, onStepChange }: NavigationCardProps) {
  const { destination, building, pathResult, buildingInstructions, step } = navState;

  if (!destination) return null;

  const allInstructions = [
    ...(pathResult?.instructions ?? []),
    ...buildingInstructions,
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        id="navigation-card"
        style={{
          position: 'fixed',
          top: 20,
          bottom: 20,
          right: 20,
          width: '25%',
          minWidth: '320px',
          maxWidth: '400px',
          zIndex: 90,
          overflowY: 'auto',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--surface)',
          boxShadow: '-4px 0 30px rgba(0,0,0,0.15)',
          border: '1px solid var(--border)',
        }}
      >


        {/* Header */}
        <div style={{ padding: '12px 20px 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <MapPin size={16} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Destination
              </span>
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
              {destination.name}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Building2 size={13} />
              {destination.building}
              <span style={{ color: 'var(--text-muted)' }}>•</span>
              <Layers size={13} />
              {getFloorLabel(destination.floor)}
              <span style={{ color: 'var(--text-muted)' }}>•</span>
              Room {destination.room}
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

        {/* Stats */}
        <div style={{ display: 'flex', gap: 16, padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 'var(--radius-md)',
              background: 'var(--primary)10', display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: 'var(--primary)',
            }}>
              <Clock size={18} />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                ~{pathResult?.estimatedTime ?? destination.walkingTimeFromGate} min
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Walking</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 'var(--radius-md)',
              background: 'var(--accent)15', display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: 'var(--accent)',
            }}>
              <Navigation size={18} />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                {pathResult?.totalDistance ?? (destination.walkingTimeFromGate * 80)}m
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Distance</div>
            </div>
          </div>
        </div>

        {/* Step tabs */}
        <div style={{ display: 'flex', gap: 4, padding: '12px 20px', overflowX: 'auto' }}>
          {(['campus', 'building', 'floor', 'summary'] as const).map((s) => (
            <button
              key={s}
              onClick={() => onStepChange(s)}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                background: step === s ? 'var(--primary)' : 'var(--surface-hover)',
                color: step === s ? '#fff' : 'var(--text-secondary)',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
              }}
            >
              {s === 'campus' ? '🗺️ Campus' : s === 'building' ? '🏢 Building' : s === 'floor' ? '📐 Floor' : '📋 Summary'}
            </button>
          ))}
        </div>

        {/* Instructions */}
        <div style={{ padding: '0 20px 20px' }}>
          {step === 'summary' || step === 'campus' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {allInstructions.map((instr, i) => (
                <div
                  key={i}
                  className="animate-float-in"
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: '12px 0',
                    borderBottom: i < allInstructions.length - 1 ? '1px solid var(--border)' : 'none',
                    animationDelay: `${i * 0.08}s`,
                    opacity: 0,
                    animationFillMode: 'forwards',
                  }}
                >
                  <div style={{
                    width: 28, height: 28, borderRadius: 'var(--radius-full)',
                    background: i < (pathResult?.instructions.length ?? 0) ? 'var(--primary)' : 'var(--accent)',
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700, flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1, fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.5, paddingTop: 3 }}>
                    {instr}
                  </div>
                </div>
              ))}
            </div>
          ) : step === 'building' || step === 'floor' ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <button
                onClick={onViewFloorPlan}
                style={{
                  padding: '12px 24px',
                  borderRadius: 'var(--radius-lg)',
                  border: 'none',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
                  color: '#fff',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <Layers size={16} />
                View Floor Plan
                <ArrowRight size={14} />
              </button>
            </div>
          ) : null}

          {/* Landmark hint */}
          {destination.landmark && (
            <div
              style={{
                marginTop: 12,
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent)10',
                border: '1px solid var(--accent)25',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
              }}
            >
              <Flag size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--accent)' }}>Landmark: </strong>
                {destination.landmark}
              </div>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div style={{
          padding: '12px 20px 20px',
          display: 'flex',
          gap: 8,
          borderTop: '1px solid var(--border)',
        }}>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: `MCE Navigator - ${destination.name}`, url: `${window.location.origin}/go/${destination.id}` });
              }
            }}
            style={{
              flex: 1, padding: '10px', borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)', background: 'var(--surface)',
              color: 'var(--text-secondary)', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}
          >
            <Share2 size={14} /> Share
          </button>
          <button
            onClick={onClose}
            style={{
              flex: 2, padding: '10px', borderRadius: 'var(--radius-md)',
              border: 'none',
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
              color: '#fff', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <Navigation size={14} /> Done
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
