import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { blogArticles } from "@/data/blogData";
import { BlogHubClient } from "@/components/BlogHubClient";
import { FinalCTA } from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "German Learning Blog & Exam Tips | German With Gaurav",
  description:
    "Practical guides on German A1–B1 courses, Goethe vs telc exams, study in Germany documents, and nursing B2 requirements. Book a free demo today.",
  alternates: {
    canonical: "https://germanwithgaurav.com/blog",
  },
  openGraph: {
    title: "German Learning Blog & Exam Tips | German With Gaurav",
    description:
      "Practical guides on German A1–B1 courses, Goethe vs telc exams, study in Germany documents, and nursing B2 requirements. Book a free demo.",
    url: "https://germanwithgaurav.com/blog",
    type: "website",
    images: [
      {
        url: "https://germanwithgaurav.com/images/official-gwg-banner.jpg",
        width: 1200,
        height: 630,
        alt: "German Learning Blog - German With Gaurav",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "German Learning Blog & Exam Tips | German With Gaurav",
    description:
      "Practical guides on German A1–B1 courses, Goethe vs telc exams, study in Germany documents, and nursing B2 requirements. Book a free demo.",
    images: ["https://germanwithgaurav.com/images/official-gwg-banner.jpg"],
  },
};

export default function BlogHubPage() {
  return (
    <>
      {/* Top Banner Hero (Exact Match with Live Reference) */}
      <section className="bg-white pt-4 sm:pt-6 pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[190px] sm:min-h-[240px] md:min-h-[270px] flex items-center justify-center text-center shadow-xs border border-slate-200/60 bg-slate-100">
            {/* Panoramic Study Desk Background Image */}
            <Image
              src="/images/blog/blog-banner.png"
              alt="German Learning Blog Desk Banner"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />

            {/* Subtle Overlay to ensure crisp typography while preserving desk scenery */}
            <div className="absolute inset-0 bg-white/20"></div>

            {/* Banner Text Content */}
            <div className="relative z-10 max-w-3xl mx-auto px-4 py-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tight">
                Blog
              </h1>
              <p className="text-sm sm:text-base md:text-lg font-bold text-[#dc2626] mt-2 sm:mt-3 leading-snug">
                Master German with Expert Tips, Exam Guides &amp; Language Insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Blog Hub: Category Filter, 2-Column Cards Grid & Sidebar */}
      <section className="py-8 sm:py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogHubClient articles={blogArticles} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
