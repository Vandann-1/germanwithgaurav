import React from "react";
import Link from "next/link";
import { GraduationCap, Cpu, Stethoscope, ArrowRight } from "lucide-react";

const audiences = [
  {
    icon: GraduationCap,
    title: "Students (Higher Education Abroad)",
    description:
      "Prepare for public German universities, APS documentation, Studienkolleg, and working-student (Werkstudent) part-time jobs with solid A1–B1 fluency.",
    href: "/learning-paths/study-in-germany",
    linkLabel: "Explore Study in Germany German Roadmap",
  },
  {
    icon: Cpu,
    title: "Engineers & IT Professionals",
    description:
      "Build workplace German for Opportunity Card (Chancenkarte), EU Blue Card, technical interviews, and German MNCs in Mumbai, Pune, and across Germany.",
    href: "/learning-paths/professional-german",
    linkLabel: "Explore Professional German for Engineers",
  },
  {
    icon: Stethoscope,
    title: "Healthcare Professionals (Nurses & Doctors)",
    description:
      "Build the structured A1–B1 grammar foundation needed before B2 medical recognition (Anerkennung) and clinical communication in Germany.",
    href: "/blog/german-for-nurses-b2-requirement-explained",
    linkLabel: "Read German for Nurses B2 Requirement Guide",
  },
];

export function AudienceSection() {
  return (
    <section
      aria-labelledby="audience-heading"
      className="py-16 sm:py-20 bg-[var(--color-bg)] border-b border-[var(--color-border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-secondary)] bg-[var(--color-bg-red-soft)] border border-[var(--color-secondary)]/30 px-3.5 py-1 rounded-full">
            WHO IT IS FOR
          </span>
          <h2 id="audience-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)]">
            Who Our Online German Courses Are Built For
          </h2>
          <p className="text-base text-[var(--color-text-muted)]">
            Focused live batches for learners across Mumbai, Pune, all of India, and Indians abroad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {audiences.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex flex-col justify-between bg-[var(--color-bg-soft)] rounded-2xl p-6 sm:p-7 border border-[var(--color-border)] hover:border-[var(--color-secondary)] transition-colors"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-red-soft)] border border-[var(--color-secondary)]/30 text-[var(--color-secondary)] flex items-center justify-center">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[var(--color-border)]">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
