export interface Photo {
  src: string; // file inside /public/photos, e.g. "/photos/og-omelette.jpg"
  alt: string;
}

// ── Gallery page + home page strip ──────────────────────────────────────
// Add your real food photos here. They appear automatically.
export const photos: Photo[] = [
  {
    src: "/photos/gallery/pomegranate-topping.webp",
    alt: "Pomegranate seeds and grated cheese over a golden base",
  },
  {
    src: "/photos/gallery/curry-and-flatbread.webp",
    alt: "Curry with toasted flatbread, green chutney and onions",
  },
  {
    src: "/photos/gallery/omelette-and-vegetables.webp",
    alt: "Folded omelette on toast with colourful vegetables",
  },
  {
    src: "/photos/gallery/savoury-bites.webp",
    alt: "Sauce-drizzled bites with sliced cucumber and onion",
  },
  {
    src: "/photos/gallery/baked-tray.webp",
    alt: "Cheese-topped bake in a small tray with green chutney",
  },
  {
    src: "/photos/gallery/fried-egg-and-toast.webp",
    alt: "Fried egg over masala with toast and flatbread",
  },
  {
    src: "/photos/gallery/scramble-and-flatbread.webp",
    alt: "Spiced scrambled eggs with flatbread and chutney",
  },
  {
    src: "/photos/gallery/loaded-toast.webp",
    alt: "Loaded toast with two dips on a dark tabletop",
  },
  {
    src: "/photos/gallery/grated-cheese-round.webp",
    alt: "Round cheese-topped dish with onion rings and dips",
  },
  {
    src: "/photos/gallery/slices-and-dips.webp",
    alt: "Cheesy slices with peppers, onions and two dips",
  },
  {
    src: "/photos/gallery/herb-and-cheese.webp",
    alt: "Golden round topped with grated cheese and chopped herbs",
  },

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
