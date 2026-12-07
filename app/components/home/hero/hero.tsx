"use client";
import HeroCarousel from "./HeroCarousel";
import "./hero.scss";
import { useEffect, useState } from "react";
import { logos } from "@/app/components/ClientLogos";
import Image from "next/image";

export default function HeroSection() {
  const [cloneMarquee, setCloneMarquee] = useState(false);

  useEffect(() => {
    const scheduleClone = () => {
      const requestIdle =
        window.requestIdleCallback ?? ((callback) => window.setTimeout(callback, 1));
      const cancelIdle =
        window.cancelIdleCallback ?? ((id) => window.clearTimeout(id));
      const idleId = requestIdle(() => setCloneMarquee(true));

      return () => cancelIdle(idleId);
    };

    if (document.readyState === "complete") {
      return scheduleClone();
    }

    let cleanup: void | (() => void);
    const onLoad = () => {
      cleanup = scheduleClone();
    };

    window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      cleanup?.();
    };
  }, []);

  const marqueeLogos = cloneMarquee ? [...logos, ...logos] : logos;

  return (
    <>
      <HeroCarousel />

      <section className="relative overflow-hidden bg-white py-14 sm:py-16">
        <div className="mx-auto mb-8 px-6">
          <h3 className="text-center text-lg font-bold text-gray-600">
            Trusted by Global Manufacturing Leaders
          </h3>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className={`marquee-track ${cloneMarquee ? "is-animated" : ""}`}>
            {marqueeLogos.map((logo, i) => (
              <div
                key={`${logo.src}-${i}`}
                className="relative h-[88px] w-[160px] shrink-0"
                aria-hidden={i >= logos.length}
              >
                <Image
                  src={logo.src}
                  alt={i >= logos.length ? "" : logo.name}
                  width={160}
                  height={88}
                  sizes="160px"
                  className="h-full w-full object-contain opacity-80"
                  loading="lazy"
                  quality={75}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
