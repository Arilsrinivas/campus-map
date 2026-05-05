import { Destination } from '@/data/destinations';
import { getBuildingById, Building } from '@/data/buildings';
import { findShortestPath, PathResult } from './pathfinding';

export type NavigationStep = 'idle' | 'campus' | 'building' | 'floor' | 'summary';

export interface NavigationState {
  step: NavigationStep;
  destination: Destination | null;
  building: Building | null;
  pathResult: PathResult | null;
  startNodeId: string;
  buildingInstructions: string[];
}

export function createNavigationState(): NavigationState {
  return {
    step: 'idle',
    destination: null,
    building: null,
    pathResult: null,
    startNodeId: 'gate',
    buildingInstructions: [],
  };
}

export function navigateTo(
  destination: Destination,
  startNodeId: string = 'gate'
): NavigationState {
  const building = getBuildingById(destination.buildingId) ?? null;
  const pathResult = findShortestPath(startNodeId, destination.buildingId);

  const buildingInstructions = generateBuildingInstructions(destination);

  return {
    step: 'campus',
    destination,
    building,
    pathResult,
    startNodeId,
    buildingInstructions,
  };
}

function generateBuildingInstructions(dest: Destination): string[] {
  const instructions: string[] = [];

  if (dest.floor === 0) {
    instructions.push(`Enter ${dest.building} through the main entrance`);
    instructions.push(`${dest.name} is on the Ground Floor`);
  } else {
    instructions.push(`Enter ${dest.building} through the main entrance`);
    instructions.push(
      `Go to ${getFloorLabel(dest.floor)} via the staircase (right side of corridor)`
    );
    instructions.push(`Room ${dest.room} — ${dest.landmark ?? 'follow the corridor signs'}`);
  }

  return instructions;
}

function getFloorLabel(floor: number): string {
  if (floor === 0) return 'Ground Floor';
  if (floor === 1) return '1st Floor';
  if (floor === 2) return '2nd Floor';
  if (floor === 3) return '3rd Floor';
  return `Floor ${floor}`;
}

export { getFloorLabel };
