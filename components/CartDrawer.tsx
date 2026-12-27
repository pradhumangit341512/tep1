"use client";

import { AddButton } from "./AddButton";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { site, whatsappUrl } from "@/lib/site";

export function CartDrawer() {
  const { lines, total, open, setOpen, remove, clear } = useCart();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [mode, setMode] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [when, setWhen] = useState("");
  const needsAddress = mode === "delivery" && address.trim() === "";

  const panel = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = panel.current;
    if (!open || !dialog) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (lines.length) return;
    setName("");
    setAddress("");
    setWhen("");
    setNote("");
    setMode("pickup");
  }, [lines.length]);

  const message = [
    `Hi ${site.name}! I'd like to place an order:`,
    "",
    ...lines.map((l) => `• ${l.qty} × ${l.name}: ₹${l.qty * l.price}`),
    "",
    `Total: ₹${total} (delivery charges, if any, to be confirmed)`,
    "",
    `Order type: ${mode === "pickup" ? "Pickup" : "Home delivery"}`,
    mode === "delivery" && address.trim() ? `Address: ${address.trim()}` : "",
    when.trim()
      ? `${mode === "pickup" ? "Pickup" : "Delivery"} time: ${when.trim()}`
      : "",
    name.trim() ? `Name: ${name.trim()}` : "",
    note.trim() ? `Note: ${note.trim()}` : "",
  ]
    .filter((x, i, arr) => x !== "" || (i > 0 && arr[i - 1] !== ""))
    .join("\n");

  return (
    <dialog
      ref={panel}
      aria-label="Your order"
      onCancel={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === panel.current) setOpen(false);
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-cream text-ink"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between border-b-4 border-ink bg-yolk px-5 py-4">
          <h2 className="font-display text-2xl font-black">Your order</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close order panel"
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-shell text-xl font-bold"
          >
            ×
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="font-display text-3xl font-black">
              Nothing here yet.
            </p>
            <p className="text-ink/70">
              Add something tasty from the menu and send it to us on WhatsApp.
            </p>
            <Link
              href="/menu"
              onClick={() => setOpen(false)}
              className="rounded-full bg-ink px-6 py-3 font-bold text-yolk"
            >
              Browse the menu
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
              {lines.map((l) => (
                <li key={l.id} className="flex items-center gap-2 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="break-words font-bold leading-snug">
                      {l.name}
                    </p>
                    <p className="text-sm text-ink/60">₹{l.price} each</p>
                  </div>
                  <AddButton item={l} />
                  <p className="hidden sm:block w-16 text-right font-display text-lg font-black tabular-nums">
                    ₹{l.qty * l.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => remove(l.id)}
                    aria-label={`Delete ${l.name}`}
                    className="grid size-10 shrink-0 place-items-center text-ink/80 hover:text-chilli"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>

            <div className="max-h-[62dvh] shrink-0 space-y-3 overflow-y-auto border-t-4 border-ink bg-shell px-5 py-4">
              <fieldset className="grid grid-cols-2 gap-2">
                <legend className="sr-only">Order type</legend>
                {(["pickup", "delivery"] as const).map((m) => (
                  <label
                    key={m}
                    className={`cursor-pointer has-[:focus-visible]:outline-2 rounded-xl border-2 px-3 py-2.5 text-center text-sm font-bold transition ${
                      mode === m
                        ? "border-ink bg-yolk"
                        : "border-ink/20 bg-cream hover:border-ink/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="mode"
                      value={m}
                      checked={mode === m}
                      onChange={() => setMode(m)}
                      className="sr-only"
                    />
                    {m === "pickup" ? "Pickup" : "Home delivery"}
                  </label>
                ))}
              </fieldset>
              <input
                maxLength={70}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                autoComplete="name"
                className="w-full rounded-xl border-2 border-ink/20 bg-cream px-4 py-2.5 outline-none focus:border-ink"
              />
              {mode === "delivery" && (
                <textarea
                  maxLength={250}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Delivery address *"
                  aria-label="Delivery address"
                  rows={2}
                  autoComplete="street-address"
                  className="w-full resize-none rounded-xl border-2 border-ink/20 bg-cream px-4 py-2.5 outline-none focus:border-ink"
                />
              )}
              <input
                maxLength={60}
                value={when}
                onChange={(e) => setWhen(e.target.value)}
                placeholder={
                  mode === "pickup"
                    ? "Pickup time (e.g. 8:30 PM)"
                    : "Preferred delivery time (optional)"
                }
                aria-label="Preferred time"
                className="w-full rounded-xl border-2 border-ink/20 bg-cream px-4 py-2.5 outline-none focus:border-ink"
              />
              <textarea
                maxLength={200}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Notes: spice level, less oil…"
                aria-label="Order notes"
                rows={2}
                className="w-full resize-none rounded-xl border-2 border-ink/20 bg-cream px-4 py-2.5 outline-none focus:border-ink"
              />
              <div className="flex items-baseline justify-between">
                <span className="font-bold">Total</span>
                <span className="font-display text-3xl font-black">
                  ₹{total}
                </span>
              </div>
              {needsAddress ? (
                <button
                  type="button"
                  disabled
                  className="block w-full cursor-not-allowed rounded-full bg-leaf py-3.5 text-center text-base font-bold text-white opacity-50"
                >
                  Add your address to send
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    window.open(
                      whatsappUrl(message),
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                  className="block w-full rounded-full bg-leaf py-3.5 text-center text-base font-bold text-white transition hover:brightness-110"
                >
                  Send order on WhatsApp
                </button>
              )}
              <p className="text-center text-xs text-ink/60">
                Opens WhatsApp with your order and the details above. Tap Send
                there to place your request. We’ll confirm the total and any
                delivery charge with you there.
              </p>
              <button
                type="button"
                onClick={clear}
                className="mx-auto block text-xs font-semibold text-ink/80 underline underline-offset-4 hover:text-chilli"
              >
                Clear order
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
