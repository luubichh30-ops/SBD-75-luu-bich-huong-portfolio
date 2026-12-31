"use client";

import { useEffect, useRef } from "react";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { isFinePointer, isReducedMotion, subscribeFrame } from "@/lib/motionRuntime";

const HOVER_SELECTOR = "a, button, [data-tilt], .tilt-host";

export default function CustomCursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!root || !dot || !ring) return undefined;
    if (isReducedMotion() || !isFinePointer()) return undefined;

    document.documentElement.classList.add("has-custom-cursor");

    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.5;
    let dx = tx;
    let dy = ty;
    let rx = tx;
    let ry = ty;
    let hasMoved = false;

    const onMove = (event) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      tx = event.clientX;
      ty = event.clientY;
      if (!hasMoved) {
        dx = rx = tx;
        dy = ry = ty;
        hasMoved = true;
      }
      root.classList.add("is-visible");
    };

    const onOver = (event) => {
      const hit = event.target instanceof Element && event.target.closest(HOVER_SELECTOR);
      root.classList.toggle("is-hover", Boolean(hit));
    };

    const onDown = () => root.classList.add("is-pressed");
    const onUp = () => root.classList.remove("is-pressed");
    const onLeave = () => root.classList.remove("is-visible", "is-hover", "is-pressed");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    const unsubscribe = subscribeFrame((_timeMs, dtRatio) => {
      if (!hasMoved) return;
      const dotA = 1 - Math.pow(1 - MOTION_CONFIG.CURSOR.DOT_LERP, dtRatio);
      const ringA = 1 - Math.pow(1 - MOTION_CONFIG.CURSOR.RING_LERP, dtRatio);
      dx += (tx - dx) * dotA;
      dy += (ty - dy) * dotA;
      rx += (tx - rx) * ringA;
      ry += (ty - ry) * ringA;
      dot.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
    });

    return () => {
      unsubscribe();
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="custom-cursor" aria-hidden="true">
      <div ref={dotRef} className="cursor-dot">
        <span className="cursor-dot-core" />
      </div>
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-ring-base" />
        <span className="cursor-ring-accent" />
      </div>
    </div>
  );
}
