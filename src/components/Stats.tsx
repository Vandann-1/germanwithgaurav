import React from "react";
import { statisticsData, StatItem } from "@/data/statsData";

interface StatsProps {
  items?: StatItem[];
  variant?: "dark" | "light";
  className?: string;
}

export function Stats({ items = statisticsData.slice(0, 4), variant = "dark", className = "" }: StatsProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={`py-12 sm:py-16 ${
        isDark
          ? "bg-gradient-to-r from-[#991b1b] via-[#b91c1c] to-[#991b1b] text-white border-y-2 border-[#ffcc00]"
          : "bg-[#fef9c3]/60 text-[#111111] border-y border-[#fde68a]"
      } ${className}`}
      aria-label="Academy Statistics and Achievements"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {items.map((stat) => (
            <div
              key={stat.id}
              className={`flex flex-col items-center text-center p-4 sm:p-6 rounded-2xl ${
                isDark
                  ? "bg-black/20 border border-[#ffcc00]/30"
                  : "bg-white border border-[#fde68a] shadow-2xs"
              }`}
            >
              <span
                className={`text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight ${
                  isDark ? "text-[#ffcc00]" : "text-[#dc2626]"
                }`}
              >
                {stat.value}
              </span>
              <span
                className={`text-xs sm:text-sm font-bold uppercase tracking-wider mt-2 ${
                  isDark ? "text-white" : "text-[#111111]"
                }`}
              >
                {stat.label}
              </span>
              <p
                className={`text-xs mt-1.5 max-w-xs ${
                  isDark ? "text-white/80" : "text-[#4b5563]"
                }`}
              >
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
