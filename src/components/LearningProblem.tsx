import React from "react";
import { BookX, Brain, MicOff, RefreshCcw, TrendingDown, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const struggles = [
  {
    icon: BookX,
    title: "Hard Cases & Articles",
    description: "Four cases (der, die, das, den, dem), adjective endings, and strict word order that make you freeze before speaking a sentence.",
  },
  {
    icon: Brain,
    title: "Forgetting Word Lists",
    description: "Memorising isolated vocabulary in apps only to forget how to connect words when talking to a real person.",
  },
  {
    icon: MicOff,
    title: "Speaking Hesitation",
    description: "Understanding simple German on screen, yet struggling when you need to form a real spoken sentence on your own.",
  },
  {
    icon: RefreshCcw,
    title: "App-Only Confusion",
    description: "Apps teach simple words and phrases, but never explain why German grammar changes — leaving you stuck after A1.",
  },
  {
    icon: TrendingDown,
    title: "Losing Momentum",
    description: "Starting strong for two weeks, then getting stuck when harder A2 and B1 grammar arrives without clear guidance.",
  },
  {
    icon: HelpCircle,
    title: "Crowded Batches",
    description: "Sitting muted in 25+ student classes where you never get a chance to speak or get personal pronunciation correction.",
  },
];

export function LearningProblem() {
  return (
    <section className="py-16 sm:py-24 bg-[#fff9e6] border-b border-[#fde68a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#dc2626] bg-[#fef2f2] border border-[#fecaca] px-3 py-1 rounded-full">
            SIMPLE TO HARD GERMAN
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            Why German Feels Hard — And How We Make It Simple
          </h2>
          <p className="text-base sm:text-lg text-[#4b5563] leading-relaxed">
            Simple greetings are easy at the start. The real challenge begins when cases, verb positions, and real conversations start — and that is exactly what Gaurav Sir simplifies.
          </p>
        </div>

        {/* Struggle Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {struggles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#fde68a] shadow-xs hover:border-[#dc2626] hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#dc2626] flex items-center justify-center mb-4 group-hover:bg-[#dc2626] group-hover:text-[#ffcc00] transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#111111] mb-2">{item.title}</h3>
                <p className="text-sm text-[#4b5563] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* The Transition Callout Card */}
        <div className="mt-12 max-w-3xl mx-auto bg-white border-2 border-[#dc2626] rounded-2xl p-8 sm:p-10 shadow-md text-center">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#92400e] bg-[#fef9c3] px-3 py-1 rounded-full mb-3">
            The GWG Difference
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
            Simple Foundations. Hard Grammar Made Crystal Clear.
          </h3>
          <p className="text-base sm:text-lg text-[#4b5563] mt-3 leading-relaxed max-w-xl mx-auto">
            With clear grammar logic, live speaking practice every class, and small batches of just 5 to 7 students, you progress smoothly from A1 to B1/B2.
          </p>
          <div className="mt-6">
            <Link
              href="/method"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#dc2626] text-white font-bold text-xs tracking-wider uppercase hover:bg-[#b91c1c] transition-colors shadow-sm"
            >
              <span>See How The GWG Method Works</span>
              <ArrowRight className="w-4 h-4 text-[#ffcc00]" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
