"use client";

import Link from "next/link";
import { usePageTransition } from "./TransitionProvider";

/**
 * Bọc next/link để kích hoạt chuyển cảnh trang mượt mà.
 * Giữ nguyên hành vi mặc định khi nhấn Ctrl/Cmd/Shift/Alt hoặc chuột giữa để mở tab mới.
 */
export default function TransitionLink({ href, onClick, target, children, ...rest }) {
  const { navigateTo } = usePageTransition();

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (event.defaultPrevented) return;

    // Giữ nguyên mở tab mới / hành vi trình duyệt chuẩn
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      (target && target !== "_self")
    ) {
      return;
    }

    const url = typeof href === "string" ? href : href?.pathname || "";
    if (!url || /^https?:\/\/|^mailto:|^tel:/i.test(url)) {
      return;
    }

    event.preventDefault();
    navigateTo(url);
  };

  return (
    <Link href={href} target={target} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
