"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { HOME_REEL_SHOWCASE } from "@/data/home-data";
import { HOMEPAGE_REEL_CLIPS, type PortfolioVideo } from "@/data/portfolio-data";
import { useVideoModal } from "@/components/providers/VideoModalProvider";
import { cn } from "@/lib/utils";

function InlineReelPanel({
  item,
  index,
  inView,
  prefersReducedMotion,
  onReadBrief,
  dir,
}: {
  item: PortfolioVideo;
  index: number;
  inView: boolean;
  prefersReducedMotion: boolean;
  onReadBrief: () => void;
  dir?: "down" | "up" | "none";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  // Reset user pause when switching clips
  useEffect(() => {
    setUserPaused(false);
  }, [item.id]);

  // IntersectionObserver-driven autoplay only when in view and motion allowed
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (inView && !prefersReducedMotion && !userPaused) {
      const playPromise = vid.play();
      if (playPromise) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }, [inView, prefersReducedMotion, userPaused, item.src]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setUserPaused(false);
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <div
      className={cn(
        "glass-card flex w-full flex-col overflow-hidden sm:flex-row",
        dir === "down" && "reel-scroll-down",
        dir === "up" && "reel-scroll-up"
      )}
    >
      {/* Self-hosted Inline Vertical Reel Frame */}
      <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-teal-950 sm:aspect-[9/14] sm:w-[270px] xl:w-[300px]">
        <video
          ref={videoRef}
          key={item.src}
          src={item.src}
          poster={item.poster}
          muted={isMuted}
          playsInline
          loop
          preload={index === 0 ? "metadata" : "none"}
          aria-label={`${item.brand} — ${item.contentType}`}
          className="h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-teal-950/20" />

        <span className="glass-chip absolute top-4 left-4 inline-flex items-center px-3 py-1 text-xs font-medium text-teal-900">
          {item.contentType}
        </span>

        {/* Keyboard-accessible video controls */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play video"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-teal-900 shadow-md transition-colors hover:bg-teal-700 hover:text-white"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-teal-900 shadow-md transition-colors hover:bg-teal-700 hover:text-white"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="glass-card--teal absolute inset-x-3 bottom-3 rounded-2xl p-4">
          <p className="text-xs font-medium text-mint-cta">{item.contentType}</p>
          <p className="font-heading mt-0.5 text-lg font-medium leading-tight tracking-[-0.02em] text-white">
            {item.brand}
          </p>
        </div>
      </div>

      {/* Right-Side Brand & Content-Type Info Panel (brand + chip only, no invented claims) */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <span className="inline-flex items-center rounded-full bg-ice px-3 py-1 text-xs font-medium text-teal-800">
            {item.contentType}
          </span>
          <h3 className="font-heading mt-4 text-2xl font-medium tracking-[-0.03em] text-[#1D323A]">
            {item.brand}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
            {HOME_REEL_SHOWCASE.body}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-teal-900/10 pt-5">
          <button
            type="button"
            onClick={togglePlay}
            className="tactile-btn tactile-btn-primary h-11 px-5 text-sm"
          >
            <span>{isPlaying ? "Pause" : "Play video"}</span>
          </button>

          <button
            type="button"
            onClick={onReadBrief}
            className="tactile-btn tactile-btn-secondary h-11 px-5 text-sm"
          >
            <span>Full preview</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ClinicalImpactSection() {
  const { openVideo } = useVideoModal();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollDir, setScrollDir] = useState<"down" | "up" | "none">("none");
  const [inView, setInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIndexRef = useRef(0);
  const programmaticScrollTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  useEffect(() => {
    setPrefersReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      if (isProgrammaticScrollRef.current) return;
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
      if (programmaticScrollTimerRef.current) {
        window.clearTimeout(programmaticScrollTimerRef.current);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleSelectClip = (idx: number) => {
    setScrollDir(idx > activeIndex ? "down" : "up");
    prevIndexRef.current = idx;
    setActiveIndex(idx);

    const node = itemRefs.current[idx];
    if (!node) return;

    // Position the selected card cleanly in the active trigger band
    const rect = node.getBoundingClientRect();
    const targetY = Math.max(
      0,
      rect.top + window.scrollY - window.innerHeight * 0.42
    );

    isProgrammaticScrollRef.current = true;
    if (programmaticScrollTimerRef.current) {
      window.clearTimeout(programmaticScrollTimerRef.current);
    }

    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    programmaticScrollTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, prefersReducedMotion ? 50 : 650);
  };

  const activeItem = HOMEPAGE_REEL_CLIPS[activeIndex] ?? HOMEPAGE_REEL_CLIPS[0];

  const handleReadBrief = (item: PortfolioVideo) => {
    openVideo({
      title: `${item.brand} — ${item.contentType}`,
      brand: item.brand,
      contentType: item.contentType,
      src: item.src,
      poster: item.poster,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="clinical-impact"
      data-nav-theme="light"
      className="bg-grad-ice relative z-10 w-full scroll-mt-[var(--header-height)] overflow-x-clip py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-10 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="gridora-eyebrow">{HOME_REEL_SHOWCASE.eyebrow}</span>
            <h2 className="font-heading mt-3 text-[2rem] font-medium leading-[1.1] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem]">
              {HOME_REEL_SHOWCASE.heading}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-ink-secondary">
              {HOME_REEL_SHOWCASE.body}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {HOME_REEL_SHOWCASE.contentTypes.map((ct) => (
                <span
                  key={ct}
                  className="glass-chip px-3 py-1 text-xs font-medium text-teal-900"
                >
                  {ct}
                </span>
              ))}
            </div>
          </div>
          <div className="shrink-0">
            <Link
              href="/portfolio/social-media-marketing"
              className="group inline-flex items-center gap-2 text-sm font-medium text-teal-700 transition-colors hover:text-[#1D323A]"
            >
              <span>View Our Portfolio ↗</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Desktop 2-Column Sticky Split (v2 per-card switch preserved) */}
        <div className="mt-14 hidden items-start gap-10 lg:grid lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {HOMEPAGE_REEL_CLIPS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => handleSelectClip(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectClip(idx);
                    }
                  }}
                  className={cn(
                    "cursor-pointer rounded-3xl p-6 transition-all duration-300",
                    isSelected
                      ? "glass-card border-[#07A3B1]/45 shadow-[0_18px_36px_-22px_rgba(7,72,82,0.28)]"
                      : "border border-transparent bg-white/35 opacity-75 hover:bg-white/60 hover:opacity-100"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-xs font-medium text-teal-700">
                      0{idx + 1} · {item.contentType}
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        isSelected ? "bg-[#07A3B1]" : "bg-teal-900/20"
                      )}
                    />
                  </div>
                  <h3 className="font-heading mt-2 text-xl font-medium tracking-[-0.02em] text-[#1D323A]">
                    {item.brand}
                  </h3>
                </div>
              );
            })}
          </div>

          <div className="sticky top-28 lg:col-span-7">
            {activeItem && (
              <InlineReelPanel
                item={activeItem}
                index={activeIndex}
                inView={inView}
                prefersReducedMotion={prefersReducedMotion}
                onReadBrief={() => handleReadBrief(activeItem)}
                dir={scrollDir}
              />
            )}
          </div>
        </div>

        {/* Mobile / Tablet Stacked Showcase */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:hidden">
          {HOMEPAGE_REEL_CLIPS.map((item, idx) => (
            <InlineReelPanel
              key={item.id}
              item={item}
              index={idx}
              inView={inView && idx === 0}
              prefersReducedMotion={prefersReducedMotion}
              onReadBrief={() => handleReadBrief(item)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
