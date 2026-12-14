"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsApp() {
  return (
    <a
      href={siteConfig.contact.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("whatsapp_click", {
          location: "floating_button",
        })
      }
      aria-label="Chat on WhatsApp with Gaurav about German courses"
      className="fixed bottom-5 right-5 z-[120] inline-flex items-center gap-2.5 px-4 py-3 min-h-[48px] rounded-full bg-[var(--color-accent)] text-[var(--color-primary)] border-2 border-[var(--color-primary)] font-extrabold text-xs sm:text-sm shadow-xl hover:bg-[var(--color-accent-hover)] hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="w-5 h-5 text-[var(--color-secondary)] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
