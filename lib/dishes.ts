import { categories } from "./menu";
import { launches } from "./launches";

// Publish a detail page only when the dish has its own description.
const notes: Record<string, string> = {
  "single-omelette":
    "Our simplest omelette and the lowest-priced one on the menu. Add two slices of bread if you want something to go with it.",
  "double-omelette":
    "A step up from the Single Omelette for a bigger appetite. Pair it with a kulcha or add extra butter from the menu.",
  "cheese-masala-omelette":
    "Cheese meets masala in this omelette. For the same combination with a firmer bite, try the Cheese Masala Boiled Egg.",
  "tandoori-omelette":
    "Smoky tandoori masala in an omelette. If you prefer your eggs scrambled, compare it with our Tandoori Special Egg Bhurji.",
  "egg-lasagna-omelette":
    "Layers of omelette, cheese and sauce give this dish its lasagna-style finish. Try the Cheese Masala Omelette for a simpler cheese option.",
  "double-egg-roll":
    "A hot, flaky anda roll with a double egg filling. This is our lowest-priced egg roll and an easy pick to carry away from the cart.",
  "cheese-egg-roll":
    "A flaky roll with egg and cheese. For a different filling, look for the Boiled Egg Roll.",
  "special-tandoori-roll":
    "A hot wrap with a smoky, charred finish. Choose this for tandoori flavour in a handheld roll.",
  "single-half-fry":
    "A single half-fried egg with a runny yolk. Add bread for dipping or go for the Double Half Fry for a larger portion.",
  "cheese-masala-boiled-egg":
    "Boiled egg with cheese and masala. A firmer alternative to a half fry, with more topping than our plain Masala Egg.",
  "egg-bhurji":
    "Classic anda bhurji, scrambled desi style. Order it on its own or pick Bread Egg Bhurji for the bread pairing.",
  "bread-egg-bhurji":
    "Bread and scrambled eggs together in one order. For a wrapped version you can eat on the move, look for the Egg Bhurji Roll.",
  "tandoori-special-egg-bhurji":
    "Soft scrambled eggs with smoky tandoori masala. Try a kulcha alongside to scoop up the bhurji.",
  "egg-curry":
    "A gravy-based egg main to pair with kulcha or bread from the add-ons. Prefer rice with your eggs? Compare it with Anda Biryani.",
  "anda-biryani":
    "Egg biryani from our main course menu. A rice-based option for anyone choosing between an egg curry and a one-dish meal.",
  "egg-paratha":
    "Egg and paratha together for a flatbread-based meal. Choose extra butter from the add-ons or compare it with our flaky egg rolls.",
};
for (const launch of launches) notes[launch.id] = launch.line.trim();

export const dishes = categories.flatMap((group) =>
  group.items
    .filter((item) => notes[item.id])
    .map((item) => ({
      group,
      item,
      description: notes[item.id],
      path: "/menu/" + group.id + "/" + item.id,
    })),
);
export const dishById = new Map(dishes.map((d) => [d.item.id, d]));
