import React from "react";
import { Lightbulb, Layers, MessageSquare, Award, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    step: "01",
    title: "Understand",
    subtitle: "Simple Grammar Logic",
    icon: Lightbulb,
    description:
      "We break down hard German grammar rules into clear, easy patterns using real-life examples instead of confusing textbook jargon.",
  },
  {
    step: "02",
    title: "Practice",
    subtitle: "In-Class Repetition",
    icon: Layers,
    description:
      "Cases, articles (der/die/das), and sentence order are solved live in class through repetition until they feel natural.",
  },
  {
    step: "03",
    title: "Speak",
    subtitle: "Every Student Speaks",
    icon: MessageSquare,
    description:
      "With strictly 5 to 7 students per batch, every learner speaks German in every single session through real dialogues and roleplays.",
  },
  {
    step: "04",
    title: "Master",
    subtitle: "Goethe Exam Success",
    icon: Award,
    description:
      "All live classes are recorded in HD for revision, and Gaurav Sir gives line-by-line feedback on homework and Goethe mock exams.",
  },
];

export function TeachingMethod() {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-[#fde68a]" aria-labelledby="method-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#dc2626] bg-[#fef2f2] border border-[#fecaca] px-3 py-1 rounded-full">
            STEP-BY-STEP FRAMEWORK
          </span>
          <h2 id="method-heading" className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            THE GWG METHOD
          </h2>
          <p className="text-base sm:text-lg text-[#4b5563] leading-relaxed">
            A proven 4-stage teaching system refined over 19+ years to take you from simple words to confident fluency.
          </p>
        </div>

        {/* Desktop 4-Step Linear Flow & Mobile Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-[#fffdf7] rounded-2xl p-6 sm:p-7 border border-[#fde68a] hover:border-[#dc2626] hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-2xl font-black text-[#eab308] group-hover:text-[#dc2626] transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#fef9c3] border border-[#facc15] text-[#dc2626] flex items-center justify-center shadow-2xs group-hover:scale-105 group-hover:bg-[#dc2626] group-hover:text-[#ffcc00] group-hover:border-[#dc2626] transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#111111] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#dc2626] mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Step Indicator */}
                <div className="pt-4 mt-6 border-t border-[#fde68a]/80 flex items-center justify-between text-[11px] font-semibold text-[#6b7280]">
                  <span>Stage {item.step} of 04</span>
                  {idx < 3 ? (
                    <span className="hidden lg:inline text-[#dc2626] font-bold">→ Next</span>
                  ) : (
                    <span className="text-[#92400e] bg-[#fef08a] px-2 py-0.5 rounded font-bold">✓ Fluency</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Educational Callout Link to /method */}
        <div className="mt-12 text-center">
          <Link
            href="/method"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#dc2626] hover:text-[#111111] transition-colors"
          >
            <span>Read The Complete GWG Methodology Guide</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
