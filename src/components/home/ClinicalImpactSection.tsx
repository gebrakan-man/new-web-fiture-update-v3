"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Play, X } from "lucide-react";
import { HOME_REEL_SHOWCASE } from "@/data/home-data";
import { FEATURED_VIDEOS } from "@/data/site-data";
import { useVideoModal } from "@/components/providers/VideoModalProvider";
import { cn } from "@/lib/utils";

export interface ReelShowcaseItem {
  id: string;
  brand: string;
  contentType: string;
  videoSrc?: string;
  youtubeId?: string;
  poster: string;
}

const DEFAULT_REEL_ITEMS: ReelShowcaseItem[] = [
  {
    id: "ezra-clinic",
    brand: "EZRA Clinic",
    contentType: "Doctor Branding",
    youtubeId: "mbLZ6oZ1CsE",
    poster: "/images/reels/doctor-led-reel.jpg",
  },
  {
    id: "dermally",
    brand: "DermAlly",
    contentType: "Medical Education",
    youtubeId: "bWkwbUcJe4k",
    poster: "/images/reels/medical-education.jpg",
  },
  {
    id: "vidaskin",
    brand: "VIDASKIN",
    contentType: "Paid Advertising",
    youtubeId: "dkdUtyFPyHg",
    poster: "/images/reels/clinic-campaign.jpg",
  },
];

function InlineReelPanel({
  item,
  isPlaying,
  onPlay,
  onStop,
  onReadBrief,
  dir,
}: {
  item: ReelShowcaseItem;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
  onReadBrief: () => void;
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
      {/* Inline Playable Vertical Reel Frame (9:16, no popup) */}
      <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-teal-950 sm:aspect-[9/14] sm:w-[270px] xl:w-[300px]">
        {isPlaying ? (
          <div className="relative h-full w-full">
            {item.videoSrc ? (
              <video
                src={item.videoSrc}
                poster={item.poster}
                autoPlay
                muted
                playsInline
                loop
                controls
                className="h-full w-full object-cover"
              />
            ) : (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={`${item.brand} — ${item.contentType}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            )}
            <button
              type="button"
              onClick={onStop}
              aria-label="Close inline video player"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1D323A] shadow-md transition-colors hover:bg-teal-700 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play ${item.brand} video`}
            className="group/reel relative block h-full w-full cursor-pointer text-left"
          >
            <img
              src={item.poster}
              alt={`${item.brand} — ${item.contentType}`}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/reel:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-950/85 via-teal-950/15 to-transparent" />

            <span className="glass-chip absolute top-4 left-4 inline-flex items-center px-3 py-1 text-xs font-medium text-teal-900">
              {item.contentType}
            </span>

            <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/90 text-teal-700 shadow-xl backdrop-blur-md transition-all duration-300 group-hover/reel:scale-110 group-hover/reel:bg-teal-700 group-hover/reel:text-white">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>

            <div className="glass-card--teal absolute inset-x-3 bottom-3 rounded-2xl p-4">
              <p className="text-xs font-medium text-mint-cta">
                {item.contentType}
              </p>
              <p className="font-heading mt-0.5 text-lg font-medium leading-tight tracking-[-0.02em] text-white">
                {item.brand}
              </p>
            </div>
          </button>
        )}
      </div>

      {/* Right-Side Brand & Content-Type Info Panel (no invented metrics or captions) */}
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
            onClick={isPlaying ? onStop : onPlay}
            className="tactile-btn tactile-btn-primary h-11 px-5 text-sm"
          >
            <span>{isPlaying ? "Pause" : "Play video"}</span>
          </button>

          <button
            type="button"
            onClick={onReadBrief}
            className="tactile-btn tactile-btn-secondary h-11 px-5 text-sm"
          >
            <span>Read brief</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ClinicalImpactSection() {
  const { openVideo } = useVideoModal();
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

  const activeItem = DEFAULT_REEL_ITEMS[activeIndex] ?? DEFAULT_REEL_ITEMS[0];

  const handleReadBrief = (item: ReelShowcaseItem) => {
    const matched =
      FEATURED_VIDEOS.find(
        (v) => v.youtubeId === item.youtubeId || v.client.includes(item.brand)
      ) ?? FEATURED_VIDEOS[0];
    openVideo({
      ...matched,
      client: item.brand,
      specialty: item.contentType,
      filmTitle: item.brand,
      title: `${item.brand} — ${item.contentType}`,
      reasonToWatch: HOME_REEL_SHOWCASE.body,
      poster: item.poster,
    });
  };

  return (
    <section
      id="clinical-impact"
      data-nav-theme="light"
      className="bg-grad-ice relative z-10 w-full scroll-mt-[var(--header-height)] overflow-x-clip py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-10 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
          <span className="gridora-eyebrow">{HOME_REEL_SHOWCASE.eyebrow}</span>
          <h2 className="font-heading mt-3 text-[2.15rem] font-medium leading-[1.1] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            {HOME_REEL_SHOWCASE.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-ink-secondary sm:text-[17px]">
            {HOME_REEL_SHOWCASE.body}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {HOME_REEL_SHOWCASE.contentTypes.map((chip) => (
              <span
                key={chip}
                className="glass-chip px-3.5 py-1.5 text-xs font-medium text-teal-900 sm:text-[13px]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols): Scrolling Brand Reel Switcher */}
          <div className="lg:col-span-5">
            {DEFAULT_REEL_ITEMS.map((item, idx) => {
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
                    <span className="inline-flex items-center rounded-full bg-white/75 px-3 py-1 text-xs font-medium text-teal-800">
                      {item.contentType}
                    </span>

                    <h3 className="font-heading text-[1.85rem] font-medium leading-[1.16] tracking-[-0.025em] text-balance text-[#1D323A] sm:text-[2.2rem]">
                      {item.brand}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setScrollDir(idx > activeIndex ? "down" : "up");
                          prevIndexRef.current = idx;
                          setActiveIndex(idx);
                          setPlayingId(item.id);
                        }}
                        className="group/cta inline-flex cursor-pointer items-center gap-2.5 text-[15px] font-medium tracking-[-0.01em] text-[#1D323A] transition-colors duration-300 hover:text-teal-700"
                      >
                        <span>Play video</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1D323A]/15 text-[#1D323A] transition-colors duration-300 group-hover/cta:border-teal-700 group-hover/cta:bg-ice group-hover/cta:text-teal-700">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleReadBrief(item)}
                        className="cursor-pointer text-sm font-medium text-teal-700 underline underline-offset-4 hover:text-teal-900"
                      >
                        Read brief
                      </button>
                    </div>
                  </div>

                  {/* Mobile inline playable split card */}
                  <div className="mt-7 lg:hidden">
                    <InlineReelPanel
                      item={item}
                      isPlaying={playingId === item.id}
                      onPlay={() => setPlayingId(item.id)}
                      onStop={() => setPlayingId(null)}
                      onReadBrief={() => handleReadBrief(item)}
                    />
                  </div>
                </div>
              );
            })}

            <div className="pt-4">
              <Link
                href="/portfolio/social-media-marketing"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-900"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Column (7 cols): Sticky Inline Playable Reel */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:flex lg:flex-col">
            <InlineReelPanel
              key={activeItem.id}
              item={activeItem}
              isPlaying={playingId === activeItem.id}
              onPlay={() => setPlayingId(activeItem.id)}
              onStop={() => setPlayingId(null)}
              onReadBrief={() => handleReadBrief(activeItem)}
              dir={scrollDir}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
