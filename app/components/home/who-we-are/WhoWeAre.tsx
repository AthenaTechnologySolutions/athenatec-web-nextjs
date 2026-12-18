"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ChevronRight } from "lucide-react";
import "./whoWeAre.scss";

function AnimatedCounter({
  end,
  suffix = "+",
  duration = 1800,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

function VideoPlayer() {
  return (
    <div className="wwa-video-wrap">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Athena professional and managed services"
        className="wwa-video"
      >
        <source src="/assets/videos/what-we-do.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

const deliveryStages = [
  {
    step: "01",
    title: "DISCOVERY",
    icon: "/assets/logo/discover.svg",
    items: [
      "Business & technical requirements",
      "Process assessment",
      "Solution and platform evaluation",
      "Scope definition",
      "Project roadmap",
    ],
  },
  {
    step: "02",
    title: "DESIGN",
    icon: "/assets/logo/design.svg",
    items: [
      "Solution architecture",
      "Functional specifications",
      "Manufacturing workflow design",
      "Integration design",
      "Use cases",
    ],
  },
  {
    step: "03",
    title: "DEVELOP",
    icon: "/assets/logo/devlop.svg",
    items: [
      "Configuration & customization",
      "Software development",
      "Unit & system testing",
      "Source code management",
      "Release preparation",
    ],
  },
  {
    step: "04",
    title: "IMPLEMENT",
    icon: "/assets/logo/implement.svg",
    items: [
      "System integration",
      "Integration testing",
      "Conference Room Pilots (CRP)",
      "User Acceptance Testing",
      "Training & deployment",
    ],
  },
  {
    step: "05",
    title: "SUPPORT & OPTIMIZE",
    icon: "/assets/logo/technical-support.svg",
    items: [
      "Application support",
      "User adoption",
      "Performance monitoring",
      "Continuous improvement",
      "System optimization",
    ],
  },
];

export default function WhoWeAre() {
  return (
    <>
      <section className="wwa-section" id="who-we-are">
        <div className="wwa-bg" aria-hidden>
          <div className="wwa-bg__grid" />
          <div className="wwa-bg__blob wwa-bg__blob--1" />
          <div className="wwa-bg__blob wwa-bg__blob--2" />
        </div>

        <div className="container wwa-grid">
          {/* Content */}
          <motion.div
            className="wwa-content"
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="wwa-eyebrow">Who We Are</span>

            <h2 className="wwa-title">
              Your Partner in{" "}
              <span className="wwa-title--accent">
                Manufacturing Technology Transformation.
              </span>
            </h2>

            <p className="wwa-desc !mb-4">
              Athena Technology Solutions brings together deep manufacturing
              domain knowledge, enterprise technology expertise and proven
              delivery experience to solve complex manufacturing challenges.
            </p>

            <p className="wwa-desc !mb-4">
              From connecting engineering and enterprise systems to enabling
              intelligent shop-floor operations, we help manufacturers build
              integrated, scalable and future-ready operations.
            </p>

            <p className="wwa-desc">
              Our teams combine specialized expertise across MES, PLM, ERP and
              Smart Factory technologies with a practical understanding of
              manufacturing processes. We work alongside our customers from
              solution discovery and design through implementation, optimization
              and ongoing support.
            </p>

            <Link href="/about" className="wwa-btn">
              <span>Meet our MES implementation experts</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>

          {/* Video */}
          <motion.div
            className="wwa-image-wrap"
            initial={{ opacity: 0, x: 48, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div className="wwa-image-frame">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Athena Technology Solutions manufacturing transformation"
                className="wwa-image aspect-[5/3]"
              >
                <source src="/assets/videos/who-we-are.mp4" type="video/mp4" />
              </video>
              <div className="wwa-image-glow" aria-hidden />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="partners-section" id="partners">
        <div className="container">
          <motion.div
            className="partners-header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="partners-title">
              Powering Manufacturing with Siemens Opcenter
            </h3>
          </motion.div>

          <motion.div
            className="partner-showcase"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="partner-showcase__visual">
              <Image
                src="/assets/images/siemens-alliance-partner.jpg"
                alt="Siemens Digital Industries Software Alliance Partner"
                width={640}
                height={360}
                className="partner-showcase__image"
                quality={95}
              />
            </div>

            <div className="partner-showcase__body">
              <div className="partner-showcase__brand">
                <Image
                  src="/assets/images/images-3.webp"
                  alt="Siemens"
                  width={52}
                  height={52}
                  className="h-12 w-12 rounded-full object-contain shadow-sm"
                  quality={85}
                />
                <div>
                  <span className="partner-showcase__tag">
                    SIEMENS ALLIANCE PARTNER
                  </span>
                  <h4>Deep Opcenter Expertise for Complex Manufacturing.</h4>
                </div>
              </div>

              <p className="partner-showcase__desc !mb-3">
                As a Siemens Alliance Partner, Athena brings specialized
                expertise in Siemens Opcenter MES to help manufacturers manage
                complex production environments.
              </p>
              <p className="partner-showcase__desc">
                From implementation and upgrades to system integration,
                optimization and ongoing support, we help manufacturers
                strengthen shop-floor execution, improve operational visibility
                and build scalable manufacturing operations.
              </p>

              {/* <div className="partner-showcase__industries">
                <span>Semiconductor</span>
                <span>Electronics</span>
                <span>Medical Devices</span>
                <span>Clean Energy</span>
              </div> */}

              <div className="partner-showcase__actions">
                <Link href="/siemens-opcenter-mes" className="partner-btn">
                  <span>Know More</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          WHAT WE DO
      ═══════════════════════════════════════════════════ */}
      <section className="what-we-do" id="what-we-do">
        <div className="what-container">
          <motion.div
            className="what-media"
            initial={{ opacity: 0, x: -40, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <VideoPlayer />
          </motion.div>

          <motion.div
            className="what-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-eyebrow">WHAT WE DO</span>

            <h2 className="what-title">
              Comprehensive Professional <br /> and Managed Services
            </h2>

            <p className="what-text">
              Central to our expertise is a robust suite of professional
              services, focused on the end-to-end implementation of MES
              (Manufacturing Execution Systems), as well as PLM, ERP, CMMS,
              Smart Factory Analytics, and customized Managed Services, all
              engineered to enhance efficiency and drive digital transformation.
            </p>

            <div className="divider" />

            <div className="stats">
              <div className="stat">
                <div className="stat-value">
                  <AnimatedCounter end={100} />
                </div>
                <div className="stat-label">Project Excellence</div>
              </div>
              <div className="stat">
                <div className="stat-value">
                  <AnimatedCounter end={60} />
                </div>
                <div className="stat-label">Client Success Stories</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          ATHENA PROFESSIONAL SERVICES
      ═══════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden bg-[linear-gradient(180deg,#f3f9ff_0%,#ffffff_55%,#ebf5ff_100%)] py-16 sm:py-20 lg:py-24"
        id="athena-professional-services"
      >
        {/* Subtle ambient radial glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(56,189,248,0.12),transparent_60%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-6 xl:px-8">
          {/* Header */}
          <motion.div
            className="mx-auto w-full text-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0b2a6f] sm:text-sm">
              ATHENA PROFESSIONAL SERVICES
            </p>
            {/* <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#fbbf24]" /> */}

            <h2 className="mt-4 whitespace-nowrap text-[clamp(0.58rem,2.8vw,2.35rem)] font-extrabold leading-tight tracking-tight text-[#061e5c]">
              From Manufacturing Challenges to Measurable Outcomes
            </h2>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-[#334155] sm:text-base">
              Our structured delivery approach takes manufacturing initiatives
              from initial discovery through solution deployment and continuous
              improvement.
            </p>
          </motion.div>

          <div className="relative mt-12 sm:mt-14">
            <div
              aria-hidden
              className="pointer-events-none absolute left-[10%] right-[10%] top-[36px] hidden h-[2px] bg-[#dbeafe] lg:block"
            />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3 xl:gap-4">
              {deliveryStages.map((stage, idx) => (
                  <motion.div
                    key={stage.step}
                    className="relative flex flex-col items-center"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {/* Connector arrow badge between cards on laptop & desktop */}
                    {idx < deliveryStages.length - 1 && (
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-5 top-[22px] z-20 hidden h-7 w-7 items-center justify-center rounded-full bg-[#17ACE4] text-white shadow-[0_4px_12px_rgba(23,172,228,0.35)] ring-2 ring-white lg:flex"
                      >
                        <ChevronRight size={16} strokeWidth={2.75} />
                      </div>
                    )}

                    {/* Top Circular Icon */}
                    <div className="relative z-10 -mb-9 flex h-[72px] w-[72px] items-center justify-center rounded-full shadow-[0_10px_24px_rgba(3,105,161,0.3)] ring-4 ring-white">
                      <Image
                        src={stage.icon}
                        alt={stage.title}
                        width={72}
                        height={72}
                        className="h-[72px] w-[72px] rounded-full object-contain"
                      />
                    </div>

                    {/* Card Body */}
                    <div className="flex h-full w-full flex-col rounded-2xl border border-[#dbeafe] bg-white/95 px-4 pb-6 pt-12 shadow-[0_12px_32px_rgba(15,45,107,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#93c5fd] hover:shadow-[0_18px_40px_rgba(15,45,107,0.12)] lg:px-3 xl:px-4">
                      {/* Slanted Gold Number + Navy Title Pill */}
                      <div className="relative mb-4 flex h-[34px] items-stretch overflow-hidden rounded-full bg-gradient-to-r from-[#0a367c] to-[#062459] shadow-sm">
                        <span className="relative z-10 flex shrink-0 items-center justify-center bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] pl-3.5 pr-3 text-sm font-extrabold text-[#061e5c] lg:pl-2.5 lg:pr-2 lg:text-xs xl:pl-3.5 xl:pr-3 xl:text-sm">
                          <span className="relative z-10">{stage.step}</span>
                          <span
                            aria-hidden
                            className="absolute -right-2 inset-y-0 w-4 -skew-x-[16deg] bg-gradient-to-b from-[#fbbf24] to-[#f59e0b]"
                          />
                        </span>
                        <span className="relative z-0 flex flex-1 items-center justify-center pl-4 pr-2.5 text-center text-[11px] font-bold uppercase tracking-wider text-white lg:pl-3 lg:pr-1.5 lg:text-[9.5px] lg:tracking-wide xl:pl-4 xl:pr-2.5 xl:text-[11px] xl:tracking-wider">
                          {stage.title}
                        </span>
                      </div>

                      {/* Bullet Points */}
                      <ul className="space-y-2.5 text-left">
                        {stage.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13px] leading-snug text-[#1e293b] lg:gap-2 lg:text-[12px] xl:gap-2.5 xl:text-[13px]"
                          >
                            <span
                              aria-hidden
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a367c]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
