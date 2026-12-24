import { site } from "@/lib/site";

// Floating chat button for larger screens (phones use the bottom bar instead).
export function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Egg Press on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full border-2 border-ink bg-leaf p-4 text-sm font-bold text-white shadow-[2px_2px_0_0_var(--color-ink)] transition hover:-translate-y-1 lg:flex"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-5A8 8 0 1 1 21 12Z" />
      </svg>
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
}
