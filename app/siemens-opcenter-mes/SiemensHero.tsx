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
    <section className="relative w-full overflow-hidden bg-[#060d1b] pt-[72px]">
      {/* Poster Image + Background Video */}
      <div className="absolute inset-0">
        <Image
          src="/assets/images/siemencealliance02.webp"
          alt="Siemens Opcenter MES Implementation Services"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center opacity-100"
        />

        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/images/siemencealliance02.webp"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-100 brightness-110 contrast-[1.04] saturate-110"
        >
          <source src="/assets/videos/siemens-alliance.mp4" type="video/mp4" />
        </video>

        {/* Balanced gradient scrims: crisp text contrast while keeping background video vivid */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(95deg,rgba(4,10,24,0.74)_0%,rgba(5,14,34,0.46)_40%,rgba(5,14,34,0.14)_70%,rgba(5,14,34,0.06)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_38%,rgba(0,181,173,0.12)_0%,transparent_58%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,24,0.32)_0%,transparent_20%,transparent_76%,rgba(4,10,24,0.52)_100%)]"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="space-y-5 lg:col-span-7">
  
            <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(4,10,26,0.7)] sm:text-5xl lg:text-[52px]">
              Siemens Opcenter MES{" "}
              <span className="bg-[linear-gradient(90deg,#2dd4bf_0%,#17ace4_55%,#7dd7f7_100%)] bg-clip-text text-transparent">
                Implementation Services
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200/95 sm:text-lg">
              Implementation, upgrades, integrations, testing, training, and hypercare
              for Siemens Opcenter MES in complex manufacturing environments.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={internalHref("/contact")}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-semibold text-[#0b1930] shadow-[0_10px_28px_rgba(0,0,0,0.3)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#17ace4] hover:text-white sm:px-6"
              >
                <span>Discuss a Siemens Opcenter MES project</span>
                <ChevronsRight size={16} />
              </Link>

              <a
                href="#opcenter-suites"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.08] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#17ace4] hover:bg-white/15"
              >
                <span>Explore Opcenter Suites</span>
                <ArrowRight size={15} />
              </a>

              <button
                type="button"
                onClick={toggleVideo}
                aria-label={isPlaying ? "Pause background video" : "Play background video"}
                title={isPlaying ? "Pause background video" : "Play background video"}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#081225]/75 text-white backdrop-blur-md transition hover:border-[#17ace4] hover:bg-[#17ace4] hover:text-[#061428]"
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
              </button>
            </div>
          </div>

          {/* Right Partner Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(4,10,24,0.45)] sm:p-7">
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#00b5ad] via-[#17ace4] to-[#38bdf8]"
              />

              <div className="rounded-xl bg-white p-4 shadow-md">
                <Image
                  src="/assets/images/partners.png"
                  alt="Siemens Digital Industries Software Alliance Partner"
                  width={420}
                  height={220}
                  className="mx-auto h-auto w-full max-w-[290px] object-contain"
                  priority
                  quality={90}
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
