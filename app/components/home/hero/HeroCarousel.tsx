"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Globe2,
  MapPin,
  Pause,
  Play,
  UsersRound,
} from "lucide-react";

const SLIDE_INTERVAL_MS = 15000;

type HeroSlide = {
  id: string;
  tabLabel: string;
  titlePrefix: string;
  titleAccent: string;
  titleAccentTone?: "cyan" | "gold" | "siemens";
  desc: string;
  cta: string;
  link: string;
  secondaryCta: string;
  secondaryLink: string;
  image: string;
  video?: string;
  alt: string;
};

const acceleratorHighlights = [
  {
    title: "ECO Redliner",
    subtitle: "Visual BOM & Routing Comparison",
    tone: "gold" as const,
    widthClass: "w-[88%]",
    delay: "0s",
  },
  {
    title: "Master Data Migrator",
    subtitle: "Automated MES Master Data Sync",
    tone: "blue" as const,
    widthClass: "w-[78%]",
    delay: "0.4s",
  },
  {
    title: "Automation Scripting Tool",
    subtitle: "Automated ECO & Rule Validation",
    tone: "gold" as const,
    widthClass: "w-[68%]",
    delay: "0.8s",
  },
  {
    title: "Shop Floor Mobility Accelerator",
    subtitle: "MES Transactions on Handheld Devices",
    tone: "blue" as const,
    widthClass: "w-[84%]",
    delay: "1.2s",
  },
];

const slides: HeroSlide[] = [
  {
    id: "digitizing-manufacturing",
    tabLabel: "Digital Enterprise",
    titlePrefix: "Digitizing the Manufacturing",
    titleAccent: "Enterprise Since 2011",
    desc: "Leveraging deep expertise to enhance partnerships and drive long-term manufacturing success.",
    cta: "Discuss your manufacturing roadmap",
    link: "/contact",
    secondaryCta: "Explore MES Solutions",
    secondaryLink: "/solutions/mes",
    image: "/assets/images/DME.webp",
    video: "/assets/videos/digitizing-manufacturing.mp4",
    alt: "Digitizing the Manufacturing Enterprise Since 2011",
  },
  {
    id: "about-us",
    tabLabel: "About Athena",
    titlePrefix: "About",
    titleAccent: "Us",
    desc: "Athena is an Industry 4.0 Enterprise Manufacturing Solutions provider, assisting companies and driving their Industry 4.0 roadmap, centered on Digital Transformation.",
    cta: "Meet our manufacturing experts",
    link: "/about",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    image: "/assets/images/aboutus.webp",
    video: "/assets/videos/about-us-video.mp4",
    alt: "About Athena Industry 4.0 Enterprise Manufacturing Solutions",
  },
  {
    id: "mes-plm-erp",
    tabLabel: "MES, PLM & ERP",
    titlePrefix: "Expertise in",
    titleAccent: "MES, PLM, ERP & More",
    desc: "Specialized in MES, PLM, ERP, CMMS, and smart factory analytics.",
    cta: "Explore MES consulting services",
    link: "/solutions/mes",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    image: "/assets/images/mlsandpls.webp",
    video: "/assets/videos/erp-plm.mp4",
    alt: "Expertise in MES, PLM, ERP & More",
  },
  {
    id: "siemens-alliance",
    tabLabel: "Siemens Alliance",
    titlePrefix: "Siemens",
    titleAccent: "Alliance Partner",
    titleAccentTone: "siemens",
    desc: "Experienced in implementing and upgrading Opcenter MES across versions, from Camstar 3.2 to Opcenter 2410, ensuring seamless transitions and optimized performance.",
    cta: "Siemens Opcenter MES implementation",
    link: "/siemens-opcenter-mes",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    image: "/assets/images/siemens-alliance-slider-poster.webp",
    video: "/assets/videos/siemens-alliance-hero.mp4",
    alt: "Siemens Alliance Partner Opcenter MES",
  },
  {
    id: "manufacturing-accelerators",
    tabLabel: "Accelerators",
    titlePrefix: "Purpose Built",
    titleAccent: "Manufacturing Accelerators",
    desc: "Extend your MES beyond standard functionality with purpose-built accelerators that improve engineering change management, Shopfloor productivity, quality validation, and operational efficiency—without replacing your existing MES.",
    cta: "Explore Our Accelerators",
    link: "/accelerators",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    image: "/assets/images/athena-accelerators-poster.webp",
    video: "/assets/videos/athena-accelerators.mp4",
    alt: "Purpose Built Manufacturing Accelerators",
  },
  {
    id: "faborchestrator",
    tabLabel: "FabOrchestrator",
    titlePrefix: "Athena Unveils",
    titleAccent: "Faborchestrator",
    titleAccentTone: "gold",
    desc: "The manufacturing industry's first Agentic AI Foundry designed to eliminate operational inefficiencies and unlock unprecedented productivity. Stop chasing data across disconnected systems and start commanding your factory with intelligent AI agents that work alongside your team.",
    cta: "FabOrchestrator AI",
    link: "/faborchestrator",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    image: "/assets/images/Faborchestratorai-banner.webp",
    video: "/assets/videos/faborchestrator-ai.mp4",
    alt: "Athena Unveils FabOrchestrator Agentic AI Foundry",
  },
];

type MetricItem = {
  title: string;
  value: number | string;
  suffix?: string;
  subtitle: string;
  icon: React.ElementType;
};

const yearsInBusiness = Math.max(15, new Date().getFullYear() - 2011);

const statItems: MetricItem[] = [
  {
    title: "Founded",
    value: 2011,
    subtitle: `${yearsInBusiness}+ years experience`,
    icon: Building2,
  },
  {
    title: "Team Strength",
    value: 200,
    suffix: "+",
    subtitle: "Industry experts",
    icon: UsersRound,
  },
  {
    title: "Global HQ",
    value: "USA",
    subtitle: "California",
    icon: Globe2,
  },
  {
    title: "Delivery Centers",
    value: "India",
    subtitle: "Bangalore, Hyderabad, Chennai & Trichy",
    icon: MapPin,
  },
];

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [renderDeferredMedia, setRenderDeferredMedia] = useState(false);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const prevSlideRef = useRef<number>(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwiping = useRef(false);

  const total = slides.length;

  const goToSlide = useCallback(
    (newIndex: number) => {
      const normalized = ((newIndex % total) + total) % total;
      setActiveSlide(normalized);
    },
    [total],
  );

  const prev = useCallback(() => goToSlide(activeSlide - 1), [activeSlide, goToSlide]);
  const next = useCallback(() => goToSlide(activeSlide + 1), [activeSlide, goToSlide]);

  // Defer mounting off-screen slide media until browser is idle for optimal LCP
  useEffect(() => {
    const scheduleDeferred = () => {
      const requestIdle =
        window.requestIdleCallback ?? ((cb) => window.setTimeout(cb, 1));
      const cancelIdle =
        window.cancelIdleCallback ?? ((id) => window.clearTimeout(id));
      const id = requestIdle(() => setRenderDeferredMedia(true));
      return () => cancelIdle(id);
    };

    if (document.readyState === "complete") {
      return scheduleDeferred();
    }

    let cleanup: void | (() => void);
    const onLoad = () => {
      cleanup = scheduleDeferred();
    };
    window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      cleanup?.();
    };
  }, []);

  // Sync background video playback across every slide
  useEffect(() => {
    const slideChanged = prevSlideRef.current !== activeSlide;
    prevSlideRef.current = activeSlide;

    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === activeSlide && isPlaying) {
        if (slideChanged) {
          vid.currentTime = 0;
        }
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeSlide, isPlaying, renderDeferredMedia]);

  // Auto-advance slides every SLIDE_INTERVAL_MS unless paused by the user
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeSlide, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.touches[0].clientX - touchStartX.current;
    const deltaY = e.touches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 8) {
      isSwiping.current = true;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !isSwiping.current) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX < -50) next();
    else if (deltaX > 50) prev();
    touchStartX.current = null;
    touchStartY.current = null;
    isSwiping.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    else if (e.key === "ArrowRight") next();
  };

  return (
    <section
      id="hero-section"
      aria-label="Hero showcase"
      className="relative w-full overflow-hidden bg-[#060d1b] min-h-[100svh] lg:h-[100dvh] lg:min-h-[600px] lg:max-h-[960px]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      style={{ touchAction: "pan-y" }}
    >
      {/* Background Video + Poster Image Layer for EVERY Slide */}
      {slides.map((slide, idx) => {
        const isActive = activeSlide === idx;
        const shouldRender = idx === 0 || isActive || renderDeferredMedia;
        if (!shouldRender) return null;

        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "z-0 opacity-100" : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              loading={idx === 0 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "low"}
              sizes="100vw"
              quality={90}
              className="object-cover object-center opacity-100"
            />

            {slide.video && (
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                autoPlay={idx === 0}
                muted
                loop
                playsInline
                preload={idx === 0 ? "auto" : "metadata"}
                poster={slide.image}
                className="absolute inset-0 h-full w-full object-cover object-center opacity-100 brightness-[1.14] contrast-[1.07] saturate-[1.10] transform-gpu"
              >
                <source src={slide.video} type="video/mp4" />
              </video>
            )}

            <div
              aria-hidden
              className={`absolute inset-0 ${
                slide.id === "siemens-alliance"
                  ? "bg-[linear-gradient(90deg,rgba(0,0,40,0.68)_0%,rgba(0,0,40,0.40)_38%,rgba(0,55,70,0.12)_64%,transparent_88%)]"
                  : "bg-[linear-gradient(90deg,rgba(4,10,24,0.72)_0%,rgba(5,12,28,0.44)_38%,rgba(5,12,28,0.14)_64%,transparent_88%)]"
              }`}
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_44%,rgba(2,8,23,0.48)_0%,rgba(2,8,23,0.22)_42%,transparent_70%)]"
            />
            <div
              aria-hidden
              className={`absolute inset-0 ${
                slide.id === "siemens-alliance"
                  ? "bg-[linear-gradient(180deg,rgba(0,0,40,0.22)_0%,transparent_22%,transparent_66%,rgba(0,0,40,0.55)_100%)]"
                  : "bg-[linear-gradient(180deg,rgba(4,10,24,0.24)_0%,transparent_22%,transparent_66%,rgba(4,10,24,0.58)_100%)]"
              }`}
            />
          </div>
        );
      })}

      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 z-[1] h-80 w-80 rounded-full bg-[#17ace4]/15 blur-3xl"
      />

      {/* Foreground Content Shell aligned to Header max-w-7xl */}
      <div className="relative z-10 mx-auto flex h-full min-h-[100svh] max-w-7xl flex-col justify-between px-4 sm:px-6 lg:min-h-0 lg:px-8">
        <div className="flex flex-1 flex-col justify-center pb-2 pt-[84px] sm:pt-[92px] lg:pt-[84px]">
          {/* Slide Text Area (CSS Grid stack avoids fixed tall height overflow) */}
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,580px)_1fr]">
            <div className="grid items-center">
              {slides.map((slide, idx) => {
                const isActive = activeSlide === idx;
                const HeadingTag = idx === 0 ? "h1" : "h2";

                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 max-w-xl space-y-3 transition-all duration-500 sm:space-y-4 lg:max-w-[580px] ${
                      isActive
                        ? "relative z-10 translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-3 opacity-0"
                    }`}
                  >
                    <HeadingTag className="text-2xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(2,8,23,0.95)] sm:text-4xl lg:text-[clamp(2.15rem,3.1vw,3.15rem)]">
                      {slide.titleAccentTone === "siemens" ? (
                        <>
                          <span className="bg-[linear-gradient(90deg,#009999_0%,#00c7c7_55%,#5eead4_100%)] bg-clip-text text-transparent">
                            {slide.titlePrefix}
                          </span>{" "}
                          <span className="text-white">{slide.titleAccent}</span>
                        </>
                      ) : (
                        <>
                          {slide.titlePrefix}{" "}
                          <span
                            className={
                              slide.titleAccentTone === "gold"
                                ? "bg-[linear-gradient(90deg,#f5c718_0%,#fde047_60%,#fef08a_100%)] bg-clip-text text-transparent"
                                : "bg-[linear-gradient(90deg,#38bdf8_0%,#17ace4_55%,#7dd7f7_100%)] bg-clip-text text-transparent"
                            }
                          >
                            {slide.titleAccent}
                          </span>
                        </>
                      )}
                    </HeadingTag>

                    <p className="max-w-lg text-sm leading-relaxed text-slate-100 drop-shadow-[0_2px_14px_rgba(2,8,23,0.95)] [text-shadow:0_2px_12px_rgba(2,8,23,0.9)] sm:text-[15px] lg:max-w-[540px] lg:text-base">
                      {slide.desc}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={slide.link}
                        tabIndex={isActive ? 0 : -1}
                        className={`group inline-flex items-center gap-2 rounded-lg border-2 px-4 py-2.5 text-sm font-semibold shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white sm:px-5 sm:py-3 ${
                          slide.id === "siemens-alliance"
                            ? "border-[#009999] bg-[#009999] text-white hover:shadow-[0_0_24px_rgba(0,199,199,0.5)]"
                            : "border-[#38bdf8] bg-[#38bdf8] text-[#061428] hover:shadow-[0_0_24px_rgba(56,189,248,0.55)]"
                        }`}
                      >
                        <span>{slide.cta}</span>
                        <ChevronsRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </Link>

                      <Link
                        href={slide.secondaryLink}
                        tabIndex={isActive ? 0 : -1}
                        className={`inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.08] px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:bg-white/15 sm:px-5 sm:py-3 ${
                          slide.id === "siemens-alliance"
                            ? "hover:border-[#009999]"
                            : "hover:border-[#17ace4]"
                        }`}
                      >
                        <span>{slide.secondaryCta}</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* {slides[activeSlide].id === "manufacturing-accelerators" && (
              <div className="flex flex-col gap-2.5 lg:ml-auto lg:w-full lg:max-w-[540px]">
                {acceleratorHighlights.map((item) => {
                  const isGold = item.tone === "gold";
                  return (
                    <Link
                      key={item.title}
                      href="/accelerators#accelerator-portfolio"
                      className="group flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-[#061329]/72 px-4 py-3 backdrop-blur-xl shadow-[0_10px_28px_rgba(2,8,20,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38bdf8]/60 hover:bg-[#091d3f]/88"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`h-3 w-3 shrink-0 rounded-full ${
                            isGold
                              ? "bg-[#f5b932] shadow-[0_0_10px_rgba(245,185,50,0.75)]"
                              : "bg-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.75)]"
                          }`}
                        />
                        <div className="min-w-0">
                          <h3 className="truncate text-xs font-bold text-white transition-colors group-hover:text-[#7dd7f7] sm:text-sm">
                            {item.title}
                          </h3>
                          <p className="truncate text-[11px] text-slate-300/85">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="hidden h-2.5 w-36 shrink-0 overflow-hidden rounded-full bg-white/10 sm:block lg:w-44">
                        <div
                          className={`accelerator-bar-fill h-full rounded-full ${item.widthClass} ${
                            isGold
                              ? "bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#fde047]"
                              : "bg-gradient-to-r from-[#0284c7] via-[#17ace4] to-[#7dd7f7]"
                          }`}
                          style={{ animationDelay: item.delay }}
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )} */}
          </div>

          {/* Sleek Divider + Unified Control Dock & Slide Progress Indicators */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-3 sm:mt-5 sm:pt-3.5">
            {/* Compact Glassmorphic Arrow + Play/Pause Control Dock */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#081225]/80 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-white/12 hover:text-white"
              >
                <ChevronLeft size={16} />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause hero slider and video" : "Play hero slider and video"}
                title={isPlaying ? "Pause slider & video" : "Play slider & video"}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-[#17ace4] hover:text-[#061428]"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-white/12 hover:text-white"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Minimal Slide Progress Dots + Counter */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
                {slides.map((slide, idx) => {
                  const isActive = activeSlide === idx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Go to slide ${idx + 1}: ${slide.tabLabel}`}
                      onClick={() => goToSlide(idx)}
                      className={`relative h-2 cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-white/25"
                          : "w-2 bg-white/30 hover:bg-white/60"
                      }`}
                    >
                      {isActive && (
                        <span
                          key={`${activeSlide}-${isPlaying ? "run" : "pause"}`}
                          aria-hidden
                          className={`hero-progress-bar absolute inset-y-0 left-0 rounded-full ${
                            slides[activeSlide].id === "siemens-alliance"
                              ? "bg-[#009999]"
                              : "bg-[#17ace4]"
                          } ${!isPlaying ? "is-paused" : ""}`}
                          style={{ animationDuration: `${SLIDE_INTERVAL_MS}ms` }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] font-semibold tabular-nums tracking-wider text-slate-300">
                {String(activeSlide + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Metric Cards + Section Heading (Fits cleanly within first viewport) */}
        <div className="w-full pb-4 pt-1 sm:pb-5 lg:pb-6">
          <div className="">
            {/* Subtle Dark Navy & Cyan Ambient Glows */}
      <div
              aria-hidden
              className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 right-10 h-60 w-60 rounded-full bg-[#17ace4]/12 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
            />

            {/* Subtle Digital Globe Watermark */}
            <DigitalGlobeBackdrop />

            <div className="relative z-10">
              <div className="mb-3 flex items-center justify-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-cyan-400/45" />
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-[#061530]/75 px-3.5 py-1 shadow-[0_0_20px_rgba(6,182,212,0.12),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
                  <h2 className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/95 sm:text-xs">
                    A Decade of Delivering Manufacturing Excellence
                  </h2>
                </div>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-cyan-400/45" />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3.5">
                {statItems.map((item) => (
                  <MetricCard key={item.title} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Subtle wireframe digital globe backdrop with cyan network nodes. */
function DigitalGlobeBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 600 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute left-1/2 top-1/2 h-[340px] w-[680px] -translate-x-1/2 -translate-y-1/2 opacity-[0.22] sm:h-[380px] sm:w-[760px]"
      >
        <defs>
          <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#040d21" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="globeStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Soft ambient globe glow */}
        <circle cx="300" cy="150" r="145" fill="url(#globeGlow)" />

        {/* Outer sphere & meridian/parallel wireframe */}
        <circle cx="300" cy="150" r="120" stroke="url(#globeStroke)" strokeWidth="1" />
        <ellipse cx="300" cy="150" rx="88" ry="120" stroke="#38bdf8" strokeOpacity="0.3" strokeWidth="0.85" />
        <ellipse cx="300" cy="150" rx="48" ry="120" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="0.85" />
        <line x1="300" y1="30" x2="300" y2="270" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="0.85" />

        <ellipse cx="300" cy="150" rx="120" ry="34" stroke="#67e8f9" strokeOpacity="0.35" strokeWidth="0.9" />
        <ellipse cx="300" cy="112" rx="112" ry="26" stroke="#38bdf8" strokeOpacity="0.24" strokeWidth="0.8" />
        <ellipse cx="300" cy="188" rx="112" ry="26" stroke="#38bdf8" strokeOpacity="0.24" strokeWidth="0.8" />
        <ellipse cx="300" cy="76" rx="84" ry="16" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="0.75" />
        <ellipse cx="300" cy="224" rx="84" ry="16" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="0.75" />

        {/* Subtle orbital ring */}
        <ellipse
          cx="300"
          cy="150"
          rx="168"
          ry="44"
          transform="rotate(-12 300 150)"
          stroke="#67e8f9"
          strokeOpacity="0.25"
          strokeWidth="0.85"
          strokeDasharray="4 6"
        />

        {/* Glowing cyan network nodes */}
        <circle cx="222" cy="118" r="2.5" fill="#67e8f9" />
        <circle cx="222" cy="118" r="6" fill="#22d3ee" fillOpacity="0.25" />
        <circle cx="348" cy="102" r="2.5" fill="#67e8f9" />
        <circle cx="348" cy="102" r="6" fill="#22d3ee" fillOpacity="0.25" />
        <circle cx="382" cy="166" r="2.5" fill="#67e8f9" />
        <circle cx="382" cy="166" r="6" fill="#22d3ee" fillOpacity="0.25" />
        <circle cx="256" cy="184" r="2" fill="#38bdf8" />
        <circle cx="312" cy="144" r="2" fill="#67e8f9" />

        {/* Subtle connecting arcs between nodes */}
        <path
          d="M222 118 Q 285 78 348 102"
          stroke="#67e8f9"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <path
          d="M348 102 Q 375 132 382 166"
          stroke="#67e8f9"
          strokeOpacity="0.4"
          strokeWidth="0.9"
        />
        <path
          d="M222 118 Q 245 156 256 184"
          stroke="#38bdf8"
          strokeOpacity="0.35"
          strokeWidth="0.85"
        />
      </svg>
    </div>
  );
}

/** Displays a floating hero metric card, animating numeric values into view. */
function MetricCard({ item }: { item: MetricItem }) {
  const { title, value, suffix = "", subtitle, icon: Icon } = item;
  const isNumeric = typeof value === "number";
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isNumeric || !ref.current) return;

    const animateCount = () => {
      const duration = 1400;
      const startTime = performance.now();

      const update = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          animateCount();
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated, isNumeric, value]);

  const cardClipPath =
    "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)";
  const iconClipPath =
    "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)";

  return (
    <div
      ref={ref}
      className="group relative transition-transform duration-300 hover:-translate-y-1 drop-shadow-[0_10px_24px_rgba(2,8,23,0.45)] hover:drop-shadow-[0_14px_30px_rgba(6,182,212,0.28)]"
    >
      {/* Outer chamfered geometric border */}
      <div
        style={{ clipPath: cardClipPath }}
        className="h-full bg-gradient-to-br from-cyan-400/50 via-white/20 to-cyan-400/35 p-[1px] transition-all duration-300 group-hover:from-cyan-300/90 group-hover:via-cyan-400/45 group-hover:to-cyan-300/80"
      >
        {/* Inner transparent glass card */}
        <div
          style={{ clipPath: cardClipPath }}
          className="relative flex h-full items-center overflow-hidden p-3.5 backdrop-blur-xl transition-colors duration-300 group-hover:bg-[#081b3d]/85 sm:p-4"
        >
          {/* Glass sheen overlay */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.09] via-transparent to-cyan-500/[0.06] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          />
          {/* Top cyan highlight bar */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/85 to-transparent opacity-70 shadow-[0_0_12px_rgba(34,211,238,0.65)] transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="relative z-10 flex items-center gap-3.5">
            {/* Geometric chamfered icon badge */}
            <div
              style={{ clipPath: iconClipPath }}
              className="shrink-0 bg-gradient-to-br from-cyan-300/70 via-cyan-400/35 to-cyan-500/60 p-[1px] shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300 group-hover:from-cyan-200 group-hover:to-cyan-400 group-hover:shadow-[0_0_26px_rgba(34,211,238,0.6)]"
            >
              <div
                style={{ clipPath: iconClipPath }}
                className="flex h-12 w-12 items-center justify-center bg-[#071c3b]/90 text-cyan-300 transition-colors duration-300 group-hover:bg-cyan-400/20 group-hover:text-cyan-200 sm:h-[52px] sm:w-[52px]"
              >
                <Icon
                  size={24}
                  strokeWidth={2}
                  className="drop-shadow-[0_0_10px_rgba(34,211,238,0.75)]"
                />
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:text-[11px] drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                {title}
              </p>
              <p className="mt-0.5 text-xl font-extrabold tracking-tight text-white tabular-nums sm:text-2xl">
                {isNumeric ? (
                  <>
                    {count}
                    {suffix && (
                      <span className="text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                        {suffix}
                      </span>
                    )}
                  </>
                ) : (
                  value
                )}
              </p>
              <p className="mt-0.5 text-[11px] font-medium leading-snug text-slate-300/90 sm:text-xs">
                {subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
