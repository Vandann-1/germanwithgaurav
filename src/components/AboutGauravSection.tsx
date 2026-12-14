import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { QuickEnquiryForm } from "./QuickEnquiryForm";

export function AboutGauravSection() {
  return (
    <section
      className="py-16 sm:py-20 bg-[var(--color-bg-soft)] border-b border-[var(--color-border)]"
      aria-labelledby="about-gaurav-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: About Gaurav Narrative (lg: 6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-secondary)] bg-[var(--color-bg-red-soft)] border border-[var(--color-secondary)]/30 px-3.5 py-1 rounded-full">
                ABOUT GAURAV RAGHUVANSHI
              </span>
              <h2
                id="about-gaurav-heading"
                className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)] tracking-tight leading-tight"
              >
                About Gaurav Raghuvanshi (19+ Years Experience)
              </h2>
              <p className="text-base sm:text-lg font-semibold text-[var(--color-secondary)]">
                Founder &amp; Lead German Language Teacher — Pune, Maharashtra &amp; Online
              </p>
            </div>

            <p className="text-base text-[var(--color-text-muted)]">
              For over 19 years since 2005, Gaurav Sir has taught German to Indian students heading to German universities, software &amp; mechanical engineers applying for Opportunity Cards or EU Blue Cards, and nurses preparing for recognition in Germany.
            </p>

            <p className="text-base text-[var(--color-text-muted)]">
              Instead of relying on rote memorization or junior tutors, Gaurav personally leads every batch of 5–7 learners—turning complex cases, declensions, and sentence structures into clear, repeatable speaking patterns.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-[var(--color-text)]">
              <li className="flex items-start gap-2 bg-white p-3.5 rounded-xl border border-[var(--color-border)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)] mt-1 shrink-0" aria-hidden="true" />
                <span className="font-semibold">19+ Years Teaching German</span>
              </li>
              <li className="flex items-start gap-2 bg-white p-3.5 rounded-xl border border-[var(--color-border)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)] mt-1 shrink-0" aria-hidden="true" />
                <span className="font-semibold">1,499+ Learners Mentored</span>
              </li>
              <li className="flex items-start gap-2 bg-white p-3.5 rounded-xl border border-[var(--color-border)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)] mt-1 shrink-0" aria-hidden="true" />
                <span className="font-semibold">Goethe A1–B1 Exam Coaching</span>
              </li>
              <li className="flex items-start gap-2 bg-white p-3.5 rounded-xl border border-[var(--color-border)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)] mt-1 shrink-0" aria-hidden="true" />
                <span className="font-semibold">HD Recordings After Every Class</span>
              </li>
            </ul>

            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
              >
                <span>Read Gaurav Raghuvanshi&apos;s Teaching Journey</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Short High-Conversion Enquiry Form (lg: 6 cols) */}
          <div className="lg:col-span-6">
            <QuickEnquiryForm />
          </div>

        </div>
      </div>
    </section>
  );
}
