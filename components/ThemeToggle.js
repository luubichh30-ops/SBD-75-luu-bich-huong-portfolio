"use client";

import { useEffect, useState } from "react";

const THEME_STORAGE_KEY = "lbhuong_theme";

/**
 * Nút chuyển giao diện Sáng / Tối, lưu trạng thái vào localStorage
 * để giữ nguyên giao diện đang chọn ngay cả khi tải lại trang (F5).
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    let saved = "";
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY) || "";
    } catch {
      saved = "";
    }
    const current = saved === "dark" || saved === "light"
      ? saved
      : document.documentElement.dataset.theme;
    const resolved = current === "dark" ? "dark" : "light";
    setTheme(resolved);
    document.documentElement.dataset.theme = resolved;
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Bỏ qua nếu trình duyệt chặn storage
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
      title={isDark ? "Chế độ sáng" : "Chế độ tối"}
    >
      <span className={`theme-toggle-icon${isDark ? " is-dark" : ""}`} aria-hidden="true">
        {isDark ? (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        )}
      </span>
    </button>
  );
}
