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

const SLIDE_INTERVAL_MS = 7000;

type HeroSlide = {
  id: string;
  tabLabel: string;
  titlePrefix: string;
  titleAccent: string;
  titleAccentTone?: "cyan" | "gold";
  desc: string;
  cta: string;
  link: string;
  secondaryCta: string;
  secondaryLink: string;
  image: string;
  video: string;
  alt: string;
};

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
    video: "/assets/videos/discrete.mp4",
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
    desc: "Experienced in implementing and upgrading Opcenter MES across versions, from Camstar 3.2 to Opcenter 2410, ensuring seamless transitions and optimized performance.",
    cta: "Siemens Opcenter MES implementation",
    link: "/siemens-opcenter-mes",
    secondaryCta: "Contact Us",
    secondaryLink: "/contact",
    image: "/assets/images/siemens-alliance-poster.webp",
    video: "/assets/videos/siemens-alliance.mp4",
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

const statItems: MetricItem[] = [
  {
    title: "Founded",
    value: 2011,
    subtitle: "15+ years experience",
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
  const [isHovered, setIsHovered] = useState(false);
  const [renderDeferredMedia, setRenderDeferredMedia] = useState(false);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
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
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === activeSlide && isPlaying) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeSlide, isPlaying, renderDeferredMedia]);

  // Auto-advance slides unless hovered or paused by user
  useEffect(() => {
    if (isHovered || !isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isHovered, isPlaying, activeSlide, total]);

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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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
              className="object-cover object-center opacity-90"
            />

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
              className="absolute inset-0 h-full w-full object-cover object-center opacity-95"
            >
              <source src={slide.video} type="video/mp4" />
            </video>

            {/* Editorial gradient scrims: crisp left-side legibility + vivid right-side video motion */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,24,0.95)_0%,rgba(5,12,28,0.84)_38%,rgba(5,12,28,0.48)_64%,rgba(5,12,28,0.16)_88%,rgba(5,12,28,0.32)_100%)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_42%,rgba(23,172,228,0.16)_0%,transparent_58%)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,24,0.58)_0%,transparent_24%,transparent_58%,rgba(4,10,24,0.9)_100%)]"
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
                  <HeadingTag className="text-2xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(4,10,26,0.72)] sm:text-4xl lg:text-[clamp(2.15rem,3.1vw,3.15rem)]">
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
                  </HeadingTag>

                  <p className="max-w-lg text-sm leading-relaxed text-slate-200/95 drop-shadow-[0_1px_10px_rgba(4,10,26,0.8)] sm:text-[15px] lg:max-w-[540px] lg:text-base">
                    {slide.desc}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href={slide.link}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#0b1930] shadow-[0_10px_28px_rgba(0,0,0,0.3)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#17ace4] hover:text-white sm:px-5 sm:py-3"
                    >
                      <span>{slide.cta}</span>
                      <ChevronsRight size={16} />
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
                          key={`${activeSlide}-${isPlaying ? "run" : "pause"}-${isHovered ? "hover" : "free"}`}
                          aria-hidden
                          className={`hero-progress-bar absolute inset-y-0 left-0 rounded-full bg-[#17ace4] ${
                            !isPlaying || isHovered ? "is-paused" : ""
                          }`}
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
          <div className="mb-2.5 flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
            <h2 className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7dd7f7] sm:text-xs">
              A Decade of Delivering Manufacturing Excellence
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-white/20 via-white/10 to-transparent" />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3.5">
            {statItems.map((item) => (
              <MetricCard key={item.title} item={item} />
            ))}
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
      className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-3.5 backdrop-blur-md shadow-[0_12px_32px_rgba(4,12,30,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7dd7f7] hover:shadow-[0_18px_40px_rgba(23,172,228,0.22)] sm:p-4"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#17ace4] to-[#1c4584] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eaf8fe] text-[#1c4584] transition duration-300 group-hover:bg-[#17ace4] group-hover:text-white group-hover:shadow-sm">
        <Icon size={16} strokeWidth={2.2} />
      </div>
      <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-[11px]">
        {title}
      </p>
      <p className="mt-0.5 text-xl font-extrabold tracking-tight text-[#15356e] tabular-nums sm:text-2xl">
        {isNumeric ? `${count}${suffix}` : value}
      </p>
      <p className="mt-0.5 text-[11px] font-medium leading-snug text-slate-600 sm:text-xs">
        {subtitle}
      </p>
    </div>
  );
}
