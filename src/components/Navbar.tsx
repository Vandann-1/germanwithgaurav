"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { trackEvent } from "@/lib/analytics";
import {
  ChevronDown,
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Award,
  HelpCircle,
  FileText,
  Sparkles,
  PhoneCall,
  Menu,
  X,
} from "lucide-react";

const MarqueeTag = "marquee" as unknown as React.ElementType;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordions, setMobileAccordions] = useState<Record<string, boolean>>({
    courses: false,
    learningPaths: false,
    resources: false,
  });

  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleMobileAccordion = (key: string) => {
    setMobileAccordions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isCoursesActive = pathname.startsWith("/courses");
  const isLearningPathsActive = pathname.startsWith("/learning-paths");
  const isAboutActive = pathname === "/about" || pathname === "/about-gaurav-raghuvanshi";
  const isResourcesActive =
    pathname.startsWith("/resources") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/category") ||
    pathname === "/faq" ||
    pathname === "/learn-german";

  return (
    <header className="sticky top-0 z-[100] w-full academic-nav-glass border-b border-[var(--color-border)] transition-all shadow-sm">
      {/* Top Batch Alert Strip - Yellow Marquee on German Red Background */}
      <div
        data-open-batch-poster
        className="bg-[var(--color-secondary-dark)] text-[var(--color-accent)] py-2 px-3 overflow-hidden cursor-pointer select-none hover:bg-[var(--color-secondary)] transition-colors border-b border-[var(--color-accent)]/40"
        title="View Official Batch Announcement & Schedule"
      >
        <MarqueeTag
          behavior="scroll"
          direction="left"
          scrollamount="6"
          className="text-xs sm:text-[13px] font-bold text-[var(--color-accent)] tracking-wide cursor-pointer font-montserrat flex items-center"
        >
          <span className="inline-flex items-center gap-4">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span className="font-extrabold text-[var(--color-accent)] uppercase tracking-wider">
              NEW COHORTS STARTING SOON:
            </span>
            <span className="text-white font-medium">
              Small live online batches capped at 5–7 students for A1, A2 &amp; B1.
            </span>
            <span className="text-[var(--color-accent)] font-black">✦</span>
            <span className="text-white font-medium">
              Trained personally by Gaurav Raghuvanshi (19+ Years Experience).
            </span>
            <span className="text-[var(--color-accent)] font-black">✦</span>
            <span className="font-extrabold text-[#fef08a] underline underline-offset-4">
              Open Official Batch Notice &amp; Schedule
            </span>
          </span>
        </MarqueeTag>
      </div>

      <nav ref={navRef} aria-label="Main Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3.5 focus:outline-none shrink-0 group min-h-[44px]"
            aria-label="German With Gaurav Home Page"
          >
            <div className="relative h-11 w-auto aspect-[3.2/1] flex items-center">
              <Image
                src="/logo.png"
                alt="German With Gaurav Logo"
                width={150}
                height={46}
                priority
                className="h-10 w-auto object-contain transition-opacity group-hover:opacity-90"
              />
            </div>
            <div className="hidden sm:block border-l border-[var(--color-border)] pl-3.5 py-0.5">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text)]">
                Language Academy
              </span>
              <span className="block text-[10px] font-bold text-[var(--color-secondary)]">
                Live Mentorship
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* 1. Courses Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("courses")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "courses" ? null : "courses")}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  isCoursesActive || openDropdown === "courses"
                    ? "text-[var(--color-secondary)] bg-[var(--color-bg-soft)]"
                    : "text-[var(--color-text)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-bg-soft)]"
                }`}
                aria-expanded={openDropdown === "courses"}
                aria-haspopup="true"
              >
                <span>Courses</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === "courses" ? "rotate-180 text-[var(--color-secondary)]" : "text-[var(--color-text-muted)]"
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "courses" && (
                <div className="absolute top-full left-0 w-72 pt-2 z-50 animate-menu-open">
                  <div className="bg-white rounded-xl border border-[var(--color-border)] shadow-xl p-2 space-y-1">
                    <Link
                      href="/courses/a1"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <span className="w-8 h-8 rounded-md bg-[var(--color-secondary)] text-[var(--color-accent)] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        A1
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          A1 Beginner German Course
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Foundation &amp; Goethe A1 prep</p>
                      </div>
                    </Link>

                    <Link
                      href="/courses/a2"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <span className="w-8 h-8 rounded-md bg-[var(--color-secondary)] text-[var(--color-accent)] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        A2
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          A2 Elementary German Course
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Dative case &amp; conversational fluency</p>
                      </div>
                    </Link>

                    <Link
                      href="/courses/b1"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <span className="w-8 h-8 rounded-md bg-[var(--color-secondary)] text-[var(--color-accent)] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        B1
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          B1 Intermediate German Course
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Workplace, university &amp; Goethe B1</p>
                      </div>
                    </Link>

                    <div className="pt-1 border-t border-[var(--color-border)]">
                      <Link
                        href="/courses"
                        className="flex items-center justify-between p-2.5 min-h-[44px] text-xs font-bold text-[var(--color-secondary)] hover:text-[var(--color-text)] rounded-md"
                      >
                        <span>Compare All A1–B1 German Courses</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Learning Paths Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("paths")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "paths" ? null : "paths")}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  isLearningPathsActive || openDropdown === "paths"
                    ? "text-[var(--color-secondary)] bg-[var(--color-bg-soft)]"
                    : "text-[var(--color-text)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-bg-soft)]"
                }`}
                aria-expanded={openDropdown === "paths"}
                aria-haspopup="true"
              >
                <span>Learning Paths</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === "paths" ? "rotate-180 text-[var(--color-secondary)]" : "text-[var(--color-text-muted)]"
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "paths" && (
                <div className="absolute top-full left-0 w-80 pt-2 z-50 animate-menu-open">
                  <div className="bg-white rounded-xl border border-[var(--color-border)] shadow-xl p-2 space-y-1">
                    <Link
                      href="/learning-paths/everyday-german"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <Compass className="w-5 h-5 text-[var(--color-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          Everyday German Path
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Daily life, relocation &amp; spouse visas</p>
                      </div>
                    </Link>

                    <Link
                      href="/learning-paths/professional-german"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <BookOpen className="w-5 h-5 text-[var(--color-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          Professional German for Engineers
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Interviews, Blue Card &amp; Chancenkarte</p>
                      </div>
                    </Link>

                    <Link
                      href="/learning-paths/study-in-germany"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <GraduationCap className="w-5 h-5 text-[var(--color-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          Study in Germany Path
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">University admission &amp; student jobs</p>
                      </div>
                    </Link>

                    <Link
                      href="/learning-paths/goethe-exam-preparation"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <Award className="w-5 h-5 text-[var(--color-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          Goethe Exam Preparation Track
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Module simulations for A1, A2 &amp; B1</p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 3. About Gaurav Direct Link */}
            <Link
              href="/about"
              className={`inline-flex items-center min-h-[44px] px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                isAboutActive
                  ? "text-[var(--color-secondary)] bg-[var(--color-bg-soft)]"
                  : "text-[var(--color-text)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-bg-soft)]"
              }`}
            >
              About Gaurav
            </Link>

            {/* 4. Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("resources")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "resources" ? null : "resources")}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  isResourcesActive || openDropdown === "resources"
                    ? "text-[var(--color-secondary)] bg-[var(--color-bg-soft)]"
                    : "text-[var(--color-text)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-bg-soft)]"
                }`}
                aria-expanded={openDropdown === "resources"}
                aria-haspopup="true"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === "resources" ? "rotate-180 text-[var(--color-secondary)]" : "text-[var(--color-text-muted)]"
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "resources" && (
                <div className="absolute top-full left-0 w-72 pt-2 z-50 animate-menu-open">
                  <div className="bg-white rounded-xl border border-[var(--color-border)] shadow-xl p-2 space-y-1">
                    <Link
                      href="/blog"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <FileText className="w-4 h-4 text-[var(--color-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          German Blog &amp; Exam Guides
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Goethe, study visa &amp; nursing guides</p>
                      </div>
                    </Link>

                    <Link
                      href="/resources"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <Sparkles className="w-4 h-4 text-[var(--color-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          Knowledge &amp; Study Hub
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Syllabi, checklists &amp; grammar guides</p>
                      </div>
                    </Link>

                    <Link
                      href="/method"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <Compass className="w-4 h-4 text-[var(--color-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          The GWG Teaching Method
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Understand • Practice • Speak • Master</p>
                      </div>
                    </Link>

                    <Link
                      href="/faq"
                      className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-lg hover:bg-[var(--color-bg-soft)] transition-colors group"
                    >
                      <HelpCircle className="w-4 h-4 text-[var(--color-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-secondary)]">
                          German Course FAQs
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">Fees, batches, exams &amp; timings</p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Desktop Right Side CTAs (Unified Single Primary Accent CTA) */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "navbar" })}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg font-bold text-xs btn-cta-secondary"
              aria-label="WhatsApp consultation with Gaurav"
            >
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/book-demo"
              onClick={() => trackEvent("demo_booking", { source: "navbar_cta" })}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg font-extrabold text-xs tracking-wide uppercase btn-cta-primary shadow-xs"
            >
              Book Free Demo
            </Link>
          </div>

          {/* Mobile Minimal Hamburger Button (>= 44px tap target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] w-11 h-11 flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-secondary)] transition-colors focus:outline-none cursor-pointer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-7 h-7 stroke-[1.75]" aria-hidden="true" />
          </button>

        </div>
      </nav>

      {/* Mobile Fullscreen Clean Centered Menu (matching minimal reference style) */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[200] bg-white flex flex-col justify-between overflow-y-auto animate-menu-open"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          {/* Top-right Minimal Close Button */}
          <div className="flex items-center justify-end px-6 pt-5 pb-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="min-w-[44px] min-h-[44px] w-11 h-11 flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-secondary)] transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-7 h-7 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>

          {/* Centered Clean Navigation List */}
          <nav
            aria-label="Mobile Menu Links"
            className="flex-1 flex flex-col items-center justify-center px-6 py-4 space-y-3 text-center"
          >
            {/* Home */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] inline-flex items-center justify-center px-4 text-2xl font-medium tracking-tight transition-colors ${
                pathname === "/"
                  ? "text-[var(--color-secondary)] font-semibold"
                  : "text-[var(--color-text)] hover:text-[var(--color-secondary)]"
              }`}
            >
              Home
            </Link>

            {/* Courses Accordion */}
            <div className="w-full max-w-xs">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("courses")}
                aria-expanded={mobileAccordions.courses}
                className={`relative w-full min-h-[44px] inline-flex items-center justify-center px-10 text-2xl font-medium tracking-tight transition-colors cursor-pointer ${
                  isCoursesActive
                    ? "text-[var(--color-secondary)] font-semibold"
                    : "text-[var(--color-text)] hover:text-[var(--color-secondary)]"
                }`}
              >
                <span>Courses</span>
                <ChevronDown
                  className={`w-5 h-5 stroke-[1.75] absolute right-2 transition-transform duration-200 ${
                    mobileAccordions.courses ? "rotate-180 text-[var(--color-secondary)]" : "text-[var(--color-text)]"
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileAccordions.courses && (
                <div className="pt-1 pb-2 space-y-1">
                  <Link
                    href="/courses/a1"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    A1 German Course (Beginner)
                  </Link>
                  <Link
                    href="/courses/a2"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    A2 German Course (Elementary)
                  </Link>
                  <Link
                    href="/courses/b1"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    B1 German Course (Intermediate)
                  </Link>
                  <Link
                    href="/courses"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base font-semibold text-[var(--color-secondary)]"
                  >
                    Compare All Courses (A1–B1)
                  </Link>
                </div>
              )}
            </div>

            {/* Learning Paths Accordion */}
            <div className="w-full max-w-xs">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("learningPaths")}
                aria-expanded={mobileAccordions.learningPaths}
                className={`relative w-full min-h-[44px] inline-flex items-center justify-center px-10 text-2xl font-medium tracking-tight transition-colors cursor-pointer ${
                  isLearningPathsActive
                    ? "text-[var(--color-secondary)] font-semibold"
                    : "text-[var(--color-text)] hover:text-[var(--color-secondary)]"
                }`}
              >
                <span>Learning Paths</span>
                <ChevronDown
                  className={`w-5 h-5 stroke-[1.75] absolute right-2 transition-transform duration-200 ${
                    mobileAccordions.learningPaths ? "rotate-180 text-[var(--color-secondary)]" : "text-[var(--color-text)]"
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileAccordions.learningPaths && (
                <div className="pt-1 pb-2 space-y-1">
                  <Link
                    href="/learning-paths/everyday-german"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    Everyday German Path
                  </Link>
                  <Link
                    href="/learning-paths/professional-german"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    Professional German for Engineers
                  </Link>
                  <Link
                    href="/learning-paths/study-in-germany"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    Study in Germany Path
                  </Link>
                  <Link
                    href="/learning-paths/goethe-exam-preparation"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    Goethe Exam Preparation Track
                  </Link>
                </div>
              )}
            </div>

            {/* About Gaurav */}
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] inline-flex items-center justify-center px-4 text-2xl font-medium tracking-tight transition-colors ${
                isAboutActive
                  ? "text-[var(--color-secondary)] font-semibold"
                  : "text-[var(--color-text)] hover:text-[var(--color-secondary)]"
              }`}
            >
              About Gaurav
            </Link>

            {/* Resources Accordion */}
            <div className="w-full max-w-xs">
              <button
                type="button"
                onClick={() => toggleMobileAccordion("resources")}
                aria-expanded={mobileAccordions.resources}
                className={`relative w-full min-h-[44px] inline-flex items-center justify-center px-10 text-2xl font-medium tracking-tight transition-colors cursor-pointer ${
                  isResourcesActive
                    ? "text-[var(--color-secondary)] font-semibold"
                    : "text-[var(--color-text)] hover:text-[var(--color-secondary)]"
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-5 h-5 stroke-[1.75] absolute right-2 transition-transform duration-200 ${
                    mobileAccordions.resources ? "rotate-180 text-[var(--color-secondary)]" : "text-[var(--color-text)]"
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileAccordions.resources && (
                <div className="pt-1 pb-2 space-y-1">
                  <Link
                    href="/blog"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    German Blog &amp; Exam Guides
                  </Link>
                  <Link
                    href="/resources"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    Knowledge &amp; Study Hub
                  </Link>
                  <Link
                    href="/method"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    The GWG Teaching Method
                  </Link>
                  <Link
                    href="/faq"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[44px] text-base text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  >
                    German Course FAQs
                  </Link>
                </div>
              )}
            </div>

            {/* Contact */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] inline-flex items-center justify-center px-4 text-2xl font-medium tracking-tight transition-colors ${
                pathname === "/contact"
                  ? "text-[var(--color-secondary)] font-semibold"
                  : "text-[var(--color-text)] hover:text-[var(--color-secondary)]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Clean Bottom Conversion Actions */}
          <div className="px-6 pb-8 pt-4 max-w-xs mx-auto w-full space-y-3">
            <Link
              href="/book-demo"
              onClick={() => {
                setMobileMenuOpen(false);
                trackEvent("demo_booking", { source: "mobile_drawer_cta" });
              }}
              className="w-full flex items-center justify-center py-3.5 px-6 rounded-xl font-extrabold text-sm tracking-wide uppercase btn-cta-primary"
            >
              Book Free Demo
            </Link>

            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "mobile_drawer" })}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-sm btn-cta-secondary"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
