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
  desc: string | string[];
  cta: string;
  link: string;
  secondaryCta: string;
  secondaryLink: string;
  startTime: number;
  endTime: number;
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

const HERO_VIDEO_SRC = "/assets/videos/all-in-one.mp4";
const HERO_POSTER_SRC = "/assets/images/DME.webp";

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
    startTime: 0,
    endTime: 13.5,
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
    startTime: 13.5,
    endTime: 27,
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
    startTime: 27,
    endTime: 42,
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
    startTime: 42,
    endTime: 49.5,
  },
  {
    id: "faborchestrator",
    tabLabel: "FabOrchestrator",
    titlePrefix: "Athena Unveils",
    titleAccent: "Faborchestrator",
    titleAccentTone: "gold",
    desc: "Intelligent Manufacturing. Built for What's Next. Combine manufacturing expertise, digital systems and AI-driven innovation to advance factory operations.",
    cta: "FabOrchestrator AI",
    link: "/faborchestrator",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    startTime: 49.5,
    endTime: 69,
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

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwiping = useRef(false);

  const total = slides.length;

  const goToSlide = useCallback(
    (newIndex: number) => {
      const normalized = ((newIndex % total) + total) % total;
      setActiveSlide(normalized);
      const vid = videoRef.current;
      if (vid) {
        vid.currentTime = slides[normalized].startTime;
        if (isPlaying) {
          vid.play().catch(() => {});
        }
      }
    },
    [total, isPlaying],
  );

  const prev = useCallback(() => goToSlide(activeSlide - 1), [activeSlide, goToSlide]);
  const next = useCallback(() => goToSlide(activeSlide + 1), [activeSlide, goToSlide]);

  // Sync play/pause state with the single background video
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying]);

  // Advance slide automatically based on the all-in-one video timestamp
  const handleTimeUpdate = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const t = vid.currentTime;
    const matchedIdx = slides.findIndex(
      (s, idx) =>
        idx === slides.length - 1
          ? t >= s.startTime
          : t >= s.startTime && t < s.endTime,
    );
    if (matchedIdx !== -1 && matchedIdx !== activeSlide) {
      setActiveSlide(matchedIdx);
    }
  }, [activeSlide]);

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
      {/* Single Continuous All-in-One Background Video + Poster */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_POSTER_SRC}
          alt="Athenatec Manufacturing Solutions"
          fill
          priority
          loading="eager"
          fetchPriority="high"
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
          poster={HERO_POSTER_SRC}
          onTimeUpdate={handleTimeUpdate}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-100 brightness-[1.14] contrast-[1.07] saturate-[1.10] transform-gpu"
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>

        <div
          aria-hidden
          className={`absolute inset-0 transition-colors duration-700 ${
            slides[activeSlide].id === "siemens-alliance"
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
          className={`absolute inset-0 transition-colors duration-700 ${
            slides[activeSlide].id === "siemens-alliance"
              ? "bg-[linear-gradient(180deg,rgba(0,0,40,0.22)_0%,transparent_22%,transparent_66%,rgba(0,0,40,0.55)_100%)]"
              : "bg-[linear-gradient(180deg,rgba(4,10,24,0.24)_0%,transparent_22%,transparent_66%,rgba(4,10,24,0.58)_100%)]"
          }`}
        />
      </div>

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

                    <div className="max-w-lg space-y-2 text-sm leading-relaxed text-slate-100 drop-shadow-[0_2px_14px_rgba(2,8,23,0.95)] [text-shadow:0_2px_12px_rgba(2,8,23,0.9)] sm:text-[15px] lg:max-w-[540px] lg:text-base">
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

          {/* <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/12 pt-3 sm:mt-5 sm:pt-3.5">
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
          </div> */}
        </div>

        {/* Bottom Unified Brand Stats Bar (Fits cleanly within first viewport) */}
        <div className="w-full pb-4 pt-1 sm:pb-5 lg:pb-6">
          <div className="overflow-hidden rounded-2xl border border-white/70 bg-white/95 shadow-[0_20px_50px_rgba(7,28,60,0.4)] backdrop-blur-md">
            {/* Top Brand Accent Header Strip */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 bg-[linear-gradient(90deg,#1c4584_0%,#143568_60%,#0f2952_100%)] px-4 py-2 sm:px-6">
              <div className="flex items-center gap-2.5">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white sm:text-xs">
                  A Decade of Delivering Manufacturing Excellence
                </h2>
              </div>
            </div>

            {/* 4-Column Segmented Metrics */}
            <div className="grid grid-cols-1 divide-y divide-slate-200/80 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {statItems.map((item) => (
                <MetricCard key={item.title} item={item} />
              ))}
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

  return (
    <div
      ref={ref}
      className="group relative flex items-center gap-3.5 px-4 py-3.5 transition-colors duration-200 hover:bg-[#f2f9fe] sm:px-5 sm:py-4"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8f5fc] text-[#1c4584] ring-1 ring-[#17ace4]/25 transition-all duration-200 group-hover:bg-[#1c4584] group-hover:text-white group-hover:ring-[#1c4584]">
        <Icon size={21} strokeWidth={2} />
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0284c7] sm:text-[11px]">
          {title}
        </p>
        <p className="mt-0.5 text-xl font-extrabold tracking-tight text-[#1c4584] tabular-nums sm:text-2xl">
          {isNumeric ? (
            <>
              {count}
              {suffix && <span className="text-[#17ace4]">{suffix}</span>}
            </>
          ) : (
            value
          )}
        </p>
        <p className="mt-0.5 text-[11px] font-medium leading-snug text-slate-600 sm:text-xs">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
