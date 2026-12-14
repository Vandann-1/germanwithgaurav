import React from "react";
import Link from "next/link";
import { CourseDetail } from "@/data/coursesData";
import { Check, Clock, Users, ArrowRight, BookCheck } from "lucide-react";

interface CourseCardProps {
  course: CourseDetail;
}

export function CourseCard({ course }: CourseCardProps) {
  const skillsByLevel: Record<string, string[]> = {
    A1: ["Phonetics", "Nominative & Accusative", "Daily Routines", "Goethe A1 Prep"],
    A2: ["Dative Case", "Past Tense (Perfekt)", "Two-Way Prepositions", "Goethe A2 Prep"],
    B1: ["Passive Voice", "Konjunktiv II", "Professional Debates", "Goethe B1 4-Module"],
  };

  const difficultyLabel: Record<string, string> = {
    A1: "Step 1 • Simple Basics",
    A2: "Step 2 • Core Grammar",
    B1: "Step 3 • Hard Made Easy",
  };

  const ctaLabelByLevel: Record<string, string> = {
    A1: "German A1 Course Details",
    A2: "German A2 Course Details",
    B1: "German B1 Course Details",
  };

  const skills = skillsByLevel[course.level] || ["Grammar", "Speaking", "Listening", "Writing"];

  return (
    <article className="flex flex-col justify-between bg-white rounded-3xl border border-[var(--color-border)] shadow-sm hover:shadow-lg hover:border-[var(--color-secondary)] transition-all duration-300 overflow-hidden">
      <div>
        <div className="p-6 sm:p-7 bg-[var(--color-bg-soft)] border-b border-[var(--color-border)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[var(--color-secondary)] text-white">
              Level {course.level}
            </span>
            <span className="text-xs font-bold text-[var(--color-text)] bg-[var(--color-bg-warm)] px-2.5 py-1 rounded-md border border-[var(--color-border-strong)]">
              {difficultyLabel[course.level] || course.badge}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] tracking-tight">
            {course.title}
          </h3>
          <p className="text-xs font-semibold text-[var(--color-secondary)] mt-1">
            {course.subheading}
          </p>
          <p className="text-sm text-[var(--color-text-muted)] mt-3">
            {course.shortDescription}
          </p>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2.5">
              Key Learning Outcomes
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              {course.learningOutcomes.slice(0, 3).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[var(--color-secondary)] mt-1 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
              Skills Acquired
            </p>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--color-bg-soft)] text-[var(--color-text)] border border-[var(--color-border)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
            <span className="flex items-center gap-1.5 font-semibold text-[var(--color-text)]">
              <Users className="w-3.5 h-3.5 text-[var(--color-secondary)]" aria-hidden="true" />
              <span>5–7 Students / Batch</span>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-[var(--color-secondary)]" aria-hidden="true" />
              <span>{course.duration.split("(")[0].trim()}</span>
            </span>
            <span className="flex items-center gap-1 font-semibold text-[var(--color-secondary)]">
              <BookCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Netzwerk</span>
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-7 pt-0">
        <Link
          href={`/courses/${course.slug}`}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider btn-cta-primary"
        >
          <span>{ctaLabelByLevel[course.level] || `View ${course.title}`}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
