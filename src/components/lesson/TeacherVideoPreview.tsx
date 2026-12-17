"use client";

import { useState } from "react";
import { Play } from "lucide-react";

export interface TeacherVideoPreviewProps {
  /** YouTube video ID (e.g. "aqz-KE-bpKQ"). */
  videoId: string;
  /** Context label for accessible titles/alt text. */
  title: string;
}

/**
 * Compact, click-to-play teacher video facade rendered beside a lesson's
 * Concept text. Shows a YouTube thumbnail until clicked, then swaps to a
 * privacy-enhanced youtube-nocookie embed (no autoplay).
 */
export function TeacherVideoPreview({
  videoId,
  title,
}: TeacherVideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-border/80 bg-card/70 shadow-sm">
      <div className="relative aspect-video w-full bg-secondary">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
            title={`Teacher preview: ${title}`}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Load teacher video preview: ${title}`}
            className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- external YouTube facade thumbnail without next/image remotePatterns */}
            <img
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt={`Teacher video preview for ${title}`}
              className="h-full w-full object-cover opacity-85 transition-opacity duration-200 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-background/85 text-gold shadow-md backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-gold group-hover:text-gold-foreground">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border/60 px-3 py-2 text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          Teacher preview
        </span>
        <span className="opacity-70">Optional</span>
      </div>
    </div>
  );
}
