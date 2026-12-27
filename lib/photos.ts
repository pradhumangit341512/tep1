export interface Photo {
  src: string; // file inside /public/photos, e.g. "/photos/og-omelette.jpg"
  alt: string;
}

// ── Gallery page + home page strip ──────────────────────────────────────
// Add your real food photos here. They appear automatically.
export const photos: Photo[] = [
  {
    src: "/photos/cheese-burger.jpeg",
    alt: "Cheese burger with melted cheese and vegetables",
  },
  {
    src: "/photos/cheese-and-olive-slices.jpeg",
    alt: "Cheese and olive slices with green chutney",
  },
  {
    src: "/photos/bread-egg-bhurji.jpeg",
    alt: "Egg bhurji with toast and sliced onion",
  },
  {
    src: "/photos/toasted-squares.jpeg",
    alt: "Toasted squares with grated cheese and two dips",
  },
  {
    src: "/photos/masala-egg.jpeg",
    alt: "Boiled eggs tossed in masala with onions",
  },
];

// ── Menu photos ─────────────────────────────────────────────────────────
// A photo for a whole menu section (key = category id, see lib/menu.ts):
//   omelettes, rolls, half-fry, boiled, bhurji, main, pizza, burgers,
//   maggi, chinese, thali, veg-rolls, veg-burgers, veg-rice, veg-maggi, tandoori
export const categoryPhotos: Record<string, Photo> = {};

// A photo for one dish (key = exact dish name):
//   "Special Veg Cheese Burger": { src: "/photos/veg-cheese-burger.jpg", alt: "…" }
export const itemPhotos: Record<string, Photo> = {};
