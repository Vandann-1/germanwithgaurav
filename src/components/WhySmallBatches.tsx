import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Lightbulb, Layers, MessageSquare, Award, ArrowRight } from "lucide-react";

const methodPillars = [
  {
    step: "01",
    title: "Understand Grammar Logically",
    icon: Lightbulb,
    description:
      "Hard concepts like der/die/das, four cases, and verb positions are broken into clear, practical rules—unlike apps that skip explanations.",
  },
  {
    step: "02",
    title: "Practice Through Live Drills",
    icon: Layers,
    description:
      "Solved live in class with licensed Netzwerk books and color-coded grammar sheets so sentence structure becomes automatic.",
  },
  {
    step: "03",
    title: "Speak in Every 5–7 Student Batch",
    icon: MessageSquare,
    description:
      "With no more than 7 learners, you never sit muted—you get 15–20 minutes of active speaking and instant pronunciation feedback daily.",
  },
  {
    step: "04",
    title: "Master Goethe Exams & Recordings",
    icon: Award,
    description:
      "Every session is recorded in HD for revision, paired with timed mock tests across Hören, Lesen, Schreiben, and Sprechen.",
  },
];

export function WhySmallBatches() {
  return (
    <section
      aria-labelledby="small-batches-heading"
      className="py-16 sm:py-20 bg-[var(--color-bg)] border-b border-[var(--color-border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-secondary)] bg-[var(--color-bg-red-soft)] border border-[var(--color-secondary)]/30 px-3.5 py-1 rounded-full">
            WHY SMALL BATCHES (5–7 LEARNERS)
          </span>
          <h2 id="small-batches-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)]">
            Why Small Batches of 5–7 Learners Deliver Real Fluency
          </h2>
          <p className="text-base text-[var(--color-text-muted)]">
            Large 25-student batches leave no room for individual speaking. Our 4-step GWG Method ensures every learner speaks clearly and masters hard grammar without confusion.
          </p>
        </div>

        {/* Classroom Highlight Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-3xl overflow-hidden">
          <div className="lg:col-span-6 relative aspect-[16/10] w-full bg-[var(--color-bg-warm)]">
            <Image
              src="/images/german-students-classroom.jpg"
              alt="Small batch of 5 to 7 German language learners practicing with Netzwerk textbooks"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--color-secondary)]">
              NO CROWDED WEBINARS
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] leading-snug">
              Every Student Speaks in Every Single 90-Minute Live Class
            </p>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              Apps teach isolated words, and big institutes lecture to 30 silent screens. At German With Gaurav, classes meet 4–5 days a week with 100+ live hours per level, licensed Netzwerk materials, and direct line-by-line feedback from Gaurav Sir.
            </p>
            <div className="pt-1">
              <Link
                href="/method"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
              >
                <span>Read The Complete GWG Teaching Method</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {methodPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.step}
                className="bg-[var(--color-bg-soft)] rounded-2xl p-6 border border-[var(--color-border)] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xl font-black text-[var(--color-secondary)]">
                    {pillar.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white border border-[var(--color-border-strong)] text-[var(--color-secondary)] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-[var(--color-text)]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
