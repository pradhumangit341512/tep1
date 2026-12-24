"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { restoreCart, type CartLine } from "./cartData";

const KEY = "egg-press-cart-v1";
interface CartApi {
  lines: CartLine[];
  quantities: Map<string, number>;
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}
const Ctx = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, update] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      update(restoreCart(JSON.parse(localStorage.getItem(KEY) ?? "[]")));
    } catch {
      /* Storage may be disabled or corrupted. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify(lines.map(({ id, qty }) => ({ id, qty }))),
      );
    } catch {
      /* Continue in memory. */
    }
  }, [lines, ready]);

  return (
    <Ctx.Provider
      value={{
        lines,
        open,
        setOpen,
        quantities: new Map(lines.map((l) => [l.id, l.qty])),
        count: lines.reduce((n, l) => n + l.qty, 0),
        total: lines.reduce((n, l) => n + l.qty * l.price, 0),
        add: (id) => update((prev) => restoreCart([...prev, { id, qty: 1 }])),
        dec: (id) =>
          update((prev) =>
            prev
              .map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l))
              .filter((l) => l.qty > 0),
          ),
        remove: (id) => update((prev) => prev.filter((l) => l.id !== id)),
        clear: () => update([]),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const value = useContext(Ctx);
  if (!value) throw new Error("CartProvider missing");
  return value;
}
