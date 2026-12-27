"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { nav, site } from "@/lib/site";

export function Navbar() {
  const path = usePathname();
  const { count, total, setOpen } = useCart();
  const [expanded, toggle] = useState(false);
  useEffect(() => toggle(false), [path]);
  return (
    <header
      className="sticky top-0 z-50 border-b-2 border-ink bg-ink text-white"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <nav
        aria-label="Main"
        className="wrap flex h-[68px] items-center justify-between gap-2 lg:h-[80px]"
      >
        <Link
          href="/"
          onClick={() => toggle(false)}
          className="brand text-yolk flex items-center gap-2.5"
        >
          <Image
            src="/logo.png"
            alt=""
            width={64}
            height={64}
            priority
            className="size-13 shrink-0 rounded-full lg:size-16"
          />
          {site.name}
        </Link>
        <div
          id="mobile-menu"
          className={
            (expanded ? "flex" : "hidden") +
            " absolute inset-x-0 top-full max-h-[75dvh] flex-col gap-4 overflow-auto border-b-2 border-ink bg-ink text-white p-6 font-bold lg:static lg:flex lg:flex-row lg:gap-4 xl:gap-7 lg:overflow-visible lg:border-0 lg:p-0 lg:text-sm"
          }
        >
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={
                path === l.href ||
                (l.href === "/menu" && path.startsWith("/menu/"))
                  ? "page"
                  : undefined
              }
              className="hover:text-yolk aria-[current=page]:underline decoration-yolk decoration-[3px] underline-offset-8"
              onClick={() => toggle(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            className="cart-btn"
            onClick={() => {
              toggle(false);
              setOpen(true);
            }}
            aria-label={`Open cart, ${count} items, ₹${total}`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M4 8h16l1 13H3zM8 10V7a4 4 0 1 1 8 0v3" />
            </svg>
            <span className="hidden sm:inline">
              {count ? "₹" + total : "Cart"}
            </span>
            <span className="rounded-full bg-ink px-2 text-xs leading-6 text-yolk">
              {count}
            </span>
          </button>
          <button
            aria-label="Toggle navigation"
            aria-expanded={expanded}
            aria-controls="mobile-menu"
            onClick={() => toggle(!expanded)}
            className="size-10 text-2xl lg:hidden"
          >
            {expanded ? "×" : "☰"}
          </button>
        </div>
      </nav>
    </header>
  );
}
