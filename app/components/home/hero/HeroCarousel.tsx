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

type HeroSlide = {
  id: string;
  tabLabel: string;
  titlePrefix: string;
  titleAccent: string;
  titleAccentTone?: "cyan" | "gold" | "siemens";
  subtitleLines?: string[];
  desc: string | string[];
  cta: string;
  link: string;
  secondaryCta: string;
  secondaryLink: string;
  imageSrc?: string;
  rightImageSrc?: string;
  videoSrc?: string;
  startTime?: number;
  endTime?: number;
  durationMs?: number;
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

const HERO_POSTER_SRC = "/assets/images/hero-digital-enterprise.webp";

const slides: HeroSlide[] = [
  {
    id: "digitizing-manufacturing",
    tabLabel: "Digital Enterprise",
    titlePrefix: "Manufacturing Complexity.",
    titleAccent: "Mastered",
    desc: [
      "Connecting manufacturing systems, people and processes to deliver better outcomes.",
    ],
    cta: "Discuss your manufacturing roadmap",
    link: "/contact",
    secondaryCta: "Explore MES Solutions",
    secondaryLink: "/solutions/mes",
    imageSrc: "/assets/images/hero-digital-enterprise.webp",
    durationMs: 6500,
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
    videoSrc: "/assets/videos/siemens-hero-slider.mp4",
  },
  {
    id: "manufacturing-accelerators",
    tabLabel: "Accelerators",
    titlePrefix: "Purpose Built",
    titleAccent: "Manufacturing Accelerators",
    desc: "From Engineering Change to Production. Accelerate manufacturing execution through connected master data, MES workflows and intelligent automation.",
    cta: "Explore Our Accelerators",
    link: "/accelerators",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    videoSrc: "/assets/videos/accelerators-hero-slider.mp4",
  },
  {
    id: "faborchestrator",
    tabLabel: "FabOrchestrator",
    titlePrefix: "",
    titleAccent: "FabOrchestrator.AI",
    titleAccentTone: "gold",
    subtitleLines: [
      "A Smarter Way to Implement.",
      "A Faster Way to Upgrade.",
    ],
    desc: "Harness the power of AI to streamline MES implementations and upgrades, reduce complexity and accelerate your journey towards smarter manufacturing.",
    cta: "FabOrchestrator AI",
    link: "/faborchestrator",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    videoSrc: "/assets/videos/faborchestrator-hero-slider.mp4",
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
    videoSrc: "/assets/videos/erp-plm.mp4",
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
    subtitle: "Bangalore, Hyderabad, Chennai, Trichy & Portugal",
    icon: MapPin,
  },
];

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [metricsVisible, setMetricsVisible] = useState(false);

  const slideVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwiping = useRef(false);

  const total = slides.length;
  const currentSlide = slides[activeSlide];

  const goToSlide = useCallback(
    (newIndex: number) => {
      const normalized = ((newIndex % total) + total) % total;
      setActiveSlide(normalized);
      const target = slides[normalized];

      if (target.videoSrc) {
        const slideVid = slideVideoRefs.current[target.id];
        if (slideVid) {
          slideVid.currentTime = 0;
          if (isPlaying) {
            slideVid.play().catch(() => {});
          }
        }
      }
    },
    [total, isPlaying],
  );

  const prev = useCallback(() => goToSlide(activeSlide - 1), [activeSlide, goToSlide]);
  const next = useCallback(() => goToSlide(activeSlide + 1), [activeSlide, goToSlide]);

  // Sync play/pause and active media with the current slide
  useEffect(() => {
    Object.entries(slideVideoRefs.current).forEach(([id, vid]) => {
      if (!vid) return;
      if (id === currentSlide.id && currentSlide.videoSrc) {
        if (isPlaying) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      } else {
        vid.pause();
      }
    });
  }, [isPlaying, currentSlide]);

  // Pop up bottom metrics one by one on the first slide, and slide them down on other slides
  useEffect(() => {
    if (activeSlide === 0) {
      const timer = window.setTimeout(() => {
        setMetricsVisible(true);
      }, 80);
      return () => window.clearTimeout(timer);
    }
    setMetricsVisible(false);
  }, [activeSlide]);

  // Auto-advance image slides on a timer when playing
  useEffect(() => {
    if (!isPlaying || !currentSlide.imageSrc) return;
    const timer = window.setTimeout(() => {
      goToSlide(activeSlide + 1);
    }, currentSlide.durationMs ?? 6500);
    return () => window.clearTimeout(timer);
  }, [isPlaying, activeSlide, currentSlide, goToSlide]);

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
      {/* Per-slide Background Media */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => {
          const isSlideActive = activeSlide === idx;

          if (slide.imageSrc) {
            return (
              <Image
                key={slide.id}
                src={slide.imageSrc}
                alt={slide.titleAccent}
                fill
                priority={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "auto"}
                sizes="100vw"
                quality={90}
                className={`object-cover object-center transition-opacity duration-700 ${
                  slide.id === "digitizing-manufacturing"
                    ? "brightness-[1.18] contrast-[1.05] saturate-[1.08]"
                    : ""
                } ${
                  isSlideActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              />
            );
          }

          if (slide.videoSrc) {
            return (
              <video
                key={slide.id}
                ref={(el) => {
                  slideVideoRefs.current[slide.id] = el;
                }}
                muted
                playsInline
                preload="auto"
                poster={HERO_POSTER_SRC}
                onEnded={() => {
                  if (isPlaying) next();
                }}
                className={`absolute inset-0 h-full w-full object-cover transform-gpu transition-opacity duration-700 ${
                  slide.id === "faborchestrator" ? "object-right" : "object-center"
                } ${
                  slide.id === "siemens-alliance"
                    ? "brightness-[1.28] contrast-[1.10] saturate-[1.14]"
                    : "brightness-[1.12] contrast-[1.06] saturate-[1.08]"
                } ${
                  isSlideActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <source src={slide.videoSrc} type="video/mp4" />
              </video>
            );
          }

          return null;
        })}

        <div
          aria-hidden
          className={`absolute inset-0 transition-colors duration-700 ${
            slides[activeSlide].id === "siemens-alliance"
              ? "bg-[linear-gradient(90deg,rgba(0,0,40,0.42)_0%,rgba(0,0,40,0.18)_36%,transparent_62%)]"
              : slides[activeSlide].id === "digitizing-manufacturing"
                ? "bg-[linear-gradient(90deg,rgba(2,6,18,0.78)_0%,rgba(2,6,18,0.56)_34%,rgba(2,6,18,0.22)_56%,transparent_76%)]"
                : "bg-[linear-gradient(90deg,rgba(4,10,24,0.72)_0%,rgba(5,12,28,0.44)_38%,rgba(5,12,28,0.14)_64%,transparent_88%)]"
          }`}
        />
        {/* <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_44%,rgba(2,8,23,0.48)_0%,rgba(2,8,23,0.22)_42%,transparent_70%)]"
        /> */}
        <div
          aria-hidden
          className={`absolute inset-0 transition-colors duration-700 ${
            slides[activeSlide].id === "siemens-alliance"
              ? "bg-[linear-gradient(180deg,rgba(0,0,40,0.08)_0%,transparent_20%,transparent_75%,rgba(0,0,40,0.32)_100%)]"
              : slides[activeSlide].id === "digitizing-manufacturing"
                ? "bg-[linear-gradient(180deg,rgba(4,10,24,0.10)_0%,transparent_20%,transparent_75%,rgba(4,10,24,0.34)_100%)]"
                : slides[activeSlide].id === "manufacturing-accelerators"
                  ? "bg-[linear-gradient(180deg,rgba(4,10,24,0.22)_0%,transparent_22%,transparent_54%,rgba(5,12,28,0.65)_68%,rgba(5,12,28,0.94)_82%,rgba(5,12,28,0.99)_100%)]"
                  : "bg-[linear-gradient(180deg,rgba(4,10,24,0.24)_0%,transparent_22%,transparent_66%,rgba(4,10,24,0.58)_100%)]"
          }`}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 z-[1] h-80 w-80 rounded-full bg-[#17ace4]/15 blur-3xl"
      />

      {/* Foreground Content Shell */}
      <div className="relative z-10 mx-auto flex h-full min-h-[100svh] max-w-[1320px] flex-col justify-between px-4 sm:px-6 lg:min-h-0 lg:px-8">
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
                    className={`col-start-1 row-start-1 space-y-3 transition-all duration-500 sm:space-y-4 ${
                      slide.id === "faborchestrator"
                        ? "max-w-md lg:max-w-[460px]"
                        : "max-w-xl lg:max-w-[580px]"
                    } ${
                      isActive
                        ? "relative z-10 translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-3 opacity-0"
                    }`}
                  >
                    <HeadingTag className="text-2xl font-bold leading-[1.06] tracking-tight text-[#F5C718] drop-shadow-[0_4px_20px_rgba(2,8,23,0.95)] sm:text-4xl lg:text-[42px]">
                      {slide.titlePrefix ? `${slide.titlePrefix} ` : ""}
                      {slide.titleAccent}
                    </HeadingTag>

                    {slide.subtitleLines && slide.subtitleLines.length > 0 && (
                      <div className="space-y-0.5 text-base font-semibold leading-snug text-[#7dd7f7] drop-shadow-[0_2px_12px_rgba(2,8,23,0.9)] sm:text-lg lg:text-xl">
                        {slide.subtitleLines.map((line, lIdx) => (
                          <p key={lIdx}>{line}</p>
                        ))}
                      </div>
                    )}

                    <div className="max-w-lg space-y-2 text-sm leading-relaxed text-[#bae6fd] drop-shadow-[0_2px_14px_rgba(2,8,23,0.95)] [text-shadow:0_2px_12px_rgba(2,8,23,0.9)] sm:text-[15px] lg:max-w-[540px] lg:text-base">
                      {(Array.isArray(slide.desc) ? slide.desc : [slide.desc]).map(
                        (paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ),
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={slide.link}
                        tabIndex={isActive ? 0 : -1}
                        className="group inline-flex items-center gap-2 rounded-lg border-2 border-[#38bdf8] bg-[#38bdf8] px-4 py-2.5 text-sm font-semibold text-[#061428] shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:shadow-[0_0_24px_rgba(56,189,248,0.55)] sm:px-5 sm:py-3"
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
                        className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.08] px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#17ace4] hover:bg-white/15 sm:px-5 sm:py-3"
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

            {currentSlide.rightImageSrc && (
              <div className="hidden lg:flex lg:justify-end">
                <div className="relative w-full max-w-[600px] overflow-hidden rounded-2xl border border-[#38bdf8]/35 bg-[#04122b]/80 shadow-[0_20px_50px_rgba(2,8,23,0.65),0_0_36px_rgba(56,189,248,0.2)]">
                  <Image
                    src={currentSlide.rightImageSrc}
                    alt={`${currentSlide.titleAccent} architecture`}
                    width={980}
                    height={570}
                    className="h-auto w-full object-contain"
                    quality={95}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/12 pt-3 sm:mt-5 sm:pt-3.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#17ace4]/35 bg-[#071c3c]/85 p-1 backdrop-blur-md shadow-[0_6px_20px_rgba(7,28,60,0.45)]">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-[#17ace4]/20 hover:text-white"
              >
                <ChevronLeft size={16} />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause hero slider and video" : "Play hero slider and video"}
                title={isPlaying ? "Pause slider & video" : "Play slider & video"}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#17ace4]/20 text-[#7dd7f7] transition hover:bg-[#17ace4] hover:text-[#071c3c]"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-[#17ace4]/20 hover:text-white"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Metric Cards + Section Heading (Visible on first slide only, staggered pop-up/down) */}
        <div
          aria-hidden={!metricsVisible}
          className={`w-full overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            metricsVisible
              ? "max-h-[640px] pb-4 pt-1 sm:pb-5 lg:pb-6"
              : "pointer-events-none max-h-0 py-0"
          }`}
        >
          <div className="">
            {/* Subtle Dark Navy & Cyan Ambient Glows */}
            <div
              aria-hidden
              className={`pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl transition-opacity duration-700 ${
                metricsVisible ? "opacity-100" : "opacity-0"
              }`}
            />
            <div
              aria-hidden
              className={`pointer-events-none absolute -bottom-24 right-10 h-60 w-60 rounded-full bg-[#17ace4]/12 blur-3xl transition-opacity duration-700 ${
                metricsVisible ? "opacity-100" : "opacity-0"
              }`}
            />
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent transition-opacity duration-700 ${
                metricsVisible ? "opacity-100" : "opacity-0"
              }`}
            />

            <div className="relative z-10">
              <div
                style={{ transitionDelay: metricsVisible ? "0ms" : "180ms" }}
                className={`mb-3 flex items-center justify-center gap-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  metricsVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-cyan-400/45" />
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-[#061530]/75 px-3.5 py-1 shadow-[0_0_20px_rgba(6,182,212,0.12),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
                  <h2 className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/95 sm:text-xs">
                    A Decade of Delivering Manufacturing Excellence
                  </h2>
                </div>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-cyan-400/45" />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3.5">
                {statItems.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{
                      transitionDelay: metricsVisible
                        ? `${120 + idx * 110}ms`
                        : `${(statItems.length - 1 - idx) * 60}ms`,
                    }}
                    className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      metricsVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-12 opacity-0"
                    }`}
                  >
                    <MetricCard item={item} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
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
        {/* Inner glass card (opaque enough so video text doesn't bleed through) */}
        <div
          style={{ clipPath: cardClipPath }}
          className="relative flex h-full items-center overflow-hidden bg-[#061836]/88 p-3.5 backdrop-blur-xl transition-colors duration-300 group-hover:bg-[#081b3d]/95 sm:p-4"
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
