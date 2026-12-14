"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { trackEvent } from "@/lib/analytics";
import { InstagramIcon, YoutubeIcon, LinkedinIcon } from "./SocialIcons";
import { Phone, Mail, ArrowUpRight, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[var(--color-bg-soft)] text-[var(--color-text-muted)] border-t-4 border-[var(--color-secondary)]"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Website Footer Navigation and Contact Information
      </h2>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 items-start">
          
          {/* Column 1: Brand & Contact */}
          <div className="space-y-4">
            <Link href="/" className="inline-block" aria-label="German With Gaurav Home">
              <Image
                src="/logo.png"
                alt="German With Gaurav Logo"
                width={150}
                height={42}
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-[var(--color-text-muted)]">
              Online German courses (A1–B1) led by Gaurav Raghuvanshi. Small 5–7 learner batches for students, engineers, and healthcare professionals across India and abroad.
            </p>

            <div className="space-y-2 text-xs sm:text-sm pt-1">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--color-secondary)] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  onClick={() => trackEvent("phone_click", { location: "footer" })}
                  className="hover:text-[var(--color-secondary)] font-mono font-semibold text-[var(--color-text)] transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[var(--color-secondary)] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[var(--color-secondary)] font-medium text-[var(--color-text)] transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>

            {/* Social & Profile Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-white hover:bg-[var(--color-secondary)] text-[var(--color-text)] hover:text-white flex items-center justify-center transition-colors border border-[var(--color-border)]"
                aria-label="Follow German With Gaurav on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-white hover:bg-[var(--color-secondary)] text-[var(--color-text)] hover:text-white flex items-center justify-center transition-colors border border-[var(--color-border)]"
                aria-label="Watch German With Gaurav on YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-white hover:bg-[var(--color-secondary)] text-[var(--color-text)] hover:text-white flex items-center justify-center transition-colors border border-[var(--color-border)]"
                aria-label="Connect with German With Gaurav on LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg bg-white hover:bg-[var(--color-secondary)] text-xs font-bold text-[var(--color-text)] hover:text-white transition-colors border border-[var(--color-border)]"
                aria-label="Google Business Profile [PLACEHOLDER]"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Google Profile</span>
              </a>
            </div>
          </div>

          {/* Column 2: Courses */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[var(--color-text)]">
              German Courses
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/courses/a1" className="hover:text-[var(--color-secondary)] transition-colors flex items-center justify-between py-1">
                  <span>A1 German Beginner Course</span>
                  <span className="text-xs font-bold text-[var(--color-secondary)] bg-white px-2 py-0.5 rounded border border-[var(--color-border)]">A1</span>
                </Link>
              </li>
              <li>
                <Link href="/courses/a2" className="hover:text-[var(--color-secondary)] transition-colors flex items-center justify-between py-1">
                  <span>A2 German Elementary Course</span>
                  <span className="text-xs font-bold text-[var(--color-secondary)] bg-white px-2 py-0.5 rounded border border-[var(--color-border)]">A2</span>
                </Link>
              </li>
              <li>
                <Link href="/courses/b1" className="hover:text-[var(--color-secondary)] transition-colors flex items-center justify-between py-1">
                  <span>B1 German Intermediate Course</span>
                  <span className="text-xs font-bold text-[var(--color-secondary)] bg-white px-2 py-0.5 rounded border border-[var(--color-border)]">B1</span>
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-[var(--color-secondary)] font-semibold transition-colors inline-flex items-center gap-1 text-[var(--color-text)] py-1">
                  <span>Compare All German Courses</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-secondary)]" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/learning-paths" className="hover:text-[var(--color-secondary)] transition-colors inline-block py-1">
                  Goal-Driven German Learning Paths
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Guides & Resources */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[var(--color-text)]">
              Guides &amp; Academy
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[var(--color-secondary)] transition-colors inline-block py-1">
                  About Instructor Gaurav Raghuvanshi
                </Link>
              </li>
              <li>
                <Link href="/method" className="hover:text-[var(--color-secondary)] transition-colors inline-block py-1">
                  The GWG Small-Batch Method
                </Link>
              </li>
              <li>
                <Link href="/learn-german" className="hover:text-[var(--color-secondary)] transition-colors inline-block py-1">
                  CEFR German Levels Roadmap (A1–C2)
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[var(--color-secondary)] transition-colors inline-block py-1">
                  German Study Resources Hub
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[var(--color-secondary)] transition-colors inline-block py-1">
                  German Exam &amp; Career Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[var(--color-secondary)] transition-colors inline-block py-1">
                  German Course FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect & Policies */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[var(--color-text)]">
              Enquiry &amp; Policies
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/book-demo"
                  onClick={() => trackEvent("demo_booking", { source: "footer" })}
                  className="text-[var(--color-secondary)] hover:text-[var(--color-primary)] font-bold transition-colors inline-flex items-center gap-1 py-1"
                >
                  <span>Schedule Free 1-on-1 Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
                  className="text-[var(--color-text)] hover:text-[var(--color-secondary)] font-bold transition-colors inline-flex items-center gap-1 py-1"
                >
                  <span>WhatsApp Course Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-secondary)] transition-colors inline-block py-1">
                  Contact German With Gaurav
                </Link>
              </li>
              <li className="pt-2 border-t border-[var(--color-border)]">
                <Link href="/privacy-policy" className="hover:text-[var(--color-secondary)] text-xs transition-colors inline-block py-0.5">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[var(--color-secondary)] text-xs transition-colors inline-block py-0.5">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[var(--color-secondary)] text-xs transition-colors inline-block py-0.5">
                  Refund &amp; Batch Transfer Policy
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="hover:text-[var(--color-secondary)] text-xs transition-colors inline-block py-0.5">
                  HTML Site Map
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-border)] bg-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-text-muted)]">
          <p>© {currentYear} German With Gaurav. All rights reserved.</p>
          <p className="font-medium text-[var(--color-text)]">
            Maharashtra (Mumbai &amp; Pune) • Online Across India &amp; Abroad
          </p>
        </div>
      </div>
    </footer>
  );
}
