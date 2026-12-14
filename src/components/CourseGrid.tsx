import React from "react";
import { coursesData } from "@/data/coursesData";
import { CourseCard } from "./CourseCard";

interface CourseGridProps {
  showHeading?: boolean;
  heading?: string;
  subheading?: string;
}

export function CourseGrid({
  showHeading = true,
  heading = "Online German Courses: A1, A2 & B1",
  subheading = "Progress from simple beginner German in A1 to complex grammar, workplace speaking, and Goethe exam readiness in A2 and B1.",
}: CourseGridProps) {
  return (
    <section
      className="py-16 sm:py-20 bg-[var(--color-bg-soft)] border-b border-[var(--color-border)]"
      aria-labelledby="courses-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-secondary)] bg-[var(--color-bg-red-soft)] border border-[var(--color-secondary)]/30 px-3.5 py-1 rounded-full">
              CEFR STRUCTURED COURSES
            </span>
            <h2 id="courses-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)] tracking-tight">
              {heading}
            </h2>
            <p className="text-base text-[var(--color-text-muted)]">
              {subheading}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
