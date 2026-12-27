"use client";
import { dishById } from "@/lib/dishes";
import { useState } from "react";
import type { MenuItem } from "@/lib/menu";
export function ShareDish({ item }: { item: MenuItem }) {
  const [status, setStatus] = useState("");
  async function share() {
    const url = new URL(
      dishById.get(item.id)?.path ?? "/menu#dish-" + item.id,
      location.origin,
    ).href;
    const text =
      item.name + " · ₹" + item.price + " at The Egg Press, Jagatpura";
    try {
      if (navigator.share) {
        await navigator.share({ title: item.name, text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
      setTimeout(() => setStatus(""), 2500);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      window.prompt("Copy this dish link", url);
    }
  }
  return (
    <button
      aria-live="polite"
      onClick={share}
      className="text-sm font-bold underline underline-offset-4"
    >
      {status || "Share dish ↗"}
    </button>
  );
}
