"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { isReducedMotion, sharedMotionState } from "@/lib/motionRuntime";

function splitIntoMaskLines(element) {
  if (!element) return [];
  const raw = element.dataset.originalText || element.textContent.replace(/\s+/g, " ").trim();
  element.dataset.originalText = raw;
  element.setAttribute("aria-label", raw);

  const words = raw.split(" ").filter(Boolean);
  element.textContent = "";

  const probes = words.map((word, idx) => {
    const span = document.createElement("span");
    span.textContent = word;
    span.style.display = "inline-block";
    element.appendChild(span);
    if (idx < words.length - 1) {
      element.appendChild(document.createTextNode(" "));
    }
    return span;
  });

  const lines = [];
  let currentTop = null;
  let buf = [];

  probes.forEach((span) => {
    const top = Math.round(span.offsetTop);
    if (currentTop === null || Math.abs(top - currentTop) <= 4) {
      currentTop = currentTop === null ? top : currentTop;
      buf.push(span.textContent);
    } else {
      lines.push(buf.join(" "));
      buf = [span.textContent];
      currentTop = top;
    }
  });
  if (buf.length) lines.push(buf.join(" "));

  element.textContent = "";
  return lines.map((lineText) => {
    const mask = document.createElement("span");
    mask.className = "mask-line";
    mask.setAttribute("aria-hidden", "true");
    const inner = document.createElement("span");
    inner.className = "mask-line-inner";
    inner.textContent = lineText;
    mask.appendChild(inner);
    element.appendChild(mask);
    return inner;
  });
}

export default function ScrollReveal() {
  useEffect(() => {
    if (isReducedMotion()) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    let resizeTimer = 0;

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

      // 1) Giới thiệu: chữ trượt từ trái, khối trang trí xoay vào
      const aboutSlides = gsap.utils.toArray("#gioi-thieu [data-about-slide]");
      if (aboutSlides.length) {
        gsap.from(aboutSlides, {
          x: -44,
          opacity: 0,
          duration: MOTION_CONFIG.DURATION.SLOW,
          stagger: 0.1,
          ease: MOTION_CONFIG.EASE.IN,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "#gioi-thieu", start: "top 80%", once: true }
        });
      }

      const ornament = document.getElementById("about-ornament");
      if (ornament) {
        gsap.from(ornament, {
          rotation: -120,
          scale: 0.6,
          opacity: 0,
          duration: MOTION_CONFIG.DURATION.SLOW,
          ease: MOTION_CONFIG.EASE.IN,
          scrollTrigger: { trigger: "#gioi-thieu", start: "top 80%", once: true }
        });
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

      // 2) Mục tiêu học tập: các thẻ lật lên theo trục X, lệch nhau 0.12s
      const flipCards = gsap.utils.toArray("#muc-tieu .goal-flip-item");
      if (flipCards.length) {
        gsap.from(flipCards, {
          rotationX: -54,
          y: 34,
          opacity: 0,
          transformPerspective: 1000,
          transformOrigin: "50% 100%",
          duration: MOTION_CONFIG.DURATION.SLOW,
          stagger: MOTION_CONFIG.GOAL_FLIP_STAGGER_SEC,
          ease: MOTION_CONFIG.EASE.IN,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "#muc-tieu", start: "top 80%", once: true }
        });
      }

      // 3) Mục tiêu Portfolio: chữ lớn hiện theo từng dòng bằng mask reveal
      const statementEl = document.getElementById("portfolio-heading");
      const closingActions = document.getElementById("closing-actions");
      if (statementEl) {
        let revealed = false;
        let lineInners = splitIntoMaskLines(statementEl);
        gsap.set(lineInners, { yPercent: 112 });
        if (closingActions) gsap.set(closingActions, { y: 18, opacity: 0 });

        ScrollTrigger.create({
          trigger: "#muc-tieu-portfolio",
          start: "top 80%",
          once: true,
          onEnter: () => {
            revealed = true;
            const tl = gsap.timeline({ defaults: { ease: MOTION_CONFIG.EASE.IN } });
            tl.to(lineInners, {
              yPercent: 0,
              duration: 0.75,
              stagger: 0.1
            });
            if (closingActions) {
              tl.to(
                closingActions,
                { y: 0, opacity: 1, duration: 0.5, clearProps: "transform" },
                0.28
              );
            }
          }
        });

        const onResize = () => {
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            lineInners = splitIntoMaskLines(statementEl);
            gsap.set(lineInners, { yPercent: revealed ? 0 : 112 });
          }, 180);
        };
        window.addEventListener("resize", onResize, { passive: true });
        ctx.add(() => window.removeEventListener("resize", onResize));
      }

      // 4) Footer: tên nổi lên với bóng nhiều lớp tách độ sâu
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
      window.clearTimeout(resizeTimer);
      sharedMotionState.heroScrollProgress = 0;
      ctx.revert();
    };
  }, []);

  return null;
}
