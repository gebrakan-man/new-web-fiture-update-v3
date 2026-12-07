"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_META } from "@/data/site-data";
import { HOME_CLOSING_CTA } from "@/data/home-data";
import { TactileButton } from "@/components/ui/TactileButton";
import { cn } from "@/lib/utils";

const TOPIC_OPTIONS = [
  "Clinic Social Media Marketing",
  "Clinic Patient Acquisition",
  "Healthcare & Pharmaceutical Brand Marketing",
  "Medical & Healthcare Creative Production",
  "Medical Website Design & Development",
  "Healthcare SEO, GEO & AEO",
];

const PRACTICE_PROFILES = [
  "Doctors & Specialists",
  "Medical Clinics & Healthcare Groups",
  "Healthcare & Pharmaceutical Brands",
  "Newly Established Clinic",
];

export function GetStartedSection() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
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
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-grad-hero relative overflow-hidden rounded-[2.5rem] border border-ice/20 p-6 text-ice-50 shadow-[0_28px_70px_-28px_rgba(5,58,66,0.45)] sm:p-10 lg:p-14">
          <div className="relative z-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Verbatim Closing CTA Copy [12] */}
            <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
              <div>
                <h2 className="font-heading text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.75rem] lg:text-[3rem]">
                  {HOME_CLOSING_CTA.heading}
                </h2>

                <div className="mt-5 space-y-4 text-base leading-[1.65] text-ice/90 sm:text-[17px]">
                  {HOME_CLOSING_CTA.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <TactileButton
                    href={HOME_CLOSING_CTA.primaryCta.href}
                    variant="mint"
                    size="md"
                  >
                    {HOME_CLOSING_CTA.primaryCta.label}
                  </TactileButton>

                  <a
                    href={SITE_META.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card--teal inline-flex h-12 items-center gap-2 rounded-2xl px-5 text-[15px] font-medium text-white transition-colors hover:bg-white/15"
                  >
                    <MessageCircle className="h-4 w-4 text-mint-cta" />
                    <span>{HOME_CLOSING_CTA.secondaryCta.label}</span>
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-ice/20 pt-6">
                <p className="font-heading text-lg font-medium text-white">
                  {HOME_CLOSING_CTA.readyLine}
                </p>
                <p className="mt-1 text-sm font-medium text-mint-cta">
                  {HOME_CLOSING_CTA.slogan}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ice/85">
                  <a
                    href={SITE_META.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-mint-cta hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{SITE_META.whatsappDisplay}</span>
                  </a>
                  <span className="text-ice/40">·</span>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="text-ice hover:text-white"
                  >
                    {SITE_META.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Glass Form Panel (v2 functional form kept) */}
            <div className="glass-card bg-white/85 p-6 text-teal-900 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D7EFE9] text-[#0A7B88]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading mt-5 text-2xl font-medium tracking-tight text-teal-900">
                    Thank you — enquiry received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#506C73]">
                    Our team will review{" "}
                    <strong className="font-medium text-teal-900">
                      {form.clinic || "your clinic"}
                    </strong>{" "}
                    and respond via email or WhatsApp.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={SITE_META.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gridora-btn-teal h-11 px-5 text-sm"
                    >
                      <span>{HOME_CLOSING_CTA.secondaryCta.label}</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="h-11 cursor-pointer rounded-full border border-[#D9E2E0] px-5 text-sm font-medium text-teal-900 transition-colors hover:bg-background"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-heading text-2xl font-semibold tracking-[-0.02em] text-teal-900">
                      {HOME_CLOSING_CTA.primaryCta.label}
                    </h3>
                    <p className="mt-1 text-sm text-[#506C73]">
                      Fields marked with an asterisk are required.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fh-fullname"
                        className="mb-1.5 block text-[13.5px] font-medium text-teal-900"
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
                        className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-teal-900 placeholder:text-[#5B757B] focus:border-[#0A7B88] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fh-email"
                        className="mb-1.5 block text-[13.5px] font-medium text-teal-900"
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
                        className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-teal-900 placeholder:text-[#5B757B] focus:border-[#0A7B88] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fh-clinic"
                        className="mb-1.5 block text-[13.5px] font-medium text-teal-900"
                      >
                        Clinic or organisation{" "}
                        <span className="text-[#0A7B88]">*</span>
                      </label>
                      <input
                        id="fh-clinic"
                        type="text"
                        required
                        placeholder="Clinic or brand name"
                        value={form.clinic}
                        onChange={(e) =>
                          setForm({ ...form, clinic: e.target.value })
                        }
                        className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-teal-900 placeholder:text-[#5B757B] focus:border-[#0A7B88] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fh-role"
                        className="mb-1.5 block text-[13.5px] font-medium text-teal-900"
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
                        className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-teal-900 focus:border-[#0A7B88] focus:outline-none"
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
                      className="mb-1.5 block text-[13.5px] font-medium text-teal-900"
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
                      className="h-12 w-full rounded-xl border border-[#CBD7D4] bg-white px-4 text-[15px] text-teal-900 focus:border-[#0A7B88] focus:outline-none"
                    >
                      <option value="">Choose your profile</option>
                      {PRACTICE_PROFILES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="mb-2 block text-[13.5px] font-medium text-teal-900">
                      Services of interest{" "}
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
                              "cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
                              active
                                ? "bg-[#D7EFE9] text-teal-800 ring-1 ring-[#0A7B88]/35"
                                : "bg-background text-[#324E55] ring-1 ring-[#D9E2E0] hover:bg-[#EFF3F2]"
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
                      className="mb-1.5 block text-[13.5px] font-medium text-teal-900"
                    >
                      Anything we should know?{" "}
                      <span className="font-normal text-[#506C73]">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="fh-notes"
                      rows={3}
                      placeholder="Business objectives, services, or timeline..."
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      className="w-full resize-none rounded-xl border border-[#CBD7D4] bg-white px-4 py-3 text-[15px] text-teal-900 placeholder:text-[#5B757B] focus:border-[#0A7B88] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl bg-teal-950/[0.05] px-4 py-2.5 text-sm font-medium text-[#9A2E2E]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="text-[13px] leading-relaxed text-[#506C73]">
                      By submitting, you agree to our{" "}
                      <Link
                        href="/privacy"
                        className="underline decoration-[#0A7B88]/40 underline-offset-2 hover:text-teal-900"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`${SITE_META.whatsappUrl}?text=${encodeURIComponent(
                          `Hi Fiture Health, I'm ${form.fullName || "a healthcare representative"}${form.clinic ? ` from ${form.clinic}` : ""}${form.profile ? ` (${form.profile})` : ""}. Interested in: ${selectedTopics.join(", ") || "healthcare marketing strategy"}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-btn tactile-btn-secondary h-12 shrink-0 px-4 text-[15px]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <MessageCircle className="h-4 w-4 text-[#0A7B88]" />
                          <span>{HOME_CLOSING_CTA.secondaryCta.label}</span>
                        </span>
                      </a>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="tactile-btn tactile-btn-primary h-12 shrink-0 px-6 text-[15px] disabled:opacity-60"
                      >
                        <span>
                          {submitting ? "Sending..." : "Submit enquiry"}
                        </span>
                        <span className="tactile-btn-arrow" aria-hidden="true">
                          <ArrowRight
                            className="h-4 w-4 shrink-0"
                            strokeWidth={2}
                          />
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
