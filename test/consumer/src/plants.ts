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

/** Stands in for a server that is slow and knows one name already. */
export async function addPlant(name: string): Promise<Plant> {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  if (name === 'Fern') throw new Error('This name is taken');
  return {
    id: crypto.randomUUID(),
    name,
    room: 'Hall',
    light: 'Shade',
    waterEveryDays: 7
  };
}
