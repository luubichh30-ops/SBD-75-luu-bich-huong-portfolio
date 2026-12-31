"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function parseDelayMs(el) {
  const inlineVal = el.style.getPropertyValue("--reveal-delay").trim();
  if (!inlineVal) return 0;
  if (inlineVal.endsWith("ms")) {
    const n = Number.parseFloat(inlineVal);
    return Number.isFinite(n) ? n : 0;
  }
  if (inlineVal.endsWith("s")) {
    const n = Number.parseFloat(inlineVal);
    return Number.isFinite(n) ? n * 1000 : 0;
  }
  const n = Number.parseFloat(inlineVal);
  return Number.isFinite(n) ? n : 0;
}

export default function ViewportReveal() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");

    const timers = new Set();
    const observed = new WeakSet();

    const markRevealed = (el, immediate = false) => {
      if (el.classList.contains("is-revealed")) return;
      el.classList.add("is-revealed");
      if (immediate) {
        el.classList.add("is-settled");
        return;
      }
      const delayMs = parseDelayMs(el);
      const timerId = window.setTimeout(() => {
        el.classList.add("is-settled");
        timers.delete(timerId);
      }, delayMs + 820);
      timers.add(timerId);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          markRevealed(el, false);
          intersectionObserver.unobserve(el);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -7% 0px"
      }
    );

    const registerElements = (root = document, fromMutation = false) => {
      const nodes = root.querySelectorAll("[data-reveal]:not(.is-revealed)");
      const vh = window.innerHeight || document.documentElement.clientHeight;
      nodes.forEach((el) => {
        if (observed.has(el)) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom <= 0 && rect.height > 0) {
          markRevealed(el, true);
          return;
        }
        if (fromMutation && rect.top < vh * 0.96 && rect.bottom > 0) {
          observed.add(el);
          window.requestAnimationFrame(() => {
            markRevealed(el, false);
          });
          return;
        }
        observed.add(el);
        intersectionObserver.observe(el);
      });
    };

    registerElements(document, false);

    let rafId = 0;
    const mutationObserver = new MutationObserver(() => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        registerElements(document, true);
      });
    });

    if (document.body) {
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
      });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, [pathname]);

  return null;
}
