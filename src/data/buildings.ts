export interface Building {
  id: string;
  name: string;
  shortName: string;
  color: string;
  position: { x: number; y: number };
  entrance: { x: number; y: number };
  dimensions: { width: number; height: number };
  floors: number[];
  description: string;
}

export const buildings: Building[] = [
  {
    id: 'admin_block', name: 'Admin Block', shortName: 'Admin', color: '#1A3C6E',
    position: { x: 220, y: 120 }, entrance: { x: 250, y: 160 },
    dimensions: { width: 100, height: 60 }, floors: [0, 1, 2],
    description: "Principal's Office, Exam Cell, Administration",
  },
  {
    id: 'cs_block', name: 'CS Block', shortName: 'CS', color: '#2563EB',
    position: { x: 380, y: 100 }, entrance: { x: 400, y: 150 },
    dimensions: { width: 90, height: 70 }, floors: [0, 1, 2, 3],
    description: 'Computer Science & MCA Departments',
  },
  {
    id: 'ece_block', name: 'ECE Block', shortName: 'ECE', color: '#7C3AED',
    position: { x: 530, y: 100 }, entrance: { x: 550, y: 150 },
    dimensions: { width: 90, height: 70 }, floors: [0, 1, 2],
    description: 'Electronics & Communication Department',
  },
  {
    id: 'mech_block', name: 'Mechanical Block', shortName: 'Mech', color: '#DC2626',
    position: { x: 530, y: 240 }, entrance: { x: 550, y: 240 },
    dimensions: { width: 90, height: 70 }, floors: [0, 1, 2],
    description: 'Mechanical Engineering Department',
  },
  {
    id: 'civil_block', name: 'Civil Block', shortName: 'Civil', color: '#EA580C',
    position: { x: 380, y: 240 }, entrance: { x: 400, y: 240 },
    dimensions: { width: 90, height: 70 }, floors: [0, 1, 2],
    description: 'Civil Engineering Department',
  },
  {
    id: 'science_block', name: 'Science Block', shortName: 'Science', color: '#059669',
    position: { x: 220, y: 240 }, entrance: { x: 250, y: 240 },
    dimensions: { width: 100, height: 60 }, floors: [0, 1],
    description: 'Physics, Chemistry, Mathematics',
  },
  {
    id: 'library', name: 'Library Block', shortName: 'Library', color: '#0891B2',
    position: { x: 220, y: 370 }, entrance: { x: 260, y: 370 },
    dimensions: { width: 110, height: 50 }, floors: [0, 1, 2],
    description: 'Central Library & Reading Rooms',
  },
  {
    id: 'canteen', name: 'Canteen Building', shortName: 'Canteen', color: '#D97706',
    position: { x: 400, y: 370 }, entrance: { x: 420, y: 370 },
    dimensions: { width: 80, height: 50 }, floors: [0],
    description: 'Cafeteria & Food Court',
  },
  {
    id: 'auditorium', name: 'Auditorium Block', shortName: 'Auditorium', color: '#9333EA',
    position: { x: 120, y: 120 }, entrance: { x: 150, y: 160 },
    dimensions: { width: 70, height: 60 }, floors: [0, 1],
    description: 'Seminar Hall & Auditorium',
  },
  {
    id: 'workshop', name: 'Workshop Block', shortName: 'Workshop', color: '#78716C',
    position: { x: 550, y: 370 }, entrance: { x: 560, y: 370 },
    dimensions: { width: 80, height: 50 }, floors: [0],
    description: 'Mechanical Workshop & Maintenance',
  },
  {
    id: 'boys_hostel', name: 'Boys Hostel', shortName: 'Boys Hostel', color: '#4F46E5',
    position: { x: 650, y: 430 }, entrance: { x: 660, y: 430 },
    dimensions: { width: 80, height: 60 }, floors: [0, 1, 2, 3],
    description: 'Boys Residential Block',
  },
  {
    id: 'girls_hostel', name: 'Girls Hostel', shortName: 'Girls Hostel', color: '#DB2777',
    position: { x: 770, y: 430 }, entrance: { x: 780, y: 430 },
    dimensions: { width: 80, height: 60 }, floors: [0, 1, 2, 3],
    description: 'Girls Residential Block',
  },
  {
    id: 'sports', name: 'Sports Complex', shortName: 'Sports', color: '#16A34A',
    position: { x: 700, y: 280 }, entrance: { x: 700, y: 300 },
    dimensions: { width: 120, height: 100 }, floors: [0],
    description: 'Sports Ground, Basketball Court',
  },
  {
    id: 'parking', name: 'Parking Area', shortName: 'Parking', color: '#6B7280',
    position: { x: 100, y: 430 }, entrance: { x: 130, y: 430 },
    dimensions: { width: 90, height: 40 }, floors: [0],
    description: 'Vehicle Parking',
  },
];

export function getBuildingById(id: string): Building | undefined {
  return buildings.find((b) => b.id === id);
}
