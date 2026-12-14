import React from "react";
import { testimonialsData } from "@/data/testimonialsData";
import { Star, CheckCircle, ShieldCheck } from "lucide-react";

export function TestimonialsSection() {
  return (
    <section
      className="py-16 sm:py-20 bg-[var(--color-bg)] border-b border-[var(--color-border)]"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-secondary)] bg-[var(--color-bg-red-soft)] border border-[var(--color-secondary)]/30 px-3.5 py-1 rounded-full">
            STUDENT RESULTS &amp; REVIEWS
          </span>
          <h2 id="testimonials-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)] tracking-tight">
            Student Results &amp; Verified Google Reviews
          </h2>
          <p className="text-base text-[var(--color-text-muted)]">
            Authentic feedback from students, engineers, and working professionals who learned German with Gaurav Raghuvanshi.
          </p>
          <div className="pt-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-bg-soft)] border border-[var(--color-border-strong)] text-xs font-bold text-[var(--color-text)]">
            <span className="flex text-[var(--color-accent)]" aria-hidden="true">★★★★★</span>
            <span>Rated 5.0 / 5.0 on Google Reviews (158 Reviews)</span>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonialsData.map((review) => (
            <article
              key={review.id}
              className="bg-[var(--color-bg-soft)] rounded-2xl p-6 sm:p-7 border border-[var(--color-border)] flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-[var(--color-accent)] fill-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[var(--color-secondary)] bg-white px-2.5 py-0.5 rounded border border-[var(--color-border)]">
                    {review.courseTaken}
                  </span>
                </div>

                {review.highlight && (
                  <p className="text-sm font-bold text-[var(--color-text)] leading-snug">
                    &ldquo;{review.highlight}&rdquo;
                  </p>
                )}

                <p className="text-sm text-[var(--color-text-muted)] italic">
                  &ldquo;{review.reviewText}&rdquo;
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[var(--color-border)] flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">{review.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{review.role}</p>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-[var(--color-secondary)]">
                  <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Google Review</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Verification & Placeholder Note */}
        <div className="mt-10 text-center space-y-2 text-xs text-[var(--color-text-muted)]">
          <p className="inline-flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[var(--color-secondary)]" aria-hidden="true" />
            <span>Genuine student submissions from Google Reviews.</span>
          </p>
          <p className="text-[11px]">
            [PLACEHOLDER: Add verified Goethe-Zertifikat pass certificates or additional video testimonials here]
          </p>
        </div>

      </div>
    </section>
  );
}
