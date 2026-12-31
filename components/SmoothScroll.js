"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { isReducedMotion, setLenisInstance, subscribeFrame } from "@/lib/motionRuntime";

/**
 * Lenis điều khiển cuộn mượt, đồng bộ với ScrollTrigger và chạy trong vòng lặp gsap.ticker duy nhất.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (isReducedMotion()) return undefined;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: MOTION_CONFIG.DURATION.SLOW,
      smoothWheel: true,
      touchMultiplier: 1.4
    });

    lenis.on("scroll", ScrollTrigger.update);
    setLenisInstance(lenis);

    const unsubscribe = subscribeFrame((timeMs) => {
      lenis.raf(timeMs);
    });

    return () => {
      unsubscribe();
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
