"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenisInstance } from "@/lib/motionRuntime";

/**
 * Dùng cuộn native của trình duyệt (không chặn sự kiện wheel bằng JS)
 * để đảm bảo 60/120fps mượt tuyệt đối trên Chrome, Edge, Safari và điện thoại.
 */
export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    setLenisInstance(null);
    return undefined;
  }, []);

  return null;
}
