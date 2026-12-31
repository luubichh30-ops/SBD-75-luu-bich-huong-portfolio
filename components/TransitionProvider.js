"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { getLenisInstance, isReducedMotion } from "@/lib/motionRuntime";

const TransitionContext = createContext({
  navigateTo: () => {}
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

function normalizePath(path) {
  if (!path) return "/";
  const clean = path.split("?")[0].split("#")[0];
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export default function TransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef(null);
  const barRef = useRef(null);
  const busyRef = useRef(false);

  // Rút lớp phủ khi route mới đã mount xong
  useEffect(() => {
    busyRef.current = false;
    const overlay = overlayRef.current;
    const bar = barRef.current;
    if (!overlay || !bar) return;

    if (isReducedMotion()) {
      gsap.set(overlay, { opacity: 0, pointerEvents: "none" });
      gsap.set(bar, { scaleX: 0 });
      return;
    }

    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    if (Number(gsap.getProperty(overlay, "opacity")) > 0.01) {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(overlay, { pointerEvents: "none" });
          gsap.set(bar, { scaleX: 0, transformOrigin: "0% 50%" });
          ScrollTrigger.refresh();
        }
      });
      tl.to(
        bar,
        {
          scaleX: 0,
          transformOrigin: "100% 50%",
          duration: MOTION_CONFIG.TRANSITION.OVERLAY_OUT_SEC * 0.7,
          ease: MOTION_CONFIG.EASE.IN_OUT
        },
        0
      ).to(
        overlay,
        {
          opacity: 0,
          duration: MOTION_CONFIG.TRANSITION.OVERLAY_OUT_SEC,
          ease: MOTION_CONFIG.EASE.IN
        },
        0.05
      );
    }
  }, [pathname]);

  const navigateTo = useCallback(
    (href) => {
      if (!href) return;

      // Link neo trong cùng trang (#gioi-thieu, #top...)
      if (href.startsWith("#")) {
        const target = href === "#top" ? 0 : document.querySelector(href);
        const lenis = getLenisInstance();
        if (target !== null) {
          if (lenis && !isReducedMotion()) {
            lenis.scrollTo(target, { offset: target === 0 ? 0 : -56 });
          } else if (target === 0) {
            window.scrollTo(0, 0);
          } else {
            target.scrollIntoView({ behavior: isReducedMotion() ? "auto" : "smooth" });
          }
        }
        return;
      }

      if (normalizePath(href) === normalizePath(pathname)) {
        return;
      }

      // Giảm chuyển động: chuyển trang ngay lập tức
      if (isReducedMotion()) {
        router.push(href);
        return;
      }

      if (busyRef.current) return;
      busyRef.current = true;

      // Dọn toàn bộ ScrollTrigger của trang cũ trước khi chuyển route để tránh rò rỉ
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

      const overlay = overlayRef.current;
      const bar = barRef.current;
      const shell = document.getElementById("page-transition-shell");

      const pushRoute = () => {
        if (typeof document.startViewTransition === "function") {
          document.startViewTransition(() => {
            router.push(href);
          });
        } else {
          router.push(href);
        }
      };

      const tl = gsap.timeline({
        onComplete: pushRoute
      });

      if (shell) {
        tl.to(
          shell,
          {
            y: -26,
            opacity: 0,
            duration: MOTION_CONFIG.TRANSITION.EXIT_SEC,
            ease: MOTION_CONFIG.EASE.IN_OUT
          },
          0
        );
      }

      if (overlay && bar) {
        gsap.set(overlay, { pointerEvents: "auto" });
        gsap.set(bar, { scaleX: 0, transformOrigin: "0% 50%" });
        tl.to(
          overlay,
          {
            opacity: 0.96,
            duration: MOTION_CONFIG.TRANSITION.OVERLAY_IN_SEC,
            ease: MOTION_CONFIG.EASE.IN_OUT
          },
          0.04
        ).to(
          bar,
          {
            scaleX: 1,
            duration: MOTION_CONFIG.TRANSITION.OVERLAY_IN_SEC,
            ease: MOTION_CONFIG.EASE.IN_OUT
          },
          0.04
        );
      }
    },
    [pathname, router]
  );

  return (
    <TransitionContext.Provider value={{ navigateTo }}>
      {children}
      <div
        ref={overlayRef}
        className="route-overlay"
        aria-hidden="true"
      >
        <div ref={barRef} className="route-overlay-bar" />
      </div>
    </TransitionContext.Provider>
  );
}
