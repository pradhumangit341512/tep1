import { byId, catalogue, type MenuItem } from "./menu";

export const LIMIT = 50;
export type CartLine = MenuItem & { qty: number };

export function restoreCart(data: unknown): CartLine[] {
  const rows = new Map<string, CartLine>();
  if (!Array.isArray(data)) return [];
  for (const row of data) {
    if (!row || !Number.isSafeInteger(row.qty) || row.qty < 1) continue;
    // Migrate carts from the old name-based format, ignoring cached prices.
    const dish =
      row.id === undefined
        ? catalogue.find((d) => d.name === row.name)
        : byId.get(row.id);
    if (!dish) continue;
    const qty = Math.min(LIMIT, (rows.get(dish.id)?.qty ?? 0) + row.qty);
    rows.set(dish.id, { ...dish, qty });
  }
  return [...rows.values()];
}
