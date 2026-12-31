"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { isReducedMotion } from "@/lib/motionRuntime";

export default function AboutScrollEffects() {
  useEffect(() => {
    if (isReducedMotion()) return undefined;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Lật 3D trục X cho 3 khung luận điểm chính
      gsap.utils.toArray(".pillar-flip-item").forEach((el) => {
        gsap.from(el, {
          rotationX: -32,
          y: 36,
          opacity: 0,
          transformPerspective: 1100,
          transformOrigin: "50% 100%",
          duration: MOTION_CONFIG.DURATION.SLOW,
          ease: MOTION_CONFIG.EASE.IN,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true
          }
        });
      });

      // Các khối reveal chung trên trang Giới thiệu
      gsap.utils.toArray("[data-about-reveal]").forEach((el, idx) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: MOTION_CONFIG.DURATION.MEDIUM,
          delay: (idx % 2) * 0.08,
          ease: MOTION_CONFIG.EASE.IN,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });

      // Xoay nhẹ hình minh họa trong 3 luận điểm khi cuộn
      gsap.utils.toArray(".pillar-svg").forEach((svg) => {
        gsap.to(svg, {
          rotation: 18,
          ease: "none",
          scrollTrigger: {
            trigger: svg,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
