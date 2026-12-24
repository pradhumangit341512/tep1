"use client";
import { useCart } from "@/lib/cart";
import { LIMIT } from "@/lib/cartData";
import type { MenuItem } from "@/lib/menu";

export function AddButton({ item }: { item: MenuItem }) {
  const { quantities, add, dec } = useCart();
  const { name, id } = item;
  const qty = quantities.get(id) ?? 0;
  return (
    <div className="add-control">
      {qty > 0 && (
        <>
          <button onClick={() => dec(id)} aria-label={"Remove one " + name}>
            −
          </button>
          <span aria-live="polite">{qty}</span>
        </>
      )}
      <button
        aria-label={"Add " + name + " to your order"}
        onClick={() => add(id)}
        disabled={qty >= LIMIT}
        title={qty >= LIMIT ? "Maximum 50 per dish" : undefined}
      >
        {qty === 0 && <span className="mr-2 text-sm">Add</span>}+
      </button>
    </div>
  );
}
