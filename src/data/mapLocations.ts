export interface MapLocation {
  id: string;
  name: string;
  x: number;
  y: number;
}

export const mapLocations: MapLocation[] = [
  { "id": "01", "name": "MCE VIDHYA GANAPATHI TEMPLE", "x": 62, "y": 78 },
  { "id": "02", "name": "HIGH VOLTAGE LAB", "x": 54, "y": 77 },
  { "id": "03", "name": "CLASS ROOM BLOCK", "x": 46, "y": 73 },
  { "id": "04", "name": "I S BLOCK.", "x": 46, "y": 75 },
  { "id": "05", "name": "POWER GRID", "x": 49, "y": 76 },
  { "id": "06", "name": "E & C BLOCK", "x": 36, "y": 72 },
  { "id": "07", "name": "ALUMNI HALL", "x": 33, "y": 71 },
  { "id": "08", "name": "STEP BUILDING", "x": 31, "y": 70 },
  { "id": "09", "name": "SILVER JUBILEE HALL", "x": 28, "y": 69 },
  { "id": "10", "name": "SPORTS COMPLEX", "x": 25, "y": 68 },
  { "id": "11", "name": "MCE CANTEEN", "x": 23, "y": 67 },
  { "id": "12", "name": "KHO KHO GROUND", "x": 20, "y": 66 },
  { "id": "13", "name": "BASKET BALL GROUND", "x": 17, "y": 65 },
  { "id": "14", "name": "MAIN BLOCK", "x": 27, "y": 50 },
  { "id": "15", "name": "PARKING", "x": 25, "y": 59 },
  { "id": "16", "name": "E & E BLOCK", "x": 35, "y": 65 },
  { "id": "17", "name": "ECO CLUB", "x": 37, "y": 59 },
  { "id": "18", "name": "NETWORK CONTROL ROOM", "x": 40, "y": 58 },
  { "id": "19", "name": "SWIMMING POOL", "x": 54, "y": 67 },
  { "id": "20", "name": "AUTO MOBILE WORK SHOP", "x": 64, "y": 73 },
  { "id": "21", "name": "MECHANICAL WORK SHOP", "x": 62, "y": 60 },
  { "id": "22", "name": "WELDING LAB/SHOP", "x": 64, "y": 64 },
  { "id": "23", "name": "FORGE LAB", "x": 64, "y": 66 },
  { "id": "24", "name": "HYDRAULICS LAB", "x": 65, "y": 55 },
  { "id": "25", "name": "DHIVYA CHAITANYA", "x": 68, "y": 59 },
  { "id": "26", "name": "CIVIL BLOCK", "x": 38, "y": 41 },
  { "id": "27", "name": "I P BLOCK", "x": 43, "y": 42 },
  { "id": "28", "name": "CIVIL PG BLOCK", "x": 44, "y": 39 },
  { "id": "29", "name": "S A BLOCK", "x": 38, "y": 36 },
  { "id": "30", "name": "I T BLOCK", "x": 43, "y": 38 },
  { "id": "31", "name": "AUDITORIUM", "x": 38, "y": 31 },
  { "id": "32", "name": "PLAY GROUND", "x": 53, "y": 43 },
  { "id": "33", "name": "NEW BLOCK", "x": 30, "y": 54 },
  { "id": "34", "name": "SYNDICATE BANK", "x": 19, "y": 15 },
  { "id": "35", "name": "MCE LIBRARY", "x": 23, "y": 15 },
  { "id": "36", "name": "MCE HOSTEL STONE BLOCK", "x": 34, "y": 22 },
  { "id": "37", "name": "MCE HOSTEL HEMAVATHI BLOCK", "x": 40, "y": 24 },
  { "id": "38", "name": "MCE HOSTEL HASANAMBA BLOCK", "x": 49, "y": 26 },
  { "id": "39", "name": "SEWAGE TREATMENT PLANT", "x": 57, "y": 28 },
  { "id": "40", "name": "MTES OFFICE", "x": 60, "y": 84 },
  { "id": "41", "name": "MALNAD SCHOOL", "x": 59, "y": 88 }
];

export function getLocationById(id: string): MapLocation | undefined {
  return mapLocations.find((loc) => loc.id === id);
}

export function getLocationByName(name: string): MapLocation | undefined {
  return mapLocations.find(
    (loc) => loc.name.toLowerCase() === name.toLowerCase()
  );
}
