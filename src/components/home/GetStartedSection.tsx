"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_META } from "@/data/site-data";
import { cn } from "@/lib/utils";

const TOPIC_OPTIONS = [
  "Clinic Social Media",
  "Google Ads & Meta Ads",
  "Medical SEO, GEO & AEO",
  "Google Business Profile",
  "Healthcare & Pharma Brands",
  "Medical Website Design",
];

const PRACTICE_PROFILES = [
  "Aesthetic & Skin Clinic",
  "Specialist Practice",
  "Medical Group / Chain",
  "Newly Established Clinic",
  "GP / Allied Health / Pharma",
];

export function GetStartedSection() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "Medical SEO & SEM",
    "Doctor-Led Video",
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    clinic: "",
    role: "",
    profile: "",
    notes: "",
  });

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || submitted) return;
    if (!form.fullName.trim() || !form.clinic.trim()) {
      setFormError("Please enter your name and clinic name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFormError("Please enter a valid work email address.");
      return;
    }
    setFormError(null);
    setSubmitting(true);
    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <section
      id="get-started"
      data-nav-theme="light"
      className="bg-[#F6FBFA] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Exact Gridora Huge Rounded Container in Bright Fiture Brand Mint-Sky Palette */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-[#C6E4E1] bg-gradient-to-br from-[#E7F6F3] via-[#D8F0EF] to-[#C2E3F0] p-6 text-[#1D323A] sm:p-10 lg:p-14">
          <div className="relative z-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Intro & Checkmark Bullets */}
            <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
              <div>
                <span className="gridora-eyebrow">Strategy session</span>

                <h2 className="font-heading mt-5 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3rem]">
                  Let&apos;s Strategise Your Growth.
                </h2>

                <p className="mt-4 text-base leading-[1.6] text-[#3F3F3F] sm:text-[17px]">
                  Share a few details about your practice or healthcare brand
                  and our Singapore strategists will prepare a focused review
                  around your commercial objectives.
                </p>

                <ul className="mt-8 space-y-4 text-[15px] text-[#1D323A] sm:text-base">
                  {[
                    "Audit of your Google, AI search (GEO/AEO) & social presence",
                    "Integrated roadmap tailored to your clinic or pharma goals",
                    "Clear channel mix, production scope & commercial KPIs",
                  ].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#07A3B1] text-white">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 border-t border-[#07A3B1]/15 pt-6 text-sm leading-relaxed text-[#3F3F3F]">
                <p>
                  No obligation. Most strategy calls are scheduled within one
                  working day in Singapore ({SITE_META.hours}).
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={SITE_META.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#07A3B1] hover:text-[#1D323A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp {SITE_META.whatsappDisplay}</span>
                  </a>
                  <span className="text-[#07A3B1]/35">·</span>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="hover:text-[#07A3B1]"
                  >
                    {SITE_META.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right White Form Card (exact Gridora rounded white form container) */}
            <div className="rounded-[1.75rem] bg-white p-6 text-[#062830] shadow-2xl sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D7EFE9] text-[#0A7B88]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading mt-5 text-2xl font-medium tracking-tight text-[#062830]">
                    Thank you — enquiry received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#506C73]">
                    Our Singapore healthcare team will review{" "}
                    <strong className="font-medium text-[#062830]">
                      {form.clinic || "your clinic"}
                    </strong>{" "}
                    and respond within one working day via email or WhatsApp.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={SITE_META.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gridora-btn-teal h-11 px-5 text-sm"
                    >
                      <span>Message us on WhatsApp</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="h-11 cursor-pointer rounded-full border border-[#D9E2E0] px-5 text-sm font-medium text-[#062830] transition-colors hover:bg-[#F7F8F7]"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-heading text-2xl font-semibold tracking-[-0.02em] text-[#062830]">
                      Request your strategy session
                    </h3>
                    <p className="mt-1 text-sm text-[#506C73]">
                      Fields marked with an asterisk are required.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fh-fullname"
                        className="mb-1.5 block text-[13.5px] font-medium text-[#062830]"
                      >
                        Full name <span className="text-[#0A7B88]">*</span>
                      </label>
                      <input
                        id="fh-fullname"
                        type="text"
                        required
                        placeholder="Dr. Sarah Tan"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-[#062830] placeholder:text-[#5B757B] focus:border-[#0A7B88] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fh-email"
                        className="mb-1.5 block text-[13.5px] font-medium text-[#062830]"
                      >
                        Work email <span className="text-[#0A7B88]">*</span>
                      </label>
                      <input
                        id="fh-email"
                        type="email"
                        required
                        placeholder="doctor@clinic.com.sg"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-[#062830] placeholder:text-[#5B757B] focus:border-[#0A7B88] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fh-clinic"
                        className="mb-1.5 block text-[13.5px] font-medium text-[#062830]"
                      >
                        Clinic or practice{" "}
                        <span className="text-[#0A7B88]">*</span>
                      </label>
                      <input
                        id="fh-clinic"
                        type="text"
                        required
                        placeholder="Clinic name or website"
                        value={form.clinic}
                        onChange={(e) =>
                          setForm({ ...form, clinic: e.target.value })
                        }
                        className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-[#062830] placeholder:text-[#5B757B] focus:border-[#0A7B88] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fh-role"
                        className="mb-1.5 block text-[13.5px] font-medium text-[#062830]"
                      >
                        Your role{" "}
                        <span className="font-normal text-[#506C73]">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="fh-role"
                        value={form.role}
                        onChange={(e) =>
                          setForm({ ...form, role: e.target.value })
                        }
                        className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-[#062830] focus:border-[#0A7B88] focus:outline-none"
                      >
                        <option value="">Choose a role</option>
                        <option value="Medical Director / Doctor">
                          Medical Director / Doctor
                        </option>
                        <option value="Clinic Manager / Operations">
                          Clinic Manager / Operations
                        </option>
                        <option value="Marketing Lead">Marketing Lead</option>
                        <option value="Healthcare Brand Partner">
                          Healthcare Brand Partner
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="fh-profile"
                      className="mb-1.5 block text-[13.5px] font-medium text-[#062830]"
                    >
                      Practice profile{" "}
                      <span className="font-normal text-[#506C73]">
                        (optional)
                      </span>
                    </label>
                    <select
                      id="fh-profile"
                      value={form.profile}
                      onChange={(e) =>
                        setForm({ ...form, profile: e.target.value })
                      }
                      className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-[#062830] focus:border-[#0A7B88] focus:outline-none"
                    >
                      <option value="">Choose your clinic type</option>
                      {PRACTICE_PROFILES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="mb-2 block text-[13.5px] font-medium text-[#062830]">
                      What would you like to improve?{" "}
                      <span className="font-normal text-[#506C73]">
                        (optional)
                      </span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TOPIC_OPTIONS.map((topic) => {
                        const active = selectedTopics.includes(topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => toggleTopic(topic)}
                            className={cn(
                              "cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors",
                              active
                                ? "bg-[#D7EFE9] text-[#064E59] ring-1 ring-[#0A7B88]/35"
                                : "bg-[#F7F8F7] text-[#324E55] ring-1 ring-[#D9E2E0] hover:bg-[#EFF3F2]"
                            )}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="fh-notes"
                      className="mb-1.5 block text-[13.5px] font-medium text-[#062830]"
                    >
                      Anything we should know?{" "}
                      <span className="font-normal text-[#506C73]">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="fh-notes"
                      rows={3}
                      placeholder="Priority treatments, clinic launch dates, or current challenges..."
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      className="w-full resize-none rounded-xl border border-[#CBD7D4] bg-white px-4 py-3 text-[15px] text-[#062830] placeholder:text-[#5B757B] focus:border-[#0A7B88] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#07191F]/[0.05] px-4 py-2.5 text-sm font-medium text-[#9A2E2E]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="text-[13px] leading-relaxed text-[#506C73]">
                      By submitting, you agree to our{" "}
                      <Link
                        href="/privacy"
                        className="underline decoration-[#0A7B88]/40 underline-offset-2 hover:text-[#062830]"
                      >
                        privacy policy
                      </Link>
                      .
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`${SITE_META.whatsappUrl}?text=${encodeURIComponent(
                          `Hi Fiture Health, I'm ${form.fullName || "a clinic representative"}${form.clinic ? ` from ${form.clinic}` : ""}${form.profile ? ` (${form.profile})` : ""}. Interested in: ${selectedTopics.join(", ") || "clinic growth strategy"}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-btn tactile-btn-secondary h-12 shrink-0 px-4 text-[15px]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <MessageCircle className="h-4 w-4 text-[#0A7B88]" />
                          <span>WhatsApp</span>
                        </span>
                      </a>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="tactile-btn tactile-btn-primary h-12 shrink-0 px-6 text-[15px] disabled:opacity-60"
                      >
                        <span>{submitting ? "Sending..." : "Request a session"}</span>
                        <span className="tactile-btn-arrow" aria-hidden="true">
                          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} />
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
