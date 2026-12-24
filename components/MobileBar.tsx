"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { site } from "@/lib/site";

const item =
  "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-bold";

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// Bottom navigation for phones: Menu, Cart, WhatsApp, Directions.
export function MobileBar() {
  const pathname = usePathname();
  const { count, total, setOpen } = useCart();
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t-4 border-ink bg-yolk pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <Link
        href="/menu"
        className={`${item} ${pathname === "/menu" ? "bg-ink text-yolk" : "text-ink"}`}
      >
        <Icon d="M4 6h16M4 12h16M4 18h10" />
        Menu
      </Link>
      <button type="button" onClick={() => setOpen(true)} className={`${item} relative text-ink`}>
        <Icon d="M6 6h15l-1.5 9h-12zM6 6 5 3H2M9 20h.01M18 20h.01" />
        {count > 0 ? `Cart ₹${total}` : "Cart"}
        {count > 0 && (
          <span className="absolute right-[22%] top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] text-yolk">
            {count}
          </span>
        )}
      </button>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} text-ink`}
      >
        <Icon d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-5A8 8 0 1 1 21 12Z" />
        WhatsApp
      </a>
      <a
        href={site.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} text-ink`}
      >
        <Icon d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
        Directions
      </a>
    </nav>
  );
}
