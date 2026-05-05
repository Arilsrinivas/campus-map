export interface FloorRoom {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'room' | 'lab' | 'office' | 'staircase' | 'corridor' | 'washroom' | 'entrance';
}

export interface FloorData {
  floor: number;
  floorLabel: string;
  rooms: FloorRoom[];
}

export interface BuildingFloorPlan {
  buildingId: string;
  width: number;
  height: number;
  floors: FloorData[];
}

export const floorPlans: BuildingFloorPlan[] = [
  {
    buildingId: 'cs_block', width: 400, height: 200,
    floors: [
      {
        floor: 0, floorLabel: 'Ground Floor',
        rooms: [
          { id: 'cs_g_entrance', label: 'Entrance', x: 180, y: 160, width: 40, height: 30, type: 'entrance' },
          { id: 'cs_g_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'cs_g_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: 'cs_g01', label: 'G01', x: 20, y: 20, width: 70, height: 55, type: 'room' },
          { id: 'cs_g02', label: 'G02', x: 100, y: 20, width: 70, height: 55, type: 'room' },
          { id: 'cs_g03', label: 'G03', x: 180, y: 20, width: 70, height: 55, type: 'room' },
          { id: 'cs_g04', label: 'G04', x: 260, y: 20, width: 60, height: 55, type: 'room' },
          { id: 'cs_g_wc', label: 'WC', x: 20, y: 120, width: 50, height: 40, type: 'washroom' },
        ],
      },
      {
        floor: 1, floorLabel: '1st Floor',
        rooms: [
          { id: 'cs_1_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'cs_1_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: '101', label: '101', x: 20, y: 20, width: 70, height: 55, type: 'room' },
          { id: '102', label: 'Lab 102', x: 100, y: 20, width: 90, height: 55, type: 'lab' },
          { id: 'cs_103', label: '103', x: 200, y: 20, width: 60, height: 55, type: 'room' },
          { id: 'cs_104', label: '104', x: 270, y: 20, width: 50, height: 55, type: 'room' },
          { id: 'cs_1_faculty', label: 'Faculty', x: 20, y: 120, width: 80, height: 50, type: 'office' },
          { id: 'cs_1_wc', label: 'WC', x: 120, y: 120, width: 50, height: 40, type: 'washroom' },
        ],
      },
      {
        floor: 2, floorLabel: '2nd Floor',
        rooms: [
          { id: 'cs_2_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'cs_2_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: '200', label: 'HOD', x: 20, y: 20, width: 60, height: 55, type: 'office' },
          { id: '201', label: '201', x: 90, y: 20, width: 60, height: 55, type: 'room' },
          { id: '203', label: '203', x: 160, y: 20, width: 60, height: 55, type: 'room' },
          { id: 'Lab 204', label: 'Lab 204', x: 230, y: 20, width: 90, height: 55, type: 'lab' },
          { id: 'cs_2_seminar', label: 'Seminar', x: 20, y: 120, width: 100, height: 50, type: 'room' },
        ],
      },
      {
        floor: 3, floorLabel: '3rd Floor',
        rooms: [
          { id: 'cs_3_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'cs_3_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: 'Lab 301', label: 'MCA Lab', x: 20, y: 20, width: 120, height: 55, type: 'lab' },
          { id: 'cs_302', label: '302', x: 150, y: 20, width: 70, height: 55, type: 'room' },
          { id: 'cs_303', label: '303', x: 230, y: 20, width: 70, height: 55, type: 'room' },
        ],
      },
    ],
  },
  {
    buildingId: 'ece_block', width: 400, height: 200,
    floors: [
      {
        floor: 0, floorLabel: 'Ground Floor',
        rooms: [
          { id: 'ece_g_entrance', label: 'Entrance', x: 180, y: 160, width: 40, height: 30, type: 'entrance' },
          { id: 'ece_g_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'ece_g_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: 'ece_g01', label: 'G01', x: 20, y: 20, width: 80, height: 55, type: 'room' },
          { id: 'ece_g02', label: 'G02', x: 110, y: 20, width: 80, height: 55, type: 'room' },
          { id: 'ece_g03', label: 'G03', x: 200, y: 20, width: 60, height: 55, type: 'room' },
        ],
      },
      {
        floor: 1, floorLabel: '1st Floor',
        rooms: [
          { id: 'ece_1_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'ece_1_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: 'ece_101', label: '101', x: 20, y: 20, width: 70, height: 55, type: 'room' },
          { id: 'ece_102', label: '102', x: 100, y: 20, width: 70, height: 55, type: 'room' },
          { id: 'Lab 103', label: 'E-Lab', x: 180, y: 20, width: 90, height: 55, type: 'lab' },
          { id: 'ece_faculty', label: 'Faculty', x: 20, y: 120, width: 80, height: 50, type: 'office' },
        ],
      },
      {
        floor: 2, floorLabel: '2nd Floor',
        rooms: [
          { id: 'ece_2_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'ece_2_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: 'ece_200', label: 'HOD', x: 20, y: 20, width: 60, height: 55, type: 'office' },
          { id: 'ece_201', label: '201', x: 90, y: 20, width: 70, height: 55, type: 'room' },
          { id: 'ece_202', label: '202', x: 170, y: 20, width: 70, height: 55, type: 'room' },
          { id: 'ece_203', label: '203', x: 250, y: 20, width: 70, height: 55, type: 'room' },
        ],
      },
    ],
  },
  {
    buildingId: 'admin_block', width: 400, height: 200,
    floors: [
      {
        floor: 0, floorLabel: 'Ground Floor',
        rooms: [
          { id: 'admin_g_entrance', label: 'Entrance', x: 180, y: 160, width: 40, height: 30, type: 'entrance' },
          { id: 'admin_g_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'admin_g_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: 'admin_g01', label: 'Reception', x: 20, y: 20, width: 100, height: 55, type: 'office' },
          { id: 'admin_g02', label: 'Accounts', x: 130, y: 20, width: 80, height: 55, type: 'office' },
          { id: 'G05', label: 'Placement', x: 220, y: 20, width: 80, height: 55, type: 'office' },
        ],
      },
      {
        floor: 1, floorLabel: '1st Floor',
        rooms: [
          { id: 'admin_1_stair', label: 'Stairs', x: 330, y: 20, width: 50, height: 40, type: 'staircase' },
          { id: 'admin_1_corridor', label: 'Corridor', x: 20, y: 80, width: 360, height: 30, type: 'corridor' },
          { id: 'admin_101', label: 'Principal', x: 20, y: 20, width: 100, height: 55, type: 'office' },
          { id: 'admin_102', label: 'VP Office', x: 130, y: 20, width: 80, height: 55, type: 'office' },
          { id: 'admin_103', label: 'Exam Cell', x: 220, y: 20, width: 80, height: 55, type: 'office' },
        ],
      },
    ],
  },
];

export function getFloorPlan(buildingId: string): BuildingFloorPlan | undefined {
  return floorPlans.find((fp) => fp.buildingId === buildingId);
}
