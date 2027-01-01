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
    let cachedRect = null;
    let rafId = 0;
    let lastClientX = 0;
    let lastClientY = 0;

    const reset = () => {
      cachedRect = null;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (!active) return;
      active = false;
      offsetX = 0;
      offsetY = 0;
      xTo(0);
      yTo(0);
      ixTo(0);
      iyTo(0);
    };

    const onEnter = () => {
      const r = host.getBoundingClientRect();
      cachedRect = {
        left: r.left - offsetX,
        top: r.top - offsetY,
        width: r.width,
        height: r.height
      };
    };

    const updateMagnetic = () => {
      rafId = 0;
      if (!cachedRect || !cachedRect.width || !cachedRect.height) return;
      const dx = lastClientX - (cachedRect.left + cachedRect.width * 0.5);
      const dy = lastClientY - (cachedRect.top + cachedRect.height * 0.5);
      let sx = Math.max(-1, Math.min(1, dx / (cachedRect.width * 0.5 + RADIUS_PX * 0.5))) * MAX_SHIFT_PX;
      let sy = Math.max(-1, Math.min(1, dy / (cachedRect.height * 0.5 + RADIUS_PX * 0.5))) * MAX_SHIFT_PX;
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
    };

    const onMove = (event) => {
      if (!cachedRect) onEnter();
      lastClientX = event.clientX;
      lastClientY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateMagnetic);
      }
    };

    host.addEventListener("pointerenter", onEnter, { passive: true });
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", reset, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", reset);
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
