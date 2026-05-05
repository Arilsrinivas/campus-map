'use client';

import React, { useState, useCallback } from 'react';
import Header from '@/components/ui/Header';
import SearchBar from '@/components/ui/SearchBar';
import QuickAccessTiles from '@/components/ui/QuickAccessTiles';
import NavigationCard from '@/components/ui/NavigationCard';
import DestinationDirectory from '@/components/ui/DestinationDirectory';
import CampusMap from '@/components/map/CampusMap';
import FloorPlanViewer from '@/components/floorplan/FloorPlanViewer';
import { Destination } from '@/data/destinations';
import { destinations } from '@/data/destinations';
import { getLocationById } from '@/data/mapLocations';
import {
  NavigationState,
  createNavigationState,
  navigateTo,
  NavigationStep,
} from '@/lib/navigation';
import { addRecentSearch } from '@/lib/search';

export default function Home() {
  const [navState, setNavState] = useState<NavigationState>(createNavigationState);
  const [menuOpen, setMenuOpen] = useState(false);
  const [floorPlanOpen, setFloorPlanOpen] = useState(false);
  const [highlightedLocationId, setHighlightedLocationId] = useState<string | null>(null);

  const handleSelectDestination = useCallback((dest: Destination) => {
    addRecentSearch(dest.id);
    const state = navigateTo(dest, 'gate');
    setNavState(state);
    setMenuOpen(false);
    setHighlightedLocationId(dest.locationId);
  }, []);

  const handleMarkerClick = useCallback((locationId: string) => {
    const dest = destinations.find((d) => d.locationId === locationId);
    if (dest) {
      handleSelectDestination(dest);
    } else {
      setHighlightedLocationId(locationId);
      const loc = getLocationById(locationId);
      if (loc) {
        const syntheticDest: Destination = {
          id: loc.id,
          name: loc.name,
          keywords: [],
          building: loc.name,
          buildingId: loc.id,
          locationId: loc.id,
          floor: 0,
          room: 'Ground Floor',
          type: 'facility',
          walkingTimeFromGate: 5,
        };
        addRecentSearch(syntheticDest.id);
        const state = navigateTo(syntheticDest, 'gate');
        setNavState(state);
      }
    }
  }, [handleSelectDestination]);

  const handleClose = useCallback(() => {
    setNavState(createNavigationState());
    setFloorPlanOpen(false);
    setHighlightedLocationId(null);
  }, []);

  const handleStepChange = useCallback((step: NavigationStep) => {
    setNavState((prev) => ({ ...prev, step }));
    if (step === 'floor' || step === 'building') {
      setFloorPlanOpen(true);
    }
  }, []);

  const isNavigating = navState.step !== 'idle' && navState.destination !== null;

  return (
    <div
      id="mce-navigator"
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: 'var(--background)',
      }}
    >
      <Header onMenuToggle={() => setMenuOpen(!menuOpen)} menuOpen={menuOpen} />

      <main
        style={{
          flex: 1,
          paddingTop: 72,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <section
          style={{
            padding: '20px 16px 16px',
            zIndex: 10,
            position: 'relative',
          }}
        >
          <SearchBar onSelectDestination={handleSelectDestination} />
        </section>

        {!isNavigating && (
          <section
            style={{
              padding: '0 16px 16px',
              maxWidth: 560,
              margin: '0 auto',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                Quick Access
              </span>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>
            <QuickAccessTiles onSelect={handleSelectDestination} />
          </section>
        )}

        <section
          style={{
            flex: 1,
            padding: '0 16px 16px',
            minHeight: 300,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {isNavigating && (
            <div
              className="animate-float-in"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 12,
                padding: '8px 14px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--primary)',
                color: '#fff',
                width: 'fit-content',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <span style={{ fontSize: 14 }}>📍</span>
              Navigating to {navState.destination?.name}
            </div>
          )}
          <div style={{ flex: 1, minHeight: 0 }}>
            <CampusMap
              highlightedLocationId={highlightedLocationId}
              onMarkerClick={handleMarkerClick}
              pathNodes={navState.pathResult?.pathNodes}
            />
          </div>
        </section>
      </main>

      {isNavigating && navState.destination && (
        <NavigationCard
          navState={navState}
          onClose={handleClose}
          onViewFloorPlan={() => setFloorPlanOpen(true)}
          onStepChange={handleStepChange}
        />
      )}

      {navState.destination && (
        <FloorPlanViewer
          destination={navState.destination}
          isOpen={floorPlanOpen}
          onClose={() => setFloorPlanOpen(false)}
        />
      )}

      <DestinationDirectory
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSelect={handleSelectDestination}
      />
    </div>
  );
}
