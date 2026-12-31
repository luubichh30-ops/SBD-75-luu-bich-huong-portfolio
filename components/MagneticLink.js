"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { isFinePointer, isReducedMotion } from "@/lib/motionRuntime";
import TransitionLink from "./TransitionLink";

/**
 * Nút CTA "nam châm" (kéo tối đa 8px trong bán kính 80px) + gợn sóng ripple khi click.
 */
export default function MagneticLink({ href, className = "button", children, ...rest }) {
  const hostRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const inner = innerRef.current;
    if (!host || !inner || isReducedMotion()) return undefined;

    const onDown = (event) => {
      if (event.button !== 0) return;
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const size = Math.ceil(Math.max(rect.width, rect.height) * 2.1);
      const wave = document.createElement("span");
      wave.className = "ripple-wave";
      wave.setAttribute("aria-hidden", "true");
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${(event.clientX - rect.left).toFixed(1)}px`;
      wave.style.top = `${(event.clientY - rect.top).toFixed(1)}px`;
      wave.addEventListener("animationend", () => wave.remove(), { once: true });
      host.appendChild(wave);
    };

    host.addEventListener("pointerdown", onDown);

    if (!isFinePointer()) {
      return () => host.removeEventListener("pointerdown", onDown);
    }

    const { RADIUS_PX, MAX_SHIFT_PX, INNER_FACTOR } = MOTION_CONFIG.MAGNETIC;
    const quick = { duration: MOTION_CONFIG.DURATION.FAST, ease: MOTION_CONFIG.EASE.IN };
    const xTo = gsap.quickTo(host, "x", quick);
    const yTo = gsap.quickTo(host, "y", quick);
    const ixTo = gsap.quickTo(inner, "x", quick);
    const iyTo = gsap.quickTo(inner, "y", quick);

    let offsetX = 0;
    let offsetY = 0;
    let active = false;

    const reset = () => {
      if (!active) return;
      active = false;
      offsetX = 0;
      offsetY = 0;
      xTo(0);
      yTo(0);
      ixTo(0);
      iyTo(0);
    };

    const onMove = (event) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const baseLeft = rect.left - offsetX;
      const baseTop = rect.top - offsetY;
      const nx = Math.max(baseLeft, Math.min(event.clientX, baseLeft + rect.width));
      const ny = Math.max(baseTop, Math.min(event.clientY, baseTop + rect.height));
      const dist = Math.hypot(event.clientX - nx, event.clientY - ny);

      if (dist <= RADIUS_PX) {
        const dx = event.clientX - (baseLeft + rect.width * 0.5);
        const dy = event.clientY - (baseTop + rect.height * 0.5);
        const pull = 1 - dist / RADIUS_PX;
        let sx =
          Math.max(-1, Math.min(1, dx / (rect.width * 0.5 + RADIUS_PX * 0.5))) *
          MAX_SHIFT_PX *
          (0.45 + 0.55 * pull);
        let sy =
          Math.max(-1, Math.min(1, dy / (rect.height * 0.5 + RADIUS_PX * 0.5))) *
          MAX_SHIFT_PX *
          (0.45 + 0.55 * pull);
        const mag = Math.hypot(sx, sy);
        if (mag > MAX_SHIFT_PX) {
          sx = (sx / mag) * MAX_SHIFT_PX;
          sy = (sy / mag) * MAX_SHIFT_PX;
        }
        active = true;
        offsetX = sx;
        offsetY = sy;
        xTo(sx);
        yTo(sy);
        ixTo(sx * INNER_FACTOR);
        iyTo(sy * INNER_FACTOR);
      } else {
        reset();
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", reset);

    return () => {
      host.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", reset);
      gsap.set([host, inner], { clearProps: "transform" });
    };
  }, []);

  return (
    <span ref={hostRef} className="magnetic-wrap">
      <TransitionLink href={href} className={`ripple-host ${className}`.trim()} {...rest}>
        <span ref={innerRef} className="magnetic-inner">
          {children}
        </span>
      </TransitionLink>
    </span>
  );
}
