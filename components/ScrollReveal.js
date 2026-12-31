"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { sharedMotionState } from "@/lib/motionRuntime";

export default function ScrollReveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 0) Scrub tiến trình cuộn Hero -> xoay khối 3D
      const hero = document.getElementById("hero");
      if (hero) {
        ScrollTrigger.create({
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            sharedMotionState.heroScrollProgress = self.progress;
          }
        });
      }

      // Chuyển màu nền nhẹ giữa các section (chỉ animate opacity)
      const bindTint = (sectionId, tintId, peak) => {
        const sec = document.getElementById(sectionId);
        const tint = document.getElementById(tintId);
        if (!sec || !tint) return;
        gsap
          .timeline({
            scrollTrigger: { trigger: sec, start: "top 85%", end: "bottom 20%", scrub: true }
          })
          .fromTo(tint, { opacity: 0 }, { opacity: peak, ease: "none", duration: 0.45 })
          .to(tint, { opacity: 0, ease: "none", duration: 0.55 });
      };
      bindTint("gioi-thieu", "bg-tint-about", 0.9);
      bindTint("muc-tieu", "bg-tint-goals", 0.92);
      bindTint("muc-tieu-portfolio", "bg-tint-closing", 0.85);

      // 1) Khối trang trí mục Giới thiệu xoay liên tục theo tiến trình cuộn
      const ornament = document.getElementById("about-ornament");
      if (ornament) {
        const svg = ornament.querySelector("svg");
        if (svg) {
          gsap.to(svg, {
            rotation: 145,
            ease: "none",
            scrollTrigger: {
              trigger: "#gioi-thieu",
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          });
        }
      }

      // 2) Footer: tên nổi lên với bóng nhiều lớp tách độ sâu
      const footer = document.querySelector(".site-footer");
      if (footer) {
        const nameMain = footer.querySelector(".footer-name-main");
        const shadows = gsap.utils.toArray(footer.querySelectorAll(".footer-name-shadow"));

        if (nameMain) {
          gsap.set(nameMain, { y: 28, opacity: 0 });
          if (shadows.length) gsap.set(shadows, { x: 0, y: 28, opacity: 0 });

          ScrollTrigger.create({
            trigger: footer,
            start: "top 90%",
            once: true,
            onEnter: () => {
              const ftl = gsap.timeline({ defaults: { ease: MOTION_CONFIG.EASE.IN } });
              ftl.to(nameMain, { y: 0, opacity: 1, duration: MOTION_CONFIG.DURATION.MEDIUM }, 0);
              shadows.forEach((layer, index) => {
                const depth = shadows.length - index;
                ftl.to(
                  layer,
                  { x: depth * 2.5, y: depth * 3.5, opacity: 1, duration: MOTION_CONFIG.DURATION.SLOW },
                  0.06
                );
              });
            }
          });
        }
      }
    });

    return () => {
      sharedMotionState.heroScrollProgress = 0;
      ctx.revert();
    };
  }, []);

  return null;
}
