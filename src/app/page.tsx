import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { faqsData } from "@/data/faqData";
import { coursesData } from "@/data/coursesData";
import { Hero } from "@/components/Hero";
import { AudienceSection } from "@/components/AudienceSection";
import { CourseGrid } from "@/components/CourseGrid";
import { WhySmallBatches } from "@/components/WhySmallBatches";
import { AboutGauravSection } from "@/components/AboutGauravSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTA } from "@/components/FinalCTA";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Online German Classes A1–B1 | German With Gaurav",
  description:
    "Online German courses A1, A2, B1 for students, engineers & nurses. Small batches of 5–7 with 19+ years' experience in India. Book a free demo.",
  alternates: {
    canonical: "https://germanwithgaurav.com",
  },
  openGraph: {
    title: "Online German Classes A1–B1 | German With Gaurav",
    description:
      "Online German courses A1, A2, B1 for students, engineers & nurses. Small batches of 5–7 with 19+ years' experience in India. Book a free demo.",
    url: "https://germanwithgaurav.com",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "German With Gaurav - Online German Classes A1 to B1",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online German Classes A1–B1 | German With Gaurav",
    description:
      "Online German courses A1, A2, B1 for students, engineers & nurses. Small batches of 5–7 with 19+ years' experience in India. Book a free demo.",
    images: [siteConfig.ogImage],
  },
};

export default function HomePage() {
  const homepageFaqs = faqsData.slice(0, 8);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://germanwithgaurav.com/#website",
        url: "https://germanwithgaurav.com",
        name: "German With Gaurav",
        description: siteConfig.description,
        publisher: {
          "@id": "https://germanwithgaurav.com/#organization",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": "https://germanwithgaurav.com/#organization",
        name: "German With Gaurav",
        legalName: siteConfig.legalName,
        url: "https://germanwithgaurav.com",
        image: siteConfig.ogImage,
        logo: {
          "@type": "ImageObject",
          url: "https://germanwithgaurav.com/logo.png",
          caption: "German With Gaurav Logo",
        },
        founder: {
          "@id": "https://germanwithgaurav.com/#gaurav-raghuvanshi",
        },
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        areaServed: [
          { "@type": "State", name: "Maharashtra" },
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Pune" },
          { "@type": "Country", name: "India" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.address.street,
          addressLocality: siteConfig.contact.address.city,
          addressRegion: siteConfig.contact.address.state,
          postalCode: siteConfig.contact.address.postalCode,
          addressCountry: siteConfig.contact.address.country,
        },
        sameAs: [
          siteConfig.social.instagram,
          siteConfig.social.youtube,
          siteConfig.social.linkedin,
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: siteConfig.ratings.averageRating,
          reviewCount: siteConfig.ratings.reviewCount,
          bestRating: "5",
          worstRating: "1",
        },
      },
      {
        "@type": "Person",
        "@id": "https://germanwithgaurav.com/#gaurav-raghuvanshi",
        name: "Gaurav Raghuvanshi",
        jobTitle: "German Language Teacher & Founder",
        worksFor: {
          "@id": "https://germanwithgaurav.com/#organization",
        },
        description: siteConfig.founder.bio,
        url: "https://germanwithgaurav.com/about",
        image: siteConfig.founder.image,
        sameAs: [
          siteConfig.social.instagram,
          siteConfig.social.youtube,
          siteConfig.social.linkedin,
        ],
        knowsAbout: [
          "German Language Teaching",
          "CEFR Curriculum A1 A2 B1",
          "Goethe-Zertifikat Exam Preparation",
          "German for Study Abroad, Engineers & Healthcare Professionals",
        ],
      },
      ...coursesData.map((course) => ({
        "@type": "Course",
        "@id": `https://germanwithgaurav.com/courses/${course.slug}#course`,
        name: course.title,
        description: course.shortDescription,
        url: `https://germanwithgaurav.com/courses/${course.slug}`,
        provider: {
          "@id": "https://germanwithgaurav.com/#organization",
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: course.duration,
          maximumAttendeeCapacity: 7,
          instructor: {
            "@id": "https://germanwithgaurav.com/#gaurav-raghuvanshi",
          },
        },
      })),
      {
        "@type": "FAQPage",
        mainEntity: homepageFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${faq.directAnswer} ${faq.detailedAnswer}`,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://germanwithgaurav.com",
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Who It Is For (Students, Engineers, Healthcare) */}
      <AudienceSection />

      {/* 3. Courses A1, A2, B1 */}
      <CourseGrid />

      {/* 4. Why Small Batches (5–7 Learners) & Method */}
      <WhySmallBatches />

      {/* 5. About Gaurav + Quick Enquiry Form */}
      <AboutGauravSection />

      {/* 6. Student Results & Verified Google Testimonials */}
      <TestimonialsSection />

      {/* 7. FAQ (8 Real Student Questions) */}
      <section
        className="py-16 sm:py-20 bg-[var(--color-bg-soft)] border-b border-[var(--color-border)]"
        aria-labelledby="home-faq-heading"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-secondary)] bg-[var(--color-bg-red-soft)] border border-[var(--color-secondary)]/30 px-3.5 py-1 rounded-full">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2
              id="home-faq-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)] tracking-tight"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-base text-[var(--color-text-muted)]">
              Clear answers on course hours, batch sizes, fees, Goethe exams, and free demo sessions.
            </p>
          </div>

          <FAQAccordion faqs={homepageFaqs} headingLevel="h3" />

          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider btn-cta-primary shadow-xs"
            >
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span>View All German Course FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <FinalCTA />
    </>
  );
}
