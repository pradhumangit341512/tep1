export interface Photo {
  src: string; // file inside /public/photos, e.g. "/photos/og-omelette.jpg"
  alt: string;
}

// ── Gallery page + home page strip ──────────────────────────────────────
// Add your real food photos here. They appear automatically.
export const photos: Photo[] = [];

// ── Menu photos ─────────────────────────────────────────────────────────
// A photo for a whole menu section (key = category id, see lib/menu.ts):
//   omelettes, rolls, half-fry, boiled, bhurji, main, pizza, burgers,
//   maggi, chinese, thali, veg-rolls, veg-burgers, veg-rice, veg-maggi, tandoori
export const categoryPhotos: Record<string, Photo> = {};

// A photo for one dish (key = exact dish name):
//   "Special Veg Cheese Burger": { src: "/photos/veg-cheese-burger.jpg", alt: "…" }
export const itemPhotos: Record<string, Photo> = {};
