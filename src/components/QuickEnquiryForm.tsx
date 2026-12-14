"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function QuickEnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    courseLevel: "A1 Beginner",
    profile: "Student (Higher Education Abroad)",
    honeypot: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;

    const cleanPhone = formData.phone.replace(/[^\d+]/g, "");
    if (!formData.name.trim() || cleanPhone.length < 8) {
      setStatus("error");
      setErrorMessage("Please enter your full name and a valid phone or WhatsApp number.");
      return;
    }

    setStatus("submitting");
    trackEvent("form_submit", {
      form_name: "homepage_quick_enquiry",
      course_level: formData.courseLevel,
      learner_profile: formData.profile,
    });
    trackEvent("demo_booking", {
      source: "homepage_quick_enquiry",
      course_level: formData.courseLevel,
    });

    setTimeout(() => {
      setStatus("success");
    }, 500);
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="bg-[var(--color-bg-warm)] border-2 border-[var(--color-secondary)] rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-sm"
      >
        <div className="w-12 h-12 rounded-full bg-[var(--color-secondary)] text-[var(--color-accent)] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-extrabold text-[var(--color-text)]">
          Enquiry Received, {formData.name}!
        </h3>
        <p className="text-sm text-[var(--color-text-muted)] max-w-md mx-auto">
          We received your request for {formData.courseLevel} ({formData.profile}). Gaurav Sir&apos;s team will contact you at {formData.phone} with upcoming batch timings and free demo details.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFormData({
              name: "",
              phone: "",
              courseLevel: "A1 Beginner",
              profile: "Student (Higher Education Abroad)",
              honeypot: "",
            });
          }}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-bold btn-cta-primary cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[var(--color-border-strong)] shadow-md space-y-4"
      noValidate
    >
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={handleChange}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="space-y-1">
        <h3 className="text-xl font-extrabold text-[var(--color-text)]">
          Request Free Demo &amp; Batch Schedule
        </h3>
        <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
          Share 4 quick details to get upcoming A1–B1 timings and a 1-on-1 level check.
        </p>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="p-3 bg-[var(--color-bg-red-soft)] border border-[var(--color-danger)] text-[var(--color-danger)] text-xs font-semibold rounded-xl flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="quick-name"
            className="block text-xs font-bold uppercase tracking-wider text-[var(--color-text)] mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="quick-name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Full name"
            className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--color-bg-soft)] border border-[var(--color-border-strong)] rounded-xl text-sm text-[var(--color-text)] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="quick-phone"
            className="block text-xs font-bold uppercase tracking-wider text-[var(--color-text)] mb-1.5"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="quick-phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--color-bg-soft)] border border-[var(--color-border-strong)] rounded-xl text-sm text-[var(--color-text)] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="quick-level"
            className="block text-xs font-bold uppercase tracking-wider text-[var(--color-text)] mb-1.5"
          >
            Course Level
          </label>
          <select
            id="quick-level"
            name="courseLevel"
            value={formData.courseLevel}
            onChange={handleChange}
            className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--color-bg-soft)] border border-[var(--color-border-strong)] rounded-xl text-sm text-[var(--color-text)] focus:bg-white"
          >
            <option value="A1 Beginner">A1 German (Beginner)</option>
            <option value="A2 Elementary">A2 German (Elementary)</option>
            <option value="B1 Intermediate">B1 German (Intermediate)</option>
            <option value="Need Level Guidance">Not Sure — Help Me Choose</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="quick-profile"
            className="block text-xs font-bold uppercase tracking-wider text-[var(--color-text)] mb-1.5"
          >
            Your Profile
          </label>
          <select
            id="quick-profile"
            name="profile"
            value={formData.profile}
            onChange={handleChange}
            className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--color-bg-soft)] border border-[var(--color-border-strong)] rounded-xl text-sm text-[var(--color-text)] focus:bg-white"
          >
            <option value="Student (Higher Education Abroad)">Student (Study Abroad)</option>
            <option value="Engineer / IT Professional">Engineer / Working Professional</option>
            <option value="Healthcare (Nurse / Doctor)">Healthcare (Nurse / Doctor)</option>
            <option value="Spouse Visa / Other">Spouse Visa / Other Goal</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full py-3.5 px-6 rounded-xl font-extrabold text-sm uppercase tracking-wider btn-cta-primary flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending Request...</span>
          </>
        ) : (
          <>
            <span>Book Free Demo Call</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
