"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImpactReelItem {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  durationBadge: string;
  formatLabel: string;
  cardTitle: string;
  specialty: string;
  strategyCopy: string;
  imageSrc: string;
  imageAlt: string;
  youtubeId: string;
  metrics: { value: string; label: string }[];
  complianceNote: string;
}

const IMPACT_REEL_ITEMS: ImpactReelItem[] = [
  {
    id: "doctor-led-reel",
    eyebrow: "IG Reels",
    heading: "Doctor-led reels that earn patient trust",
    description:
      "Structured doctor-to-camera clinical explainers scripted under Singapore HCSA & MOH guidelines. Built for dermatology and aesthetics clinics to establish pre-consultation confidence before a patient ever calls.",
    ctaLabel: "Play doctor-led reel",
    durationBadge: "0:59",
    formatLabel: "IG Reels",
    cardTitle: "Doctor-led reel",
    specialty: "Dermatology & Aesthetics",
    strategyCopy:
      "Structured doctor-to-camera clinical explainer scripted under HCSA guidelines to build pre-consultation trust before a patient ever calls.",
    imageSrc: "/images/reels/doctor-led-reel.jpg",
    imageAlt: "Doctor-led reel",
    youtubeId: "mbLZ6oZ1CsE",
    metrics: [
      { value: "64%", label: "Avg. Watch Completion" },
      { value: "+38%", label: "Enquiry Lift" },
    ],
    complianceNote: "Scripted & filmed for Singapore HCSA & MOH compliance",
  },
  {
    id: "clinic-campaign",
    eyebrow: "Meta Lead Ad",
    heading: "Clinic campaigns built for booked consults",
    description:
      "Dedicated paid Meta creative engineered around high-intent treatment priorities, paired with WhatsApp triage routing and full-funnel clinic booking attribution across Singapore and Malaysia.",
    ctaLabel: "Play clinic campaign",
    durationBadge: "1:00",
    formatLabel: "Meta lead ad",
    cardTitle: "Clinic campaign",
    specialty: "Multi-Treatment Campaign",
    strategyCopy:
      "Dedicated paid Meta creative engineered around high-intent treatment priorities, paired with WhatsApp and clinic booking attribution.",
    imageSrc: "/images/reels/clinic-campaign.jpg",
    imageAlt: "Clinic campaign",
    youtubeId: "dkdUtyFPyHg",
    metrics: [
      { value: "762", label: "Messaging Enquiries" },
      { value: "$14.88", label: "Cost Per Enquiry" },
    ],
    complianceNote: "Scripted & filmed for Singapore HCSA & MOH compliance",
  },
  {
    id: "medical-education",
    eyebrow: "Carousel & Short",
    heading: "Medical education patients save and share",
    description:
      "Clear, clinically accurate condition education that translates complex specialist expertise into accessible guidance—compounding organic saves, shares, and authoritative recall.",
    ctaLabel: "Play medical explainer",
    durationBadge: "1:56",
    formatLabel: "Carousel & short",
    cardTitle: "Medical education",
    specialty: "Specialist Practice",
    strategyCopy:
      "Clear, accurate condition education that translates complex clinical expertise into accessible guidance patients save and share.",
    imageSrc: "/images/reels/medical-education.jpg",
    imageAlt: "Medical education",
    youtubeId: "bWkwbUcJe4k",
    metrics: [
      { value: "4.6×", label: "Saves per Post" },
      { value: "HCSA", label: "Compliance Review" },
    ],
    complianceNote: "Scripted & filmed for Singapore HCSA & MOH compliance",
  },
];

/**
 * Exact original standalone reel card upgraded per Client Feedback:
 * NO popup modal — plays video directly inline on the right AND displays
 * the metrics & strategy panel directly beside the reel on the right side.
 */
function InlineReelPanel({
  item,
  isPlaying,
  onPlay,
  onStop,
  onPlan,
  dir,
}: {
  item: ImpactReelItem;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
  onPlan: () => void;
  dir?: "down" | "up" | "none";
}) {
  return (
    <div
      className={cn(
        "glass-card flex w-full flex-col overflow-hidden sm:flex-row",
        dir === "down" && "reel-scroll-down",
        dir === "up" && "reel-scroll-up"
      )}
    >
      {/* Inline Playable Vertical Reel Frame */}
      <div className="relative aspect-[9/14] w-full shrink-0 overflow-hidden bg-[#1D323A] sm:aspect-auto sm:min-h-[420px] sm:w-[245px] xl:w-[270px]">
        {isPlaying ? (
          <div className="relative h-full w-full">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={item.cardTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
            <button
              type="button"
              onClick={onStop}
              aria-label="Close inline video player"
              className="absolute top-3 right-3 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1D323A] shadow-md transition-colors hover:bg-[#07A3B1] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play ${item.cardTitle} inline`}
            className="group/reel relative block h-full w-full cursor-pointer text-left"
          >
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/reel:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D323A]/85 via-[#1D323A]/10 to-transparent" />

            <span className="font-mono-tech absolute top-4 left-4 inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#1D323A] shadow-sm">
              {item.durationBadge}
            </span>

            <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/90 text-[#07A3B1] shadow-xl backdrop-blur-md transition-all duration-300 group-hover/reel:scale-110 group-hover/reel:bg-[#07A3B1] group-hover/reel:text-white">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>

            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="font-mono-tech text-[11px] font-medium text-[#8FD6C6]">
                {item.formatLabel}
              </p>
              <p className="font-heading mt-0.5 text-xl font-normal leading-tight tracking-[-0.02em]">
                {item.cardTitle}
              </p>
            </div>
          </button>
        )}
      </div>

      {/* Direct Right-Side Clinical Strategy & Metrics Panel (No Popup!) */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="font-mono-tech text-xs font-medium text-[#07A3B1]">
            {item.specialty}
          </p>
          <h3 className="font-heading mt-1 text-2xl font-medium tracking-[-0.03em] text-[#1D323A]">
            {item.cardTitle}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
            {item.strategyCopy}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {item.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[#DCECE9] bg-background px-3.5 py-3"
              >
                <p className="font-heading text-2xl font-medium tracking-[-0.03em] text-[#1D323A] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs text-[#5C7278]">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2 text-xs text-[#5C7278]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#07A3B1]" />
            <span>{item.complianceNote}</span>
          </div>
        </div>

        <div className="mt-6 border-t border-[#E5F0EE] pt-4">
          <button
            type="button"
            onClick={onPlan}
            className="tactile-btn tactile-btn-primary h-11 w-full px-5 text-sm"
          >
            <span>Plan this for your clinic</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ClinicalImpactSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollDir, setScrollDir] = useState<"down" | "up" | "none">("none");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIndexRef = useRef(0);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const triggerY = window.innerHeight * 0.5;
      const nodes = itemRefs.current;
      if (!nodes[0]) return;

      let nextIndex = 0;
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        if (rect.top <= triggerY) {
          nextIndex = i;
        }
      }

      if (nextIndex !== prevIndexRef.current) {
        setScrollDir(nextIndex > prevIndexRef.current ? "down" : "up");
        prevIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
        setPlayingId(null);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapMod, stMod]) => {
        if (cancelled) return;
        const gsap = gsapMod.default || gsapMod.gsap;
        const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
        gsap.registerPlugin(ScrollTrigger);

        const sectionEl = document.getElementById("clinical-impact");
        if (!sectionEl) return;

        ctx = gsap.context(() => {
          const headings = sectionEl.querySelectorAll<HTMLElement>(
            "[data-gsap-blur-heading]"
          );
          headings.forEach((heading) => {
            const words = heading.querySelectorAll<HTMLElement>(
              "[data-gsap-blur-word]"
            );
            if (!words.length) return;

            gsap.fromTo(
              words,
              { opacity: 0.15, y: 12, filter: "blur(10px)" },
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 0.75,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: sectionEl,
                  start: "top 82%",
                  once: true,
                },
              }
            );
          });
        }, sectionEl);
      }
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const handlePlanForClinic = () => {
    const target = document.getElementById("get-started");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeItem = IMPACT_REEL_ITEMS[activeIndex] ?? IMPACT_REEL_ITEMS[0];

  return (
    <section
      id="clinical-impact"
      data-nav-theme="light"
      className="bg-grad-ice relative z-10 w-full scroll-mt-[var(--header-height)] overflow-x-clip py-20 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute top-24 right-10 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center lg:mb-16">
          <h2
            data-gsap-blur-heading="1"
            className="clinical-impact-heading font-heading text-[2.15rem] font-medium leading-[1.1] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]"
          >
            <span data-gsap-blur-word className="clinical-impact-word">Built</span>{" "}
            <span data-gsap-blur-word className="clinical-impact-word">for</span>{" "}
            <span data-gsap-blur-word className="clinical-impact-word">real-world</span>{" "}
            <span data-gsap-blur-word className="clinical-impact-word">
              impact<span className="clinical-impact-dot">.</span>
            </span>
          </h2>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols): Exact original scrolling 3 text items */}
          <div className="lg:col-span-5">
            {IMPACT_REEL_ITEMS.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-active={isActive ? "true" : "false"}
                  className="group border-b border-[#D5E6E3] py-10 first:pt-2 last:border-b-0 lg:py-24 lg:last:pb-36"
                >
                  <div className="space-y-4 lg:transition-opacity lg:duration-300 lg:group-data-[active=false]:opacity-55">
                    <div className="font-mono-tech text-sm font-medium tracking-[-0.01em] text-[#07A3B1]">
                      {item.eyebrow}
                    </div>

                    <h3 className="font-heading text-[1.85rem] font-medium leading-[1.16] tracking-[-0.025em] text-balance text-[#1D323A] sm:text-[2.2rem]">
                      {item.heading}
                    </h3>

                    <p className="text-[15.5px] leading-[1.6] text-ink-secondary sm:text-base">
                      {item.description}
                    </p>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setScrollDir(idx > activeIndex ? "down" : "up");
                          prevIndexRef.current = idx;
                          setActiveIndex(idx);
                          setPlayingId(item.id);
                        }}
                        className="group/cta inline-flex cursor-pointer items-center gap-2.5 text-[15px] font-medium tracking-[-0.01em] text-[#1D323A] transition-colors duration-300 hover:text-[#07A3B1]"
                      >
                        <span>{item.ctaLabel}</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1D323A]/15 text-[#1D323A] transition-colors duration-300 group-hover/cta:border-[#07A3B1] group-hover/cta:bg-[#E9F2F0] group-hover/cta:text-[#07A3B1]">
                          <ArrowUpRight className="h-4 w-4 transition-colors duration-300" />
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Mobile/iPad inline playable split card (no popup) */}
                  <div className="mt-7 lg:hidden">
                    <InlineReelPanel
                      item={item}
                      isPlaying={playingId === item.id}
                      onPlay={() => setPlayingId(item.id)}
                      onStop={() => setPlayingId(null)}
                      onPlan={handlePlanForClinic}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column (7 cols): Steady Sticky Inline Playable Reel + Direct Metrics Panel */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:flex lg:flex-col">
            <InlineReelPanel
              key={activeItem.id}
              item={activeItem}
              isPlaying={playingId === activeItem.id}
              onPlay={() => setPlayingId(activeItem.id)}
              onStop={() => setPlayingId(null)}
              onPlan={handlePlanForClinic}
              dir={scrollDir}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
