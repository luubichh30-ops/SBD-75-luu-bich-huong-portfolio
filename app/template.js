"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/lib/motionConfig";

/**
 * app/template.js tự mount lại mỗi khi đổi route trong Next.js App Router.
 * Chỉ fade nhẹ khung chuyển trang để các section bên dưới vẫn chờ ViewportReveal khi cuộn tới.
 */
export default function Template({ children }) {
  const shellRef = useRef(null);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        shell,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.3,
          ease: MOTION_CONFIG.EASE.IN,
          clearProps: "opacity"
        }
      );
    }, shellRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={shellRef} id="page-transition-shell" className="page-transition-shell">
      {children}
    </div>
  );
}
