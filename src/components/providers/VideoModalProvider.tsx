"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { FeaturedVideoItem } from "@/data/site-data";
import { SHOWREEL_CLIPS, type PortfolioVideo } from "@/data/portfolio-data";

export interface LocalVideoPayload {
  title: string;
  brand: string;
  contentType: string;
  src: string;
  poster: string;
}

interface VideoModalContextValue {
  openVideo: (video: FeaturedVideoItem | LocalVideoPayload) => void;
  openShowreel: (startIndex?: number) => void;
  closeVideo: () => void;
}

const VideoModalContext = createContext<VideoModalContextValue>({
  openVideo: () => {},
  openShowreel: () => {},
  closeVideo: () => {},
});

export function useVideoModal() {
  return useContext(VideoModalContext);
}

function isLocalPayload(
  v: FeaturedVideoItem | LocalVideoPayload
): v is LocalVideoPayload {
  return "src" in v && typeof v.src === "string";
}

export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [playlist, setPlaylist] = useState<LocalVideoPayload[] | null>(null);
  const [playlistIdx, setPlaylistIdx] = useState(0);
  const [fallbackYoutube, setFallbackYoutube] =
    useState<FeaturedVideoItem | null>(null);

  const isOpen = Boolean(playlist || fallbackYoutube);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPlaylist(null);
        setFallbackYoutube(null);
      } else if (playlist && playlist.length > 1 && e.key === "ArrowRight") {
        setPlaylistIdx((i) => (i + 1) % playlist.length);
      } else if (playlist && playlist.length > 1 && e.key === "ArrowLeft") {
        setPlaylistIdx((i) => (i - 1 + playlist.length) % playlist.length);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, playlist]);

  const openVideo = (v: FeaturedVideoItem | LocalVideoPayload) => {
    if (isLocalPayload(v)) {
      setFallbackYoutube(null);
      setPlaylist([v]);
      setPlaylistIdx(0);
    } else {
      // Prefer local showreel clip if matching brand, else keep YouTube fallback
      setPlaylist(null);
      setFallbackYoutube(v);
    }
  };

  const openShowreel = (startIndex = 0) => {
    const items: LocalVideoPayload[] = SHOWREEL_CLIPS.map(
      (c: PortfolioVideo) => ({
        title: `${c.brand} — ${c.contentType}`,
        brand: c.brand,
        contentType: c.contentType,
        src: c.src,
        poster: c.poster,
      })
    );
    setFallbackYoutube(null);
    setPlaylist(items);
    setPlaylistIdx(startIndex % Math.max(items.length, 1));
  };

  const closeVideo = () => {
    setPlaylist(null);
    setFallbackYoutube(null);
  };

  const currentLocal = playlist ? playlist[playlistIdx] ?? playlist[0] : null;

  return (
    <VideoModalContext.Provider
      value={{
        openVideo,
        openShowreel,
        closeVideo,
      }}
    >
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-teal-950/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={
            currentLocal
              ? currentLocal.title
              : fallbackYoutube?.filmTitle ?? "Video player"
          }
          onClick={(e) => {
            if (e.target === e.currentTarget) closeVideo();
          }}
        >
          <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-teal-950 text-[#E8F3F1] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-mono-tech text-xs text-mint-cta">
                  {currentLocal
                    ? `${currentLocal.brand} · ${currentLocal.contentType}${
                        playlist && playlist.length > 1
                          ? ` · ${playlistIdx + 1}/${playlist.length}`
                          : ""
                      }`
                    : `${fallbackYoutube?.client} · ${fallbackYoutube?.specialty}`}
                </p>
                <p className="font-heading text-base font-medium text-white">
                  {currentLocal
                    ? playlist && playlist.length > 1
                      ? "Fiture Health Showreel"
                      : currentLocal.brand
                    : fallbackYoutube?.filmTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeVideo}
                aria-label="Close"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-teal-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {currentLocal ? (
              <div className="bg-teal-950">
                <div className="relative flex max-h-[72svh] w-full items-center justify-center bg-teal-950">
                  <video
                    key={currentLocal.src}
                    src={currentLocal.src}
                    poster={currentLocal.poster}
                    autoPlay
                    muted
                    playsInline
                    controls
                    onEnded={() => {
                      if (playlist && playlist.length > 1) {
                        setPlaylistIdx((i) => (i + 1) % playlist.length);
                      }
                    }}
                    aria-label={currentLocal.title}
                    className="max-h-[72svh] w-full object-contain"
                  />
                </div>

                {playlist && playlist.length > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {playlist.map((clip, i) => (
                        <button
                          key={clip.src}
                          type="button"
                          onClick={() => setPlaylistIdx(i)}
                          className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                            i === playlistIdx
                              ? "bg-teal-700 text-white"
                              : "bg-white/10 text-ice-100 hover:bg-white/20"
                          }`}
                        >
                          {clip.brand}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setPlaylistIdx(
                            (i) => (i - 1 + playlist.length) % playlist.length
                          )
                        }
                        aria-label="Previous"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/15"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPlaylistIdx((i) => (i + 1) % playlist.length)
                        }
                        aria-label="Next"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/15"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : fallbackYoutube ? (
              <div className="aspect-video w-full bg-teal-950">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${fallbackYoutube.youtubeId}?autoplay=1&rel=0`}
                  title={fallbackYoutube.filmTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : null}
          </div>
        </div>
      )}
    </VideoModalContext.Provider>
  );
}
