"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import TransitionLink from "./TransitionLink";
import MagneticLink from "./MagneticLink";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/du-an", label: "Dự án" },
  { href: "/tong-ket", label: "Tổng kết" }
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <TransitionLink className="brand" href="/" aria-label="_lbhuong_ — Trang chủ">
          <span className="brand-avatar" aria-hidden="true">
            <img
              src="/images/avatar-lbhuong.jpg"
              alt="Avatar Lưu Bích Hương"
              className="brand-avatar-img"
            />
          </span>
          <span className="brand-handle">_lbhuong_</span>
        </TransitionLink>

        <nav
          id="primary-nav"
          className={`primary-nav${open ? " is-open" : ""}`}
          aria-label="Điều hướng chính"
        >
          <ul className="nav-list">
            {LINKS.map((item) => {
              const cleanPath = (pathname || "/").replace(/\/+$/, "") || "/";
              const active = cleanPath === item.href;
              return (
                <li key={item.href}>
                  <TransitionLink
                    className={`nav-link${active ? " is-active" : ""}`}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <ThemeToggle />

          <MagneticLink className="btn-pill btn-pill-accent header-cta" href="/du-an">
            <span>Xem dự án</span>
            <span className="pill-arrow" aria-hidden="true">↗</span>
          </MagneticLink>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle-bar" aria-hidden="true" />
            <span className="menu-toggle-bar" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
