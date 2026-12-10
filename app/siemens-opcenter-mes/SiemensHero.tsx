"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronsRight, Pause, Play } from "lucide-react";
import { internalHref } from "@/lib/seo";

/** Modern full-bleed video hero for the Siemens Opcenter MES Implementation page. */
export default function SiemensHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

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
    <section className="relative flex min-h-[540px] w-full items-center overflow-hidden bg-[#000028] pt-[72px] sm:min-h-[600px] lg:min-h-[640px]">
      {/* Poster Image + Background Video */}
      <div className="absolute inset-0">
        <Image
          src="/assets/images/siemens-alliance-slider-poster.webp"
          alt="Siemens Opcenter MES Implementation Services"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[76%_center] opacity-100 lg:object-center"
        />

        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/images/siemens-alliance-slider-poster.webp"
          className="absolute inset-0 h-full w-full object-cover object-[76%_center] opacity-100 brightness-[1.14] contrast-[1.07] saturate-[1.10] transform-gpu lg:object-center"
        >
          <source src="/assets/videos/siemens-alliance-slider.mp4" type="video/mp4" />
        </video>

        {/* Left-focused Siemens Deep Blue (#000028) & Petrol (#009999) scrims */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(95deg,rgba(0,0,40,0.62)_0%,rgba(0,0,40,0.34)_40%,rgba(0,153,153,0.08)_66%,transparent_88%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,40,0.22)_0%,transparent_20%,transparent_78%,rgba(0,0,40,0.36)_100%)]"
        />
      </div>

      {/* Foreground Content (Left Column Only — Right Side Open for Partnership Video) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-xl space-y-5 lg:max-w-[580px]">
          <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,40,0.95)] sm:text-5xl lg:text-[52px]">
            Siemens Opcenter MES{" "}
            <span className="bg-[linear-gradient(90deg,#009999_0%,#00c7c7_55%,#5eead4_100%)] bg-clip-text text-transparent">
              Implementation Services
            </span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-slate-100 drop-shadow-[0_2px_14px_rgba(0,0,40,0.95)] [text-shadow:0_2px_12px_rgba(0,0,40,0.9)] sm:text-lg">
            Implementation, upgrades, integrations, testing, training, and hypercare
            for Siemens Opcenter MES in complex manufacturing environments.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href={internalHref("/contact")}
              className="inline-flex items-center gap-2 rounded-lg bg-[#009999] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(0,153,153,0.32)] transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#000028] sm:px-6"
            >
              <span>Discuss a Siemens Opcenter MES project</span>
              <ChevronsRight size={16} />
            </Link>

            <a
              href="#opcenter-suites"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.08] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#009999] hover:bg-white/15"
            >
              <span>Explore Opcenter Suites</span>
              <ArrowRight size={15} />
            </a>

            <button
              type="button"
              onClick={toggleVideo}
              aria-label={isPlaying ? "Pause background video" : "Play background video"}
              title={isPlaying ? "Pause background video" : "Play background video"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#000028]/75 text-white backdrop-blur-md transition hover:border-[#009999] hover:bg-[#009999] hover:text-white"
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
