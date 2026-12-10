"use client";

import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteFilm, SiteImage } from "@/lib/orvibo/siteMedia";
import { useOrviboVideo } from "../../OrviboVideoProvider";
import { PauseIcon, PlayIcon } from "../../ui/icons";
import { siteButton } from "../../ui/siteButton";

export interface HeroSlide {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  lead: string;
  cta: { href: string; label: string };
  /** "Watch the film" button. */
  film?: { src: string; label: string };
  /** A looping film, or a still photograph that slowly settles. */
  media: { film: SiteFilm } | { image: SiteImage };
  /** How long the slide shows, in ms. */
  duration: number;
}

interface HomeHeroProps {
  slides: HeroSlide[];
  label: string;
  pauseLabel: string;
  playLabel: string;
}

/**
 * The home page's full-screen highlights (global.orvibo.com): slides that fade
 * into each other, tabs with a progress bar, and a pause button. Only the
 * shown slide loads its film; phones get the 540 × 960 copies.
 */
export function HomeHero({
  slides,
  label,
  pauseLabel,
  playLabel,
}: HomeHeroProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // films load only after hydration, once the screen size is known
  const [phone, setPhone] = useState<boolean | null>(null);
  const [loaded, setLoaded] = useState<number[]>([0]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const { openVideo } = useOrviboVideo();

  useEffect(() => {
    const phoneQuery = window.matchMedia("(max-width: 760px)");
    const update = () => setPhone(phoneQuery.matches);
    update();
    phoneQuery.addEventListener("change", update);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react/set-state-in-effect -- the browser's setting is known only after hydration
      setPaused(true);
    }
    return () => phoneQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react/set-state-in-effect -- marks a slide's film as loaded once it has been shown
    setLoaded((list) => (list.includes(active) ? list : [...list, active]));
  }, [active]);

  // play the shown slide's film from the start, stop the others
  useEffect(() => {
    videos.current.forEach((video, index) => {
      if (!video) return;
      if (index === active && !paused) {
        if (video.dataset.slide !== String(active) || video.ended)
          video.currentTime = 0;
        video.dataset.slide = String(active);
        void video.play().catch(() => null);
      } else {
        video.pause();
      }
    });
    // eslint-disable-next-line react/exhaustive-effect-dependencies -- loaded and phone mount new <video> elements, which must start too
  }, [active, paused, loaded, phone]);

  const next = useCallback(
    () => setActive((index) => (index + 1) % slides.length),
    [slides.length],
  );

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className="relative h-[100svh] max-h-[1080px] min-h-[620px] overflow-hidden bg-black text-white max-[760px]:max-h-none max-[760px]:min-h-[560px]"
    >
      {slides.map((slide, index) => {
        const on = index === active;
        const Title = index === 0 ? "h1" : "h2";
        return (
          <div
            aria-hidden={!on}
            aria-roledescription="slide"
            className={cn(
              "absolute inset-0 transition-[opacity,visibility] duration-1000 ease-ov",
              on
                ? "visible z-[1] opacity-100"
                : "invisible z-0 opacity-0 delay-0",
            )}
            key={slide.id}
          >
            <div className="ov-hero-media absolute inset-0 overflow-hidden bg-black">
              {"film" in slide.media ? (
                <>
                  <picture>
                    <source
                      media="(max-width: 760px)"
                      srcSet={slide.media.film.phonePoster}
                    />
                    <img
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                      decoding="async"
                      fetchPriority={index === 0 ? "high" : undefined}
                      height={slide.media.film.poster.height}
                      loading={index === 0 ? "eager" : "lazy"}
                      src={slide.media.film.poster.src}
                      width={slide.media.film.poster.width}
                    />
                  </picture>
                  {phone !== null && loaded.includes(index) ? (
                    <video
                      className="ov-hero-video absolute inset-0 h-full w-full object-cover"
                      loop
                      muted
                      onCanPlay={(event) =>
                        event.currentTarget.classList.add("is-ready")
                      }
                      playsInline
                      poster={
                        phone
                          ? slide.media.film.phonePoster
                          : slide.media.film.poster.src
                      }
                      preload="auto"
                      ref={(node) => {
                        videos.current[index] = node;
                      }}
                      src={
                        phone ? slide.media.film.phoneSrc : slide.media.film.src
                      }
                    />
                  ) : null}
                </>
              ) : (
                <img
                  alt=""
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover",
                    on && !paused && "animate-ov-settle",
                  )}
                  decoding="async"
                  height={slide.media.image.height}
                  loading="lazy"
                  sizes="100vw"
                  src={slide.media.image.src}
                  srcSet={slide.media.image.srcSet}
                  style={
                    slide.media.image.position
                      ? { objectPosition: slide.media.image.position }
                      : undefined
                  }
                  width={slide.media.image.width}
                />
              )}
            </div>
            <div className="ov-hero-copy ov-wrap absolute inset-x-0 bottom-[96px] min-[761px]:bottom-[clamp(96px,12vh,128px)]">
              <p className="ov-eyebrow text-[rgba(255,255,255,0.78)] max-[760px]:text-[11.5px] max-[760px]:tracking-[0.16em]">
                {slide.eyebrow}
              </p>
              <Title className="ov-display mt-[14px] max-w-[16ch] max-[760px]:text-[clamp(34px,9.6vw,46px)]">
                {slide.title}
              </Title>
              <p className="ov-lead mt-[14px] max-w-[46ch] text-[rgba(255,255,255,0.82)] max-[760px]:text-[15.5px]">
                {slide.lead}
              </p>
              <div className="mt-[28px] flex flex-wrap gap-[10px] min-[761px]:gap-[12px]">
                <NextLink
                  className={cn(
                    siteButton("light"),
                    "max-[760px]:flex-[1_1_auto]",
                  )}
                  href={slide.cta.href}
                >
                  {slide.cta.label}
                </NextLink>
                {slide.film ? (
                  <button
                    className={cn(
                      siteButton("lineLight"),
                      "max-[760px]:flex-[1_1_auto]",
                    )}
                    onClick={() => {
                      setPaused(true);
                      if (slide.film) openVideo(slide.film.src);
                    }}
                    type="button"
                  >
                    <PlayIcon className="h-[14px] w-[14px]" />
                    {slide.film.label}
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
      <div className="ov-wrap absolute inset-x-0 bottom-0 z-[3] flex items-center gap-[14px] pb-[20px] min-[761px]:pb-[26px]">
        <div className="flex min-w-0 flex-1 gap-[clamp(10px,2vw,28px)] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {slides.map((slide, index) => (
            <button
              aria-current={index === active ? "true" : undefined}
              className={cn(
                "ov-hero-tab relative min-w-[72px] flex-[1_1_0] cursor-pointer whitespace-nowrap border-0 bg-transparent pt-[12px] text-left text-[12.5px] font-medium leading-[1.2] min-[761px]:min-w-[84px] min-[761px]:text-[13.5px]",
                index === active
                  ? "text-white"
                  : "text-[rgba(255,255,255,0.6)] hover:text-white",
              )}
              key={slide.id}
              onClick={() => setActive(index)}
              type="button"
            >
              <span
                className="ov-hero-bar"
                data-state={
                  index === active ? "on" : index < active ? "seen" : undefined
                }
                onAnimationEnd={index === active ? next : undefined}
                style={{
                  animationDuration: `${slide.duration}ms`,
                  animationPlayState: paused ? "paused" : "running",
                }}
              />
              {slide.tab}
            </button>
          ))}
        </div>
        <button
          aria-label={paused ? playLabel : pauseLabel}
          className="grid h-[38px] w-[38px] flex-none cursor-pointer place-items-center rounded-full border border-[rgba(255,255,255,0.35)] bg-[rgba(0,0,0,0.2)] text-white"
          onClick={() => setPaused((value) => !value)}
          type="button"
        >
          {paused ? (
            <PlayIcon className="h-[14px] w-[14px]" />
          ) : (
            <PauseIcon className="h-[14px] w-[14px]" />
          )}
        </button>
      </div>
    </section>
  );
}
