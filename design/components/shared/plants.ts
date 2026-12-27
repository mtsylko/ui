export const ROOMS = ['Kitchen', 'Balcony', 'Study'] as const;

export type Room = (typeof ROOMS)[number];

export type Plant = {
  id: string;
  name: string;
  room: Room;
  litres: number;
  watered: string;
};

const NAMES = [
  'Boston fern',
  'Monstera',
  'Snake plant',
  'Peace lily',
  'Rubber plant',
  'Aloe',
  'Basil',
  'Orchid',
  'Cactus',
  'Ivy',
  'Jade plant',
  'Lavender',
  'Mint',
  'Olive tree',
  'Pothos',
  'Rosemary'
];

export const PLANTS: Plant[] = NAMES.map((name, index) => ({
  id: String(index),
  name,
  room: ROOMS[index % ROOMS.length],
  litres: (index % 5) + 1,
  watered: `${String((index % 20) + 1).padStart(2, '0')}/12/2026`
}));
