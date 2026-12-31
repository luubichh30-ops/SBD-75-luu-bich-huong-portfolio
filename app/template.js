"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { isReducedMotion } from "@/lib/motionRuntime";

/**
 * app/template.js tự mount lại mỗi khi đổi route trong Next.js App Router.
 * Phát animation vào (trượt từ dưới lên 0.5s, stagger các khối lớn) và tự dọn dẹp khi unmount.
 */
export default function Template({ children }) {
  const shellRef = useRef(null);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || isReducedMotion()) return undefined;

    const blocks = shell.querySelectorAll(":scope > section, :scope > .section, :scope > div > section");
    const targets = blocks.length > 0 ? blocks : [shell];

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: 26,
        opacity: 0,
        duration: MOTION_CONFIG.TRANSITION.ENTER_SEC,
        stagger: MOTION_CONFIG.TRANSITION.STAGGER_SEC,
        ease: MOTION_CONFIG.EASE.IN,
        clearProps: "transform,opacity"
      });
    }, shellRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={shellRef} id="page-transition-shell" className="page-transition-shell">
      {children}
    </div>
  );
}
