// Campus pathfinding graph — nodes are key locations, edges are walkable paths with distances
export interface GraphNode {
  id: string;
  x: number;
  y: number;
  label: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight: number; // distance in meters
  instruction: string;
}

export const nodes: GraphNode[] = [
  { id: 'gate', x: 10, y: 80, label: 'Main Gate' },
  { id: 'road_1', x: 15, y: 75, label: 'Main Road Junction 1' },
  { id: 'road_2', x: 20, y: 50, label: 'Main Road Junction 2' },
  { id: 'road_3', x: 35, y: 60, label: 'Central Junction' },
  { id: 'road_4', x: 45, y: 60, label: 'East Junction' },
  { id: 'road_5', x: 35, y: 50, label: 'North Junction' },
  { id: 'road_6', x: 45, y: 70, label: 'North-East Junction' },
  { id: 'road_7', x: 55, y: 60, label: 'Workshop Junction' },
  { id: 'road_8', x: 65, y: 50, label: 'Hostel Road Start' },
  { id: 'admin_block', x: 27, y: 50, label: 'Admin Block' },
  { id: 'cs_block', x: 46, y: 75, label: 'CS Block' },
  { id: 'ece_block', x: 36, y: 72, label: 'ECE Block' },
  { id: 'mech_block', x: 62, y: 60, label: 'Mechanical Block' },
  { id: 'civil_block', x: 40, y: 55, label: 'Civil Block' },
  { id: 'science_block', x: 46, y: 73, label: 'Science Block' },
  { id: 'library', x: 25, y: 32, label: 'Library' },
  { id: 'canteen', x: 23, y: 67, label: 'Canteen' },
  { id: 'auditorium', x: 43, y: 45, label: 'Auditorium' },
  { id: 'workshop', x: 64, y: 64, label: 'Workshop' },
  { id: 'boys_hostel', x: 36, y: 32, label: 'Boys Hostel' },
  { id: 'girls_hostel', x: 42, y: 34, label: 'Girls Hostel' },
  { id: 'sports', x: 25, y: 68, label: 'Sports Ground' },
  { id: 'parking', x: 25, y: 59, label: 'Parking' },
];

export const edges: GraphEdge[] = [
  { from: 'gate', to: 'parking', weight: 30, instruction: 'Turn right towards the parking area' },
  { from: 'gate', to: 'road_1', weight: 50, instruction: 'Walk straight from the Main Gate along the main road' },
  { from: 'road_1', to: 'road_2', weight: 60, instruction: 'Continue along the main road' },
  { from: 'road_1', to: 'parking', weight: 40, instruction: 'Turn left to the parking area' },
  { from: 'road_2', to: 'library', weight: 30, instruction: 'Turn left towards the Library' },
  { from: 'road_2', to: 'road_3', weight: 50, instruction: 'Continue straight on the main road' },
  { from: 'road_2', to: 'road_5', weight: 70, instruction: 'Take the left path towards North Junction' },
  { from: 'road_3', to: 'canteen', weight: 25, instruction: 'The Canteen is on your left' },
  { from: 'road_3', to: 'civil_block', weight: 40, instruction: 'Take the path towards the Civil Block' },
  { from: 'road_3', to: 'road_4', weight: 50, instruction: 'Continue east on the main road' },
  { from: 'road_3', to: 'road_5', weight: 60, instruction: 'Take the north path' },
  { from: 'road_4', to: 'mech_block', weight: 30, instruction: 'Turn right towards Mechanical Block' },
  { from: 'road_4', to: 'road_6', weight: 50, instruction: 'Continue north towards ECE Block' },
  { from: 'road_4', to: 'road_7', weight: 50, instruction: 'Continue east towards Workshop' },
  { from: 'road_5', to: 'admin_block', weight: 35, instruction: 'Turn right to the Admin Block' },
  { from: 'road_5', to: 'auditorium', weight: 40, instruction: 'Continue left to the Auditorium' },
  { from: 'road_5', to: 'science_block', weight: 30, instruction: 'The Science Block is on your left' },
  { from: 'road_5', to: 'cs_block', weight: 40, instruction: 'Continue straight to the CS Block' },
  { from: 'road_6', to: 'cs_block', weight: 45, instruction: 'The CS Block is to your left' },
  { from: 'road_6', to: 'ece_block', weight: 30, instruction: 'The ECE Block is straight ahead' },
  { from: 'road_6', to: 'mech_block', weight: 40, instruction: 'Turn right towards Mechanical Block' },
  { from: 'road_7', to: 'workshop', weight: 25, instruction: 'The Workshop is on your left' },
  { from: 'road_7', to: 'road_8', weight: 50, instruction: 'Continue east towards the hostels' },
  { from: 'road_7', to: 'sports', weight: 40, instruction: 'Turn right towards the Sports Ground' },
  { from: 'road_8', to: 'boys_hostel', weight: 30, instruction: 'The Boys Hostel is on your left' },
  { from: 'road_8', to: 'girls_hostel', weight: 60, instruction: 'Continue along the road to Girls Hostel' },
  { from: 'road_8', to: 'sports', weight: 35, instruction: 'The Sports Ground is on your right' },
  { from: 'boys_hostel', to: 'girls_hostel', weight: 40, instruction: 'Walk along the hostel road to Girls Hostel' },
];
