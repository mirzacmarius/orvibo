"use client";

import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/orvibo/assetUrl";

interface Props {
  className?: string;
  src: string;
  poster?: string;
  title?: string;
  autoPlayWhenVisible?: boolean;
  /** When false, the film plays once the first time it is seen and stops on its last frame. */
  loop?: boolean;
  /** When true, omit the layout wrapper so section components can size the video directly. */
  bare?: boolean;
}

export function MarketingVideo({
  className,
  src,
  poster,
  title,
  autoPlayWhenVisible = true,
  loop = true,
  bare = false,
}: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [canPlay, setCanPlay] = useState(false);
  const [failed, setFailed] = useState(false);
  /** Films start loading only when they come within a screen of the viewport. */
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [near]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver | null = null;

    function pause() {
      try {
        ref.current?.pause();
      } catch {
        // ignore
      }
    }

    async function play() {
      if (!autoPlayWhenVisible || ref.current?.ended) return;
      try {
        await ref.current?.play();
      } catch {
        // Autoplay policies can block; user can play manually.
      }
    }

    observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry) return;
        if (entry.isIntersecting) void play();
        else pause();
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [autoPlayWhenVisible]);

  const video = (
    <video
      ref={ref}
      className={className}
      muted
      playsInline
      loop={loop}
      preload={near ? "metadata" : "none"}
      poster={poster ? assetUrl(poster) : undefined}
      aria-label={title}
      onCanPlay={() => setCanPlay(true)}
      onError={() => setFailed(true)}
    >
      <source src={assetUrl(src)} type="video/mp4" />
    </video>
  );

  if (bare) return video;

  return (
    <div className="relative">
      {video}

      {!canPlay && !failed ? (
        <div
          className="absolute inset-0 bg-black/20 animate-pulse"
          aria-hidden
        />
      ) : null}

      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-sm">
          Failed to load video
        </div>
      ) : null}
    </div>
  );
}
