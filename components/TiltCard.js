"use client";

import { useEffect, useRef } from "react";
import { MOTION_CONFIG } from "@/lib/motionConfig";

/**
 * Thẻ 3D tương tác trực tiếp bằng chuột (hover nghiêng 3D + kéo chuột xoay mượt).
 * Ghi trực tiếp style.transform với perspective(1000px) để luôn hoạt động ổn định
 * ngay cả khi Windows tắt Animation effects (prefers-reduced-motion).
 */
export default function TiltCard({
  children,
  className = "",
  maxDeg = MOTION_CONFIG.TILT.MAX_DEG,
  draggable3D = false,
  reveal = "",
  revealDelay = 0
}) {
  const hostRef = useRef(null);
  const surfaceRef = useRef(null);
  const fxLayerRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const surface = surfaceRef.current;
    const fxLayer = fxLayerRef.current;
    if (!host || !surface) return undefined;

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let baseRotX = 0;
    let baseRotY = 0;
    let curRotX = 0;
    let curRotY = 0;
    let cachedRect = null;
    let moveRafId = 0;
    let pendingEvent = null;

    const applyTransform = (rx, ry, tz) => {
      curRotX = rx;
      curRotY = ry;
      surface.style.transform = `perspective(1000px) translate3d(0, 0, ${tz}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    const onEnter = () => {
      cachedRect = host.getBoundingClientRect();
    };

    const spawnRipple = (clientX, clientY) => {
      if (!fxLayer) return;
      const rect = cachedRect || surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const size = Math.ceil(Math.max(rect.width, rect.height) * 2.05);
      const wave = document.createElement("span");
      wave.className = "ripple-wave";
      wave.setAttribute("aria-hidden", "true");
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${(clientX - rect.left).toFixed(1)}px`;
      wave.style.top = `${(clientY - rect.top).toFixed(1)}px`;
      wave.addEventListener("animationend", () => wave.remove(), { once: true });
      fxLayer.appendChild(wave);
    };

    const onDown = (event) => {
      if (event.button !== 0) return;
      cachedRect = host.getBoundingClientRect();
      spawnRipple(event.clientX, event.clientY);

      if (draggable3D) {
        dragging = true;
        startX = event.clientX;
        startY = event.clientY;
        baseRotX = curRotX;
        baseRotY = curRotY;
        surface.classList.add("is-tilting", "is-dragging");
        if (host.setPointerCapture) {
          try {
            host.setPointerCapture(event.pointerId);
          } catch {
            // ignore
          }
        }
      }
    };

    const flushMove = () => {
      moveRafId = 0;
      const event = pendingEvent;
      if (!event) return;
      const rect = cachedRect || host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const lx = event.clientX - rect.left;
      const ly = event.clientY - rect.top;
      surface.style.setProperty("--gx", `${lx.toFixed(1)}px`);
      surface.style.setProperty("--gy", `${ly.toFixed(1)}px`);

      if (draggable3D && dragging) {
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        const rx = Math.max(-45, Math.min(45, baseRotX - dy * 0.35));
        const ry = Math.max(-65, Math.min(65, baseRotY + dx * 0.4));
        applyTransform(rx, ry, 24);
        return;
      }

      if (event.pointerType === "touch") return;

      const rx = (0.5 - Math.min(1, Math.max(0, ly / rect.height))) * maxDeg * 2;
      const ry = (Math.min(1, Math.max(0, lx / rect.width)) - 0.5) * maxDeg * 2;

      surface.classList.add("is-tilting");
      applyTransform(rx, ry, MOTION_CONFIG.TILT.LIFT_Z_PX);
    };

    const onMove = (event) => {
      pendingEvent = {
        clientX: event.clientX,
        clientY: event.clientY,
        pointerType: event.pointerType
      };
      if (!moveRafId) {
        moveRafId = window.requestAnimationFrame(flushMove);
      }
    };

    const onUp = (event) => {
      if (!dragging) return;
      dragging = false;
      surface.classList.remove("is-dragging");
      if (host.releasePointerCapture) {
        try {
          host.releasePointerCapture(event.pointerId);
        } catch {
          // ignore
        }
      }
    };

    const onLeave = () => {
      cachedRect = null;
      if (moveRafId) {
        window.cancelAnimationFrame(moveRafId);
        moveRafId = 0;
      }
      if (dragging) return;
      surface.classList.remove("is-tilting");
      applyTransform(0, 0, 0);
    };

    const onTouchStart = () => surface.classList.add("is-pressed");
    const onTouchEnd = () => surface.classList.remove("is-pressed");

    host.addEventListener("pointerenter", onEnter, { passive: true });
    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onUp);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("touchstart", onTouchStart, { passive: true });
    host.addEventListener("touchend", onTouchEnd, { passive: true });
    host.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      if (moveRafId) window.cancelAnimationFrame(moveRafId);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("touchstart", onTouchStart);
      host.removeEventListener("touchend", onTouchEnd);
      host.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [maxDeg, draggable3D]);

  return (
    <div
      ref={hostRef}
      data-tilt
      className="tilt-host"
      data-reveal={reveal || undefined}
      style={revealDelay ? { "--reveal-delay": `${revealDelay}ms` } : undefined}
    >
      <div ref={surfaceRef} className={`tilt-surface ${className}`.trim()}>
        <div ref={fxLayerRef} className="tilt-fx-clip" aria-hidden="true">
          <span className="tilt-sheen" />
        </div>
        <div className="tilt-body">{children}</div>
      </div>
    </div>
  );
}
