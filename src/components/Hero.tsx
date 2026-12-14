"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  CheckCircle2,
  MessageCircle,
  GraduationCap,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { trackEvent } from "@/lib/analytics";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[var(--color-bg-soft)] py-12 sm:py-16 lg:py-20 border-b border-[var(--color-border)]"
    >
      {/* Subtle Faded Classroom Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <Image
          src="/images/german-students-classroom.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-[0.09] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7ee]/90 via-[#faf7ee]/85 to-[#faf7ee]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Centered Eyebrow & Single H1 */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2.5 bg-[var(--color-bg-warm)] border border-[var(--color-border-strong)] px-4 py-1.5 rounded-full">
            <div className="german-tricolor-bar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--color-text)]">
              LIVE ONLINE GERMAN ACADEMY • INDIA &amp; ABROAD
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[var(--color-text)] tracking-tight leading-[1.15] max-w-4xl mx-auto"
          >
            Learn German Online – A1, A2 &amp; B1 Courses for{" "}
            <span className="text-[var(--color-secondary)]">
              Students, Engineers &amp; Healthcare Professionals
            </span>
          </h1>
        </div>

        {/* 2-Column Hero: Gaurav Sir Photo Left + Rating, Benefit & Dual CTAs Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
          {/* Left Column: Gaurav Sir Portrait */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[325px]">
              <div
                className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[var(--color-accent)] via-[var(--color-secondary)] to-[var(--color-accent)] opacity-90"
                aria-hidden="true"
              />
              <div className="relative rounded-3xl overflow-hidden bg-white border-4 border-white shadow-xl">
                <div className="relative aspect-[4/5] w-full bg-[var(--color-bg-warm)]">
                  <Image
                    src={siteConfig.founder.image}
                    alt="Gaurav Raghuvanshi, German language teacher with 19+ years experience"
                    fill
                    priority
                    sizes="(max-width: 768px) 300px, 340px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-10 text-white">
                    <p className="text-sm font-extrabold tracking-tight text-white">
                      {siteConfig.founder.name}
                    </p>
                    <p className="text-xs font-bold text-[var(--color-accent)] uppercase tracking-wider">
                      19+ Years Teaching German
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Rating, One-Line Benefit, Trust Points & Dual CTAs */}
          <div className="md:col-span-7 text-center md:text-left space-y-5">
            {/* 5 Gold Stars + Verified Rating */}
            <div className="inline-flex flex-wrap items-center justify-center md:justify-start gap-2.5 bg-white border border-[var(--color-border-strong)] px-4 py-2 rounded-full shadow-xs">
              <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-[var(--color-accent)] fill-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-bold text-[var(--color-text)]">
                5.0 Rating from 158 Google Reviews
              </span>
            </div>

            {/* Clear One-Line Benefit */}
            <p className="text-lg sm:text-xl text-[var(--color-text)] leading-relaxed max-w-xl mx-auto md:mx-0">
              Master simple daily German to complex grammar &amp; Goethe exams in{" "}
              <strong>small live batches of 5–7 learners</strong>—never crowded 25-student webinars.
            </p>

            {/* 3 Core Trust Points */}
            <ul className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-sm font-semibold text-[var(--color-text-muted)]">
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)] shrink-0" aria-hidden="true" />
                <span>19+ Years Experience</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)] shrink-0" aria-hidden="true" />
                <span>5–7 Learners / Batch</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)] shrink-0" aria-hidden="true" />
                <span>A1 – B1 Live &amp; Interactive</span>
              </li>
            </ul>

            {/* 2 Primary Conversion Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3.5 pt-1">
              <Link
                href="/book-demo"
                onClick={() => trackEvent("demo_booking", { source: "hero_primary_cta" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-extrabold text-sm tracking-wide uppercase btn-cta-primary shadow-md"
              >
                <span>Book Free Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "hero_secondary_cta" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm tracking-wide uppercase btn-cta-secondary shadow-xs"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Compact Level Bar (A1, A2, B1 & Batch Notice) */}
        <div className="max-w-4xl mx-auto pt-2">
          <div className="bg-[var(--color-secondary-dark)] rounded-2xl p-4 sm:p-5 shadow-md border-2 border-[var(--color-accent)] text-white">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-3.5 border-b border-white/20">
              <div className="text-center sm:text-left">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--color-accent)]">
                  ONLINE GERMAN CLASSES (MAHARASHTRA, ALL INDIA &amp; ABROAD)
                </p>
                <p className="text-sm font-medium text-white/95">
                  Choose your CEFR level or inspect upcoming batch timings
                </p>
              </div>

              <button
                type="button"
                data-open-batch-poster
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold btn-cta-primary shrink-0 cursor-pointer"
                aria-label="Open Upcoming German Batch Notice Poster"
              >
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>View Batch Notice</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3.5 text-center">
              <Link
                href="/courses/a1"
                className="group flex flex-col items-center justify-center min-h-[56px] p-3 rounded-xl border border-white/40 bg-white/10 hover:bg-[var(--color-accent)] hover:text-[var(--color-primary)] hover:border-[var(--color-accent)] transition-all"
              >
                <span className="font-black text-lg tracking-tight">A1 Beginner German</span>
                <span className="text-xs font-bold text-[#fef08a] group-hover:text-[var(--color-secondary-dark)]">
                  Simple Foundation &amp; Spouse Visa
                </span>
              </Link>

              <Link
                href="/courses/a2"
                className="group flex flex-col items-center justify-center min-h-[56px] p-3 rounded-xl border border-white/40 bg-white/10 hover:bg-[var(--color-accent)] hover:text-[var(--color-primary)] hover:border-[var(--color-accent)] transition-all"
              >
                <span className="font-black text-lg tracking-tight">A2 Elementary German</span>
                <span className="text-xs font-bold text-[#fef08a] group-hover:text-[var(--color-secondary-dark)]">
                  Cases, Past Tense &amp; Speaking
                </span>
              </Link>

              <Link
                href="/courses/b1"
                className="group flex flex-col items-center justify-center min-h-[56px] p-3 rounded-xl border border-white/40 bg-white/10 hover:bg-[var(--color-accent)] hover:text-[var(--color-primary)] hover:border-[var(--color-accent)] transition-all"
              >
                <span className="font-black text-lg tracking-tight">B1 Intermediate German</span>
                <span className="text-xs font-bold text-[#fef08a] group-hover:text-[var(--color-secondary-dark)]">
                  Hard Grammar &amp; Career Fluency
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
