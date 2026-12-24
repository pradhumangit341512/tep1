import { launches } from "./launches";
export type Tag = "special" | "tandoori";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  tag?: Tag;
  /** Contains egg: hidden when "Pure veg only" is on. */
  egg?: boolean;
}

export interface Category {
  id: string;
  title: string;
  veg?: boolean;
  /** A view built from other categories: shown on its own tab only. */
  virtual?: boolean;
  blurb: string;
  items: MenuItem[];
}

const i = (id: string, name: string, price: number, tag?: Tag): MenuItem => ({
  id,
  name,
  price,
  tag,
});

export const categories: Category[] = [
  {
    id: "omelettes",
    title: "Omelettes",
    blurb: "From a classic single to the loaded Lasagna.",
    items: [
      i("single-omelette", "Single Omelette", 60),
      i("double-omelette", "Double Omelette", 90),
      i("mix-veg-omelette", "Mix Veg Omelette", 130),
      i("gym-freak-omelette", "Gym-Freak Omelette", 140),
      i("cheese-masala-omelette", "Cheese Masala Omelette", 140),
      i("afghani-omelette", "Afghani Omelette", 160),
      i("jumbo-omelette", "Jumbo Omelette", 170),
      i("masala-moroccan-omelette", "Masala Moroccan Omelette", 220),
      i("tehelka-omelette", "Tehelka Omelette", 260),
      i("tandoori-omelette", "Tandoori Omelette", 300, "tandoori"),
      i("mexican-omelette", "Mexican Omelette", 340),
      i("exotica-omelette", "Exotica Omelette", 350),
      i("egg-lasagna-omelette", "Egg Lasagna Omelette", 370),
      i(
        "the-egg-press-special-omelette",
        "The Egg-Press Special Omelette",
        300,
        "special",
      ),
    ],
  },
  {
    id: "rolls",
    title: "Egg Rolls",
    blurb: "Hot, flaky and wrapped to go.",
    items: [
      i("double-egg-roll", "Double Egg Roll", 80),
      i("cheese-egg-roll", "Cheese Egg Roll", 100),
      i("mix-veg-egg-roll", "Mix Veg Egg Roll", 110),
      i("boiled-egg-roll", "Boiled Egg Roll", 100),
      i("paneer-egg-roll", "Paneer Egg Roll", 140),
      i(
        "the-egg-press-special-egg-roll",
        "The Egg-Press Special Egg Roll",
        250,
        "special",
      ),
      i("special-tandoori-roll", "Special Tandoori Roll", 270, "tandoori"),
    ],
  },
  {
    id: "half-fry",
    title: "Half Fry",
    blurb: "Runny yolk, bold toppings.",
    items: [
      i("single-half-fry", "Single Half Fry", 50),
      i("double-half-fry", "Double Half Fry", 80),
      i("schezwan-half-fry", "Schezwan Half Fry", 130),
      i("chilly-garlic-half-fry", "Chilly-Garlic Half Fry", 130),
      i("cheese-tomato-half-fry", "Cheese-Tomato Half Fry", 130),
      i(
        "the-egg-press-special-half-fry",
        "The Egg-Press Special Half Fry",
        180,
        "special",
      ),
      i(
        "signature-tandoori-half-fry",
        "Signature Tandoori Half Fry",
        250,
        "tandoori",
      ),
    ],
  },
  {
    id: "boiled",
    title: "Boiled Eggs",
    blurb: "Simple, masala-dusted or tandoori.",
    items: [
      i("plain-egg", "Plain Egg", 15),
      i("masala-egg", "Masala Egg", 40),
      i("cheese-masala-boiled-egg", "Cheese Masala Boiled Egg", 70),
      i(
        "the-egg-press-special-boiled-egg",
        "The Egg-Press Special Boiled Egg",
        160,
        "special",
      ),
      i(
        "tandoori-special-boiled-egg",
        "Tandoori Special Boiled Egg",
        220,
        "tandoori",
      ),
    ],
  },
  {
    id: "bhurji",
    title: "Egg Bhurji",
    blurb: "Scrambled the desi way.",
    items: [
      i("egg-bhurji", "Egg Bhurji", 100),
      i("bread-egg-bhurji", "Bread Egg Bhurji", 120),
      i("boiled-egg-bhurji", "Boiled Egg Bhurji", 130),
      i("mix-veg-bhurji", "Mix Veg Bhurji", 160),
      i("keema-egg-bhurji", "Keema Egg Bhurji", 160),
      i("chinese-egg-bhurji", "Chinese Egg Bhurji", 180),
      i(
        "tandoori-special-egg-bhurji",
        "Tandoori Special Egg Bhurji",
        220,
        "tandoori",
      ),
      i(
        "the-egg-press-special-bhurji",
        "The Egg-Press Special Bhurji",
        250,
        "special",
      ),
    ],
  },
  {
    id: "main",
    title: "Main Course",
    blurb: "Proper meals, egg-first.",
    items: [
      i("egg-curry", "Egg Curry", 130),
      i("anda-biryani", "Anda Biryani", 130),
      i("egg-paratha", "Egg Paratha", 130),
      i("anda-do-pyaza", "Anda Do Pyaza", 150),
      i("anda-ghotala", "Anda Ghotala", 180),
      i("egg-keema", "Egg Keema", 160),
      i("egg-handi-pulao", "Egg Handi Pulao", 160),
    ],
  },
  {
    id: "pizza",
    title: "Egg Pizza",
    blurb: "Egg on a pizza. Trust us.",
    items: [
      i("masala-egg-pizza", "Masala Egg Pizza", 150),
      i("baby-egg-pizza", "Baby Egg Pizza", 150),
      i("cheese-egg-pizza", "Cheese Egg Pizza", 180),
      i("chinese-egg-pizza", "Chinese Egg Pizza", 190),
      i("paneer-egg-pizza", "Paneer-Egg Pizza", 200),
      i("anarkali-pizza", "Anarkali Pizza", 260),
      i("tandoori-egg-pizza", "Tandoori Egg Pizza", 280, "tandoori"),
      i("makhani-pizza", "Makhani Pizza", 300),
      i("exotica-pizza", "Exotica Pizza", 350),
      i(
        "the-egg-press-special-pizza",
        "The Egg-Press Special Pizza",
        280,
        "special",
      ),
    ],
  },
  {
    id: "burgers",
    title: "Egg Burgers",
    blurb: "Stacked, saucy, satisfying.",
    items: [
      i("omelette-burger", "Omelette Burger", 100),
      i("cheese-burger", "Cheese Burger", 120),
      i(
        "the-egg-press-special-burger",
        "The Egg-Press Special Burger",
        180,
        "special",
      ),
      i("tandoori-special-burger", "Tandoori Special Burger", 220, "tandoori"),
      i("makhani-egg-burger", "Makhani Egg Burger", 250),
    ],
  },
  {
    id: "maggi",
    title: "Egg Maggi",
    blurb: "The late-night favourite, upgraded.",
    items: [
      i("egg-maggi", "Egg Maggi", 80),
      i("egg-masala-maggi", "Egg Masala Maggi", 130),
      i("schezwan-egg-maggi", "Schezwan Egg Maggi", 130),
      i("egg-cheese-maggi", "Egg Cheese Maggi", 150),
    ],
  },
  {
    id: "chinese",
    title: "Chinese Corner",
    blurb: "Wok-tossed with egg.",
    items: [
      i("egg-noodles", "Egg Noodles", 160),
      i("egg-fried-rice", "Egg Fried Rice", 150),
      i("egg-schezwan-noodles", "Egg Schezwan Noodles", 180),
    ],
  },
  {
    id: "thali",
    title: "Thali Combos",
    blurb: "A full plate for one.",
    items: [
      i(
        "anda-curry-2-kulcha-chutney-salad-masala-boiled-egg",
        "Anda Curry + 2 Kulcha + Chutney + Salad + Masala Boiled Egg",
        230,
      ),
      i(
        "anda-curry-biryani-chutney-salad-masala-boiled-egg",
        "Anda Curry + Biryani + Chutney + Salad + Masala Boiled Egg",
        260,
      ),
    ],
  },
  {
    id: "veg-rolls",
    title: "Veg Rolls",
    veg: true,
    blurb: "100% pure veg.",
    items: [
      i("veg-roll", "Veg Roll", 60),
      i("mix-veg-roll", "Mix Veg Roll", 110),
      i("veg-paneer-roll", "Veg Paneer Roll", 130),
    ],
  },
  {
    id: "veg-burgers",
    title: "Veg Burgers",
    veg: true,
    blurb: "100% pure veg.",
    items: [
      i("veg-burger", "Veg Burger", 90),
      i("veg-cheese-burger", "Veg Cheese Burger", 110),
      i(
        "special-veg-cheese-burger",
        "Special Veg Cheese Burger",
        200,
        "special",
      ),
    ],
  },
  {
    id: "veg-rice",
    title: "Rice & Noodles",
    veg: true,
    blurb: "100% pure veg.",
    items: [
      i("veg-fried-rice", "Veg Fried Rice", 120),
      i("veg-noodles", "Veg Noodles", 120),
      i("hakka-noodles", "Hakka Noodles", 120),
      i("veg-biryani", "Veg Biryani", 150),
    ],
  },
  {
    id: "veg-maggi",
    title: "Veg Maggi",
    veg: true,
    blurb: "100% pure veg.",
    items: [
      i("plain-maggi-mix", "Plain Maggi Mix", 50),
      i("veg-maggi", "Veg Maggi", 80),
      i("cheese-maggi", "Cheese Maggi", 100),
    ],
  },
];

// Launch entries are part of the same catalogue and price lookup as regular items.
for (const dish of launches) {
  const category = categories.find((c) => c.id === dish.category);
  if (
    !category ||
    !/^[a-z0-9-]+$/.test(dish.id) ||
    !dish.name.trim() ||
    !Number.isFinite(dish.price) ||
    dish.price <= 0
  )
    throw new Error("Invalid launch: " + dish.id);
  category.items.push(i(dish.id, dish.name, dish.price, dish.tag));
}

/** Every dish tagged "tandoori", gathered into one tab. Shown on its own tab only. */
export const tandoori: Category = {
  id: "tandoori",
  title: "Tandoori Specials",
  virtual: true,
  blurb: "Smoky, charred and masala-rich: our tandoori range in one place.",
  items: categories.flatMap((c) =>
    c.items.filter((it) => it.tag === "tandoori"),
  ),
};

/** Tabs shown on the menu page: Tandoori Specials first, then the sections. */
export const tabs: Category[] = [tandoori, ...categories];

export const addOns: MenuItem[] = [
  i("kulcha-1-pc", "Kulcha (1 Pc.)", 15),
  i("bread-2-pcs", "Bread (2 Pcs.)", 10),
  i("extra-butter", "Extra Butter", 20),
  { ...i("extra-egg", "Extra Egg", 30), egg: true },
];

export const catalogue = [...categories.flatMap((c) => c.items), ...addOns];
export const newDishes = launches.filter((item) => item.promote);
export const launchIds = new Set(newDishes.map((item) => item.id));
export const byId = new Map(catalogue.map((item) => [item.id, item]));

if (byId.size !== catalogue.length)
  throw new Error("Duplicate product ID in menu or launches");

function feature(id: string, line: string) {
  const item = byId.get(id);
  if (!item) throw new Error("Missing featured dish " + id);
  return { ...item, line };
}

export const signatures = [
  feature("og-omelette", "The one the regulars order first."),
  feature(
    "tandoori-special-egg-bhurji",
    "Smoky tandoori masala, soft scramble.",
  ),
  feature("the-egg-press-special-pizza", "Our house pizza, topped with egg."),
  feature("special-tandoori-roll", "Charred, juicy and wrapped hot."),
  feature("egg-lasagna-omelette", "Layers of omelette, cheese and sauce."),
];
