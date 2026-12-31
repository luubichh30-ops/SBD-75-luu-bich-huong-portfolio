"use client";

import gsap from "gsap";
import { MOTION_CONFIG } from "./motionConfig";

/**
 * Runtime dùng chung một vòng lặp animation duy nhất (gsap.ticker) cho mọi hiệu ứng nền
 * (Lenis, con trỏ lerp, TiltCard, Three.js) và tự dừng khi tab ẩn.
 */
const subscribers = new Set();
let tickerStarted = false;
let visibilityBound = false;
let lenisRef = null;

export const sharedMotionState = {
  heroScrollProgress: 0,
  heroIntroExpand: 1
};

export function isReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function isLowEndDevice() {
  if (typeof navigator === "undefined") return false;
  const cores = navigator.hardwareConcurrency || 8;
  const memory = navigator.deviceMemory || 8;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  return (
    saveData ||
    cores <= MOTION_CONFIG.LOW_END.MIN_CORES ||
    memory <= MOTION_CONFIG.LOW_END.MIN_MEMORY_GB
  );
}

export function setLenisInstance(instance) {
  lenisRef = instance;
}

export function getLenisInstance() {
  return lenisRef;
}

function onMasterTick(timeSec, deltaMs) {
  if (typeof document !== "undefined" && document.hidden) return;
  if (isReducedMotion()) return;
  const dtRatio = Math.min(3.5, Math.max(0.25, (deltaMs || 16.67) / 16.67));
  const timeMs = timeSec * 1000;
  subscribers.forEach((fn) => fn(timeMs, dtRatio, timeSec));
}

function ensureTicker() {
  if (typeof window === "undefined") return;

  if (!tickerStarted) {
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(onMasterTick);
    tickerStarted = true;
  }

  if (!visibilityBound) {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (lenisRef) lenisRef.stop();
        gsap.ticker.sleep();
      } else if (!isReducedMotion()) {
        if (lenisRef) lenisRef.start();
        gsap.ticker.wake();
      }
    });
    visibilityBound = true;
  }
}

export function subscribeFrame(fn) {
  ensureTicker();
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}
