// Add new dishes at the top. Use a category ID from lib/menu.ts.
// Keep IDs stable. Set promote to false to end a promotion without removing the dish.
export interface Launch {
  id: string;
  category: string;
  name: string;
  price: number;
  line: string;
  promote: boolean;
  tag?: "special" | "tandoori";
}

export const launches: Launch[] = [
  {
    id: "egg-bhurji-roll",
    category: "rolls",
    name: "Egg Bhurji Roll",
    price: 180,
    line: "Scrambled eggs in a flaky wrap.",
    promote: true,
  },
  {
    id: "og-omelette",
    category: "omelettes",
    name: "OG Omelette",
    price: 280,
    line: "Our house take on a classic omelette.",
    promote: true,
  },
];
