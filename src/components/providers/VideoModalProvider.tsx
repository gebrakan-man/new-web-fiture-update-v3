"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { X, ArrowUpRight } from "lucide-react";
import type { FeaturedVideoItem } from "@/data/site-data";

interface VideoModalContextValue {
  openVideo: (video: FeaturedVideoItem) => void;
  closeVideo: () => void;
}

const VideoModalContext = createContext<VideoModalContextValue>({
  openVideo: () => {},
  closeVideo: () => {},
});

export function useVideoModal() {
  return useContext(VideoModalContext);
}

export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [activeVideo, setActiveVideo] = useState<FeaturedVideoItem | null>(
    null
  );

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo]);

  return (
    <VideoModalContext.Provider
      value={{
        openVideo: (v) => setActiveVideo(v),
        closeVideo: () => setActiveVideo(null),
      }}
    >
      {children}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06151A]/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.filmTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#07191F] text-[#E8F3F1] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-mono-tech text-xs text-[#8FD6C6]">
                  {activeVideo.client} · {activeVideo.specialty} ·{" "}
                  {activeVideo.duration}
                </p>
                <p className="font-heading text-base font-medium text-white">
                  {activeVideo.filmTitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-[#A4C0C6] transition-colors hover:bg-white/10 hover:text-white sm:inline-flex"
                >
                  <span>YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-[#07191F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.filmTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </VideoModalContext.Provider>
  );
}
