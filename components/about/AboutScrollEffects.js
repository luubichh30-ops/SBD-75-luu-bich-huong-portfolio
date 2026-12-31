"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutScrollEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Xoay nhẹ hình minh họa SVG trong các thẻ giá trị cốt lõi khi cuộn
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
