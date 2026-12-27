"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

function send(name: string, path: string) {
  const analytics = window as Window & {
    gtag?: (
      type: "event",
      name: string,
      fields: { page_location: string },
    ) => void;
  };
  analytics.gtag?.("event", name, { page_location: location.origin + path });
}

export function ContactEvents() {
  const path = usePathname();
  const previous = useRef(path);
  // The initial gtag configuration covers the first page load. Track Next.js
  // navigation here because automatic history and outbound capture are off.
  useEffect(() => {
    if (previous.current === path) return;
    previous.current = path;
    send("page_view", path);
  }, [path]);

  useEffect(() => {
    function track(event: MouseEvent) {
      const anchor =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor) return;
      const action =
        anchor.hostname === "wa.me"
          ? "whatsapp_click"
          : anchor.protocol === "tel:"
            ? "phone_click"
            : anchor.href === site.directionsUrl
              ? "directions_click"
              : anchor.href === site.reviewUrl
                ? "review_link_click"
                : anchor.href === site.readReviewsUrl
                  ? "read_reviews_click"
                  : null;
      if (!action) return;
      // Never include the WhatsApp message, phone number or cart in these events.
      send(action, location.pathname);
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, []);
  return null;
}
