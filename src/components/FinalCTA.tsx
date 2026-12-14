"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight, CheckCircle2, MessageCircle, Calendar } from "lucide-react";

export function FinalCTA() {
  return (
    <section
      className="relative py-20 sm:py-24 bg-[var(--color-primary)] text-white overflow-hidden border-t-4 border-[var(--color-accent)]"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)]" aria-hidden="true" />
          <span>START YOUR GERMAN JOURNEY</span>
        </div>

        <h2
          id="cta-heading"
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white"
        >
          Start Your German Journey Today
        </h2>

        <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto">
          Schedule a free 1-on-1 demo consultation with Gaurav Raghuvanshi. Get a level assessment, upcoming batch timings, and a clear roadmap for study or work in Germany.
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs sm:text-sm text-neutral-200">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>Zero obligation consultation</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>Free 10-minute level assessment</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>5–7 students per batch</span>
          </li>
        </ul>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href="/book-demo"
            onClick={() => trackEvent("demo_booking", { source: "final_cta" })}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider btn-cta-primary shadow-md"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Schedule Free 1-on-1 Demo Class</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <a
            href={siteConfig.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "final_cta" })}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider bg-[var(--color-secondary)] text-white hover:bg-[var(--color-secondary-dark)] border-2 border-[var(--color-secondary)] min-h-[44px] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Gaurav Directly</span>
          </a>
        </div>

        <p className="text-xs sm:text-sm text-neutral-300 pt-1">
          Prefer a quick call? Reach us at{" "}
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
            onClick={() => trackEvent("phone_click", { location: "final_cta" })}
            className="text-[var(--color-accent)] font-mono font-bold underline underline-offset-4"
          >
            {siteConfig.contact.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
