"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

export function ContactEvents() {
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
                : null;
      if (!action) return;
      // Never include the WhatsApp message, phone number or cart in these events.
      const analytics = window as Window & {
        gtag?: (type: "event", name: string) => void;
      };
      analytics.gtag?.("event", action);
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, []);
  return null;
}
