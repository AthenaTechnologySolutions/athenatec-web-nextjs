"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronsRight, Pause, Play } from "lucide-react";
import { internalHref } from "@/lib/seo";

type HeroSectionProps = {
  title: string;
  description?: string;
  image?: string;
  video?: string;
  videoMaxSeconds?: number;
  buttonText?: string;
  buttonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  align?: "center" | "left";
  contentClassName?: string;
};

export default function HeroSection({
  title,
  description,
  image,
  video,
  videoMaxSeconds,
  buttonText,
  buttonLink,
  secondaryButtonText,
  secondaryButtonLink,
  align = "center",
  contentClassName = "",
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const isLeft = align === "left" || Boolean(video);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isPlaying) {
      vid.pause();
      setIsPlaying(false);
    } else {
      vid.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-[#060d1b] pt-[72px] text-white sm:min-h-[680px] lg:min-h-[740px]">
      <div className="absolute inset-0">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover object-[76%_center] opacity-100 lg:object-center"
          />
        ) : (
          !video && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(135deg,#163a6b_0%,#1c4584_45%,#17ACE4_100%)]"
            />
          )
        )}

        {video && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop={!videoMaxSeconds}
            playsInline
            preload="auto"
            poster={image}
            onTimeUpdate={() => {
              const vid = videoRef.current;
              if (!vid || !videoMaxSeconds) return;
              if (vid.currentTime >= videoMaxSeconds) {
                vid.currentTime = 0;
                if (isPlaying) {
                  vid.play().catch(() => {});
                }
              }
            }}
            className="absolute inset-0 h-full w-full object-cover object-[76%_center] opacity-100 brightness-[1.14] contrast-[1.07] saturate-[1.10] transform-gpu lg:object-center"
          >
            <source src={video} type="video/mp4" />
          </video>
        )}

        {/* Left-focused scrims so the right side stays open for the background video */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            video
              ? "bg-[linear-gradient(95deg,rgba(4,10,24,0.62)_0%,rgba(4,10,24,0.34)_40%,rgba(23,172,228,0.08)_66%,transparent_88%)]"
              : "bg-[linear-gradient(90deg,rgba(2,7,33,0.78),rgba(2,7,33,0.42),rgba(2,7,33,0.16))]"
          }`}
        />
        {video && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,24,0.22)_0%,transparent_20%,transparent_78%,rgba(4,10,24,0.36)_100%)]"
          />
        )}
      </div>

      {/* Foreground Content */}
      <div className={`relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 ${contentClassName}`}>
        <div
          className={`space-y-5 ${
            isLeft
              ? "max-w-xl lg:max-w-[620px]"
              : "max-w-3xl"
          }`}
        >
          <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(4,10,24,0.95)] sm:text-5xl lg:text-[52px]">
            {title}
          </h1>

          {description && (
            <p className="max-w-lg text-base leading-relaxed text-slate-100 drop-shadow-[0_2px_14px_rgba(4,10,24,0.95)] [text-shadow:0_2px_12px_rgba(4,10,24,0.9)] sm:text-lg">
              {description}
            </p>
          )}

          {(buttonText && buttonLink) ||
          (secondaryButtonText && secondaryButtonLink) ||
          video ? (
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {buttonText && buttonLink && (
                <Link
                  href={internalHref(buttonLink)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1c4584] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(23,172,228,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#17ace4] hover:text-white sm:px-6"
                >
                  <span>{buttonText}</span>
                  <ChevronsRight size={16} />
                </Link>
              )}
              {secondaryButtonText && secondaryButtonLink && (
                <Link
                  href={internalHref(secondaryButtonLink)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.08] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#17ace4] hover:bg-white/15"
                >
                  <span>{secondaryButtonText}</span>
                  <ArrowRight size={15} />
                </Link>
              )}
              {video && (
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={
                    isPlaying ? "Pause background video" : "Play background video"
                  }
                  title={
                    isPlaying ? "Pause background video" : "Play background video"
                  }
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#060d1b]/75 text-white backdrop-blur-md transition hover:border-[#17ace4] hover:bg-[#17ace4] hover:text-white"
                >
                  {isPlaying ? (
                    <Pause size={15} />
                  ) : (
                    <Play size={15} className="ml-0.5" />
                  )}
                </button>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
