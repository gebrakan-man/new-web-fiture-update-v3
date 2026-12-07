"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bot,
  Eye,
  Globe,
  Instagram,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquareText,
  Music2,
  Search,
  Sparkles,
  Target,
  Users,
  Youtube,
} from "lucide-react";
import { MEDIA_ASSETS } from "@/data/assets";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type ChannelCategory = "search" | "ai" | "social" | "paid";

interface PlatformNode {
  id: string;
  name: string;
  subtitle: string;
  category: ChannelCategory;
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  widePos: { x: number; y: number };
  squarePos: { x: number; y: number };
}

const CATEGORY_META: Record<
  ChannelCategory,
  {
    label: string;
    dotColor: string;
    iconBg: string;
    iconColor: string;
    strokeColor: string;
  }
> = {
  search: {
    label: "Search & your channels",
    dotColor: "#07A3B1",
    iconBg: "bg-[#E2F6F7]",
    iconColor: "text-[#07A3B1]",
    strokeColor: "#07A3B1",
  },
  ai: {
    label: "AI search (GEO & AEO)",
    dotColor: "#1D4E63",
    iconBg: "bg-[#E4EFF4]",
    iconColor: "text-[#1D4E63]",
    strokeColor: "#1D4E63",
  },
  social: {
    label: "Social & video",
    dotColor: "#4FBCA8",
    iconBg: "bg-[#E4F6F1]",
    iconColor: "text-[#299885]",
    strokeColor: "#4FBCA8",
  },
  paid: {
    label: "Paid advertising",
    dotColor: "#3F4E54",
    iconBg: "bg-[#EDF1F2]",
    iconColor: "text-[#3F4E54]",
    strokeColor: "#3F4E54",
  },
};

const PLATFORM_NODES: PlatformNode[] = [
  {
    id: "google-maps",
    name: "Google Maps",
    subtitle: "Local search",
    category: "search",
    href: "/services/google-business-profile-for-clinics",
    icon: MapPin,
    widePos: { x: 25, y: 20 },
    squarePos: { x: 19, y: 15 },
  },
  {
    id: "google-search",
    name: "Google Search",
    subtitle: "Search",
    category: "search",
    href: "/services/medical-seo-geo-aeo",
    icon: Search,
    widePos: { x: 50, y: 13 },
    squarePos: { x: 50, y: 15 },
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    subtitle: "AI search",
    category: "ai",
    href: "/services/chatgpt-ai-advertising-for-clinics",
    icon: MessageSquareText,
    widePos: { x: 75, y: 20 },
    squarePos: { x: 81, y: 15 },
  },
  {
    id: "instagram",
    name: "Instagram",
    subtitle: "Social media",
    category: "social",
    href: "/services/clinic-social-media-marketing",
    icon: Instagram,
    widePos: { x: 12.5, y: 38 },
    squarePos: { x: 15, y: 31 },
  },
  {
    id: "clinic-website",
    name: "Clinic Website",
    subtitle: "Your own channel",
    category: "search",
    href: "/services/medical-clinic-healthcare-website-design",
    icon: Globe,
    widePos: { x: 31.5, y: 40 },
    squarePos: { x: 38, y: 31 },
  },
  {
    id: "perplexity",
    name: "Perplexity",
    subtitle: "AI search",
    category: "ai",
    href: "/services/medical-seo-geo-aeo",
    icon: Eye,
    widePos: { x: 68.5, y: 40 },
    squarePos: { x: 62, y: 31 },
  },
  {
    id: "gemini",
    name: "Gemini",
    subtitle: "AI search",
    category: "ai",
    href: "/services/medical-seo-geo-aeo",
    icon: Sparkles,
    widePos: { x: 87.5, y: 38 },
    squarePos: { x: 85, y: 31 },
  },
  {
    id: "facebook",
    name: "Facebook",
    subtitle: "Social media",
    category: "social",
    href: "/services/clinic-social-media-marketing",
    icon: Users,
    widePos: { x: 16, y: 61 },
    squarePos: { x: 15, y: 55 },
  },
  {
    id: "microsoft-copilot",
    name: "Microsoft Copilot",
    subtitle: "AI search",
    category: "ai",
    href: "/services/chatgpt-ai-advertising-for-clinics",
    icon: Bot,
    widePos: { x: 84, y: 61 },
    squarePos: { x: 85, y: 55 },
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    subtitle: "Patient enquiries",
    category: "search",
    href: "/contact",
    icon: MessageCircle,
    widePos: { x: 31.5, y: 74 },
    squarePos: { x: 38, y: 86 },
  },
  {
    id: "meta-ads",
    name: "Meta Ads",
    subtitle: "Paid advertising",
    category: "paid",
    href: "/services/meta-ads-for-clinics",
    icon: Megaphone,
    widePos: { x: 68.5, y: 74 },
    squarePos: { x: 62, y: 86 },
  },
  {
    id: "google-ads",
    name: "Google Ads",
    subtitle: "Paid advertising",
    category: "paid",
    href: "/services/google-ads-for-clinics",
    icon: Target,
    widePos: { x: 50, y: 87 },
    squarePos: { x: 50, y: 72 },
  },
  {
    id: "tiktok",
    name: "TikTok",
    subtitle: "Social media",
    category: "social",
    href: "/services/clinic-social-media-marketing",
    icon: Music2,
    widePos: { x: 12.5, y: 82 },
    squarePos: { x: 15, y: 86 },
  },
  {
    id: "youtube",
    name: "YouTube",
    subtitle: "Video",
    category: "social",
    href: "/services/clinic-social-media-marketing",
    icon: Youtube,
    widePos: { x: 87.5, y: 82 },
    squarePos: { x: 85, y: 86 },
  },
];

const CATEGORY_ORDER: ChannelCategory[] = ["search", "ai", "social", "paid"];

interface PatientDiscoveryMapProps {
  variant?: "wide" | "square";
  className?: string;
}

export function PatientDiscoveryMap({
  variant = "wide",
  className,
}: PatientDiscoveryMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<ChannelCategory | null>(
    null
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const isSquare = variant === "square";
  const centerX = 50;
  const centerY = isSquare ? 55 : 53;
  const fallbackHubImage = isSquare
    ? "/images/brand/platform-hub-square.webp"
    : "/images/brand/platform-hub-wide.webp";
  const fallbackHubAlt =
    "Fiture Health connected to Google, Google Maps, ChatGPT, Gemini, Perplexity, Copilot, Instagram, Facebook, TikTok, YouTube, Google Ads, Meta Ads, clinic website and WhatsApp";

  useEffect(() => {
    const scope = containerRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const hub = scope.querySelector(".gsap-map-hub");
      const rings = scope.querySelectorAll(".gsap-map-ring");
      const lines = scope.querySelectorAll<SVGLineElement>(".gsap-map-spoke");
      const nodes = scope.querySelectorAll(".gsap-map-node");
      const pulses = scope.querySelectorAll<SVGCircleElement>(".gsap-map-pulse");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top 92%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      // Keep content visible by default (never trap nodes at opacity 0)
      if (hub) {
        tl.fromTo(
          hub,
          { scale: 0.95 },
          { scale: 1, duration: 0.55, clearProps: "transform" },
          0
        );
      }

      if (rings.length) {
        tl.fromTo(
          rings,
          { scale: 0.94, transformOrigin: "50% 50%" },
          {
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            clearProps: "transform",
          },
          0.05
        );
      }

      if (lines.length) {
        tl.fromTo(
          lines,
          { strokeDashoffset: 6 },
          { strokeDashoffset: 0, duration: 0.75, stagger: 0.02 },
          0.08
        );
      }

      if (nodes.length) {
        tl.fromTo(
          nodes,
          { y: 10, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: { amount: 0.35, from: "center" },
            clearProps: "transform",
          },
          0.1
        );
      }

      // Subtle living signal pulses along spokes (pauses offscreen via ScrollTrigger)
      const pulseTweens: gsap.core.Tween[] = [];
      pulses.forEach((dot, idx) => {
        const x1 = Number(dot.dataset.x1 ?? centerX);
        const y1 = Number(dot.dataset.y1 ?? centerY);
        const x2 = Number(dot.dataset.x2 ?? centerX);
        const y2 = Number(dot.dataset.y2 ?? centerY);

        gsap.set(dot, { attr: { cx: x1, cy: y1 }, opacity: 0 });
        const tw = gsap.to(dot, {
          attr: { cx: x2, cy: y2 },
          keyframes: [
            { opacity: 0, duration: 0 },
            { opacity: 0.9, duration: 0.35 },
            { opacity: 0.9, duration: 1.55 },
            { opacity: 0, duration: 0.5 },
          ],
          duration: 2.4,
          delay: 0.6 + idx * 0.55,
          repeat: -1,
          repeatDelay: 1.4,
          ease: "power1.inOut",
        });
        pulseTweens.push(tw);
      });

      ScrollTrigger.create({
        trigger: scope,
        start: "top bottom",
        end: "bottom top",
        onLeave: () => pulseTweens.forEach((t) => t.pause()),
        onLeaveBack: () => pulseTweens.forEach((t) => t.pause()),
        onEnter: () => pulseTweens.forEach((t) => t.resume()),
        onEnterBack: () => pulseTweens.forEach((t) => t.resume()),
      });
    }, scope);

    return () => ctx.revert();
  }, [centerX, centerY]);

  const isHighlighted = (node: PlatformNode) => {
    if (hoveredId) return node.id === hoveredId;
    if (activeCategory) return node.category === activeCategory;
    return true;
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "bg-grad-mint-sky relative overflow-hidden rounded-3xl border border-white/60 px-4 py-10 shadow-[0_28px_70px_-40px_rgba(7,72,82,0.28)] sm:px-8 sm:py-12",
        isSquare ? "mx-auto max-w-[780px]" : "w-full",
        className
      )}
    >
      {/* Subtle Architectural Graph Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(7, 163, 177, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(7, 163, 177, 0.065) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      {/* Soft Luminous Top-Right Mint Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#8FD6C6]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#BCE0EE]/35 blur-3xl"
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#07A3B1]">
            Where Your Patients Find You
          </p>
          <h3 className="font-heading mt-3 text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-[#1D323A] sm:text-[2rem] lg:text-[2.25rem]">
            One healthcare marketing strategy.
            <br />
            Everywhere patients search, scroll and ask.
          </h3>
        </div>

        {/* Reduced-motion and no-JS static client artwork fallback (07 §5) */}
        <noscript>
          <div className="mt-8 overflow-hidden rounded-2xl">
            <img
              src={fallbackHubImage}
              alt={fallbackHubAlt}
              className="mx-auto h-auto w-full max-w-4xl object-contain"
            />
          </div>
        </noscript>
        <div className="mt-8 hidden overflow-hidden rounded-2xl motion-reduce:block">
          <img
            src={fallbackHubImage}
            alt={fallbackHubAlt}
            className="mx-auto h-auto w-full max-w-4xl object-contain"
          />
        </div>

        {/* ============================================================
         * DESKTOP & IPAD RADIAL GRAPH (md+) — Exact Wide / Square Map
         * ============================================================ */}
        <div
          className={cn(
            "relative mx-auto mt-8 hidden w-full md:block motion-reduce:hidden",
            isSquare
              ? "aspect-[1/0.94] max-w-[720px]"
              : "aspect-[16/9] max-w-[1060px] lg:aspect-[16/8.4]"
          )}
        >
          {/* SVG Concentric Rings + Dashed Spokes + Travelling Signal Dots */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Subtle Concentric Orbital Rings */}
            <ellipse
              cx={centerX}
              cy={centerY}
              rx={isSquare ? 18 : 16}
              ry={isSquare ? 18 : 22}
              fill="none"
              stroke="rgba(7, 163, 177, 0.16)"
              strokeWidth="0.22"
              className="gsap-map-ring"
            />
            <ellipse
              cx={centerX}
              cy={centerY}
              rx={isSquare ? 31 : 29}
              ry={isSquare ? 31 : 36}
              fill="none"
              stroke="rgba(7, 163, 177, 0.13)"
              strokeWidth="0.22"
              className="gsap-map-ring"
            />
            <ellipse
              cx={centerX}
              cy={centerY}
              rx={isSquare ? 43 : 42}
              ry={isSquare ? 42 : 47}
              fill="none"
              stroke="rgba(7, 163, 177, 0.1)"
              strokeWidth="0.22"
              className="gsap-map-ring"
            />

            {/* Dashed Radial Connector Lines */}
            {PLATFORM_NODES.map((node) => {
              const pos = isSquare ? node.squarePos : node.widePos;
              const cat = CATEGORY_META[node.category];
              const lit = isHighlighted(node);
              return (
                <line
                  key={`spoke-${node.id}`}
                  x1={centerX}
                  y1={centerY}
                  x2={pos.x}
                  y2={pos.y}
                  stroke={lit ? cat.strokeColor : "#9AC5C8"}
                  strokeOpacity={lit ? 0.52 : 0.18}
                  strokeWidth={lit && (hoveredId || activeCategory) ? "0.42" : "0.26"}
                  strokeDasharray="1.1 1.1"
                  className="gsap-map-spoke transition-all duration-300"
                />
              );
            })}

            {/* Living GSAP Signal Pulses travelling along key spokes */}
            {PLATFORM_NODES.filter((_, i) => i % 3 === 0).map((node) => {
              const pos = isSquare ? node.squarePos : node.widePos;
              const cat = CATEGORY_META[node.category];
              return (
                <circle
                  key={`pulse-${node.id}`}
                  r="0.65"
                  fill={cat.dotColor}
                  data-x1={centerX}
                  data-y1={centerY}
                  data-x2={pos.x}
                  data-y2={pos.y}
                  className="gsap-map-pulse"
                />
              );
            })}
          </svg>

          {/* Center Fiture Health Hub */}
          <div
            className="gsap-map-hub absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${centerX}%`, top: `${centerY}%` }}
          >
            <div className="relative flex h-20 w-24 items-center justify-center rounded-2xl border-2 border-[#8FD6C6]/75 bg-white px-3 shadow-[0_18px_40px_-14px_rgba(7,163,177,0.34)] sm:h-24 sm:w-28 lg:h-[104px] lg:w-[122px]">
              <img
                src={MEDIA_ASSETS.brandLogoWordmark.src}
                alt="Fiture Health"
                className="h-7 w-auto object-contain lg:h-8"
              />
            </div>
          </div>

          {/* 14 Positioned Platform Cards */}
          {PLATFORM_NODES.map((node) => {
            const pos = isSquare ? node.squarePos : node.widePos;
            const Icon = node.icon;
            const cat = CATEGORY_META[node.category];
            const lit = isHighlighted(node);

            return (
              <div
                key={node.id}
                className="gsap-map-node absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                <Link
                  href={node.href}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                  className={cn(
                    "glass-chip group flex items-center gap-2 !rounded-2xl bg-white/75 px-2.5 py-2 shadow-[0_10px_28px_-14px_rgba(7,72,82,0.24)] transition-all duration-300 lg:gap-2.5 lg:px-3.5 lg:py-2.5",
                    isSquare
                      ? "w-max min-w-[138px] max-w-[168px] lg:min-w-[152px] lg:max-w-[180px]"
                      : "w-max min-w-[142px] max-w-[172px] lg:min-w-[164px] lg:max-w-[192px]",
                    lit
                      ? "border-white/75 opacity-100 hover:-translate-y-0.5 hover:border-[#07A3B1] hover:shadow-[0_16px_34px_-14px_rgba(7,72,82,0.35)]"
                      : "border-transparent opacity-30"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 lg:h-8 lg:w-8",
                      cat.iconBg,
                      cat.iconColor
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={1.85} />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block whitespace-nowrap text-[11px] font-semibold text-[#1D323A] group-hover:text-[#07A3B1] lg:text-[13px]">
                      {node.name}
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap text-[9.5px] text-[#5C7278] lg:text-[11px]">
                      {node.subtitle}
                    </span>
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* ============================================================
         * MOBILE RESPONSIVE LAYOUT (< md) — Zero Overlap Hub + Grid
         * ============================================================ */}
        <div className="mt-8 flex flex-col items-center md:hidden">
          {/* Center Hub Tile */}
          <div className="gsap-map-hub flex h-20 w-36 items-center justify-center rounded-2xl border-2 border-[#8FD6C6]/75 bg-white px-4 shadow-[0_14px_30px_-12px_rgba(7,163,177,0.3)]">
            <img
              src={MEDIA_ASSETS.brandLogoWordmark.src}
              alt="Fiture Health"
              className="h-7 w-auto object-contain"
            />
          </div>

          <div
            aria-hidden="true"
            className="h-6 w-px border-l border-dashed border-[#07A3B1]/55"
          />

          {/* 4 Grouped Categories for Crisp Mobile Legibility */}
          <div className="w-full space-y-5">
            {CATEGORY_ORDER.filter(
              (catKey) => !activeCategory || activeCategory === catKey
            ).map((catKey) => {
              const cat = CATEGORY_META[catKey];
              const groupNodes = PLATFORM_NODES.filter(
                (n) => n.category === catKey
              );
              return (
                <div key={catKey}>
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1D323A]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: cat.dotColor }}
                    />
                    <span>{cat.label}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {groupNodes.map((node) => {
                      const Icon = node.icon;
                      return (
                        <Link
                          key={node.id}
                          href={node.href}
                          className="gsap-map-node flex items-center gap-2.5 rounded-xl border border-[#CFE6E3] bg-white/95 px-3 py-2.5 shadow-[0_8px_20px_-14px_rgba(29,50,58,0.2)] transition-colors hover:border-[#07A3B1]"
                        >
                          <span
                            className={cn(
                              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                              cat.iconBg,
                              cat.iconColor
                            )}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.85} />
                          </span>
                          <span className="min-w-0 leading-tight">
                            <span className="block truncate text-xs font-semibold text-[#1D323A]">
                              {node.name}
                            </span>
                            <span className="mt-0.5 block truncate text-[10.5px] text-[#5C7278]">
                              {node.subtitle}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Category Legend (Matches Client Reference 1:1) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-t border-[#07A3B1]/12 pt-5">
          {CATEGORY_ORDER.map((catKey) => {
            const cat = CATEGORY_META[catKey];
            const isSelected = activeCategory === catKey;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() =>
                  setActiveCategory((prev) => (prev === catKey ? null : catKey))
                }
                aria-pressed={isSelected}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1 text-xs font-medium transition-all duration-200",
                  isSelected
                    ? "bg-white text-[#1D323A] shadow-sm ring-1 ring-[#07A3B1]/35"
                    : "text-[#3F4E54] hover:bg-white/70"
                )}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: cat.dotColor }}
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
          {activeCategory && (
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className="cursor-pointer text-xs font-medium text-[#07A3B1] underline underline-offset-2 hover:text-[#1D323A]"
            >
              Show all 14
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
