export const LIGHT = ['Shade', 'Half shade', 'Full sun'] as const;
export type Light = (typeof LIGHT)[number];

export const ROOMS = ['Hall', 'Kitchen', 'Study', 'Balcony'] as const;
export type Room = (typeof ROOMS)[number];

export type Plant = {
  id: string;
  name: string;
  room: Room;
  light: Light;
  waterEveryDays: number;
};

const NAMES = [
  'Boston fern',
  'Snake plant',
  'Rubber fig',
  'Aloe',
  'Peace lily'
];

export const PLANTS: Plant[] = Array.from({ length: 60 }, (_, index) => ({
  id: String(index + 1),
  name: `${NAMES[index % NAMES.length]} ${index + 1}`,
  room: ROOMS[index % ROOMS.length],
  light: LIGHT[index % LIGHT.length],
  waterEveryDays: 2 + (index % 9)
}));
