"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import { isFinePointer, sharedMotionState } from "@/lib/motionRuntime";
import HeroScene from "./HeroScene";
import MagneticLink from "./MagneticLink";
import TransitionLink from "./TransitionLink";

const TITLE = "Portfolio.";
const PHRASES = [
  "Xin chào, mình là Lưu Bích Hương — sinh viên ngành Khoa học quản lý tại Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội.",
  "Lưu trữ bài tập, tư duy quản trị và hành trình khám phá môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo."
];

export default function Hero() {
  const rootRef = useRef(null);
  const typedRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    // 1) Chuỗi vào trang dưới 2 giây: nền mờ dần -> lưới hạt nở ra -> tiêu đề & panel rõ dần từ blur -> CTA cuối cùng
    const ctx = gsap.context(() => {
      sharedMotionState.heroIntroExpand = 0.35;

      const veil = root.querySelector(".hero-intro-veil");
      const sceneLayer = root.querySelector(".hero-scene");
      const kicker = root.querySelector(".hero-kicker");
      const charWraps = root.querySelectorAll(".hero-char-wrap");
      const panel = root.querySelector(".hero-panel");
      const actions = root.querySelector(".hero-actions");

      if (veil) gsap.set(veil, { opacity: 0.92 });
      if (sceneLayer) gsap.set(sceneLayer, { scale: 0.78, opacity: 0 });
      if (kicker) gsap.set(kicker, { y: 18, opacity: 0, filter: "blur(10px)" });
      gsap.set(charWraps, { y: 34, opacity: 0, filter: "blur(10px)" });
      if (panel) gsap.set(panel, { y: 26, opacity: 0, filter: "blur(10px)" });
      if (actions) gsap.set(actions, { y: 18, opacity: 0, filter: "blur(10px)" });

      const tl = gsap.timeline({ defaults: { ease: MOTION_CONFIG.EASE.IN } });
      if (veil) tl.to(veil, { opacity: 0, duration: 0.55, ease: MOTION_CONFIG.EASE.IN_OUT }, 0);
      if (sceneLayer) tl.to(sceneLayer, { scale: 1, opacity: 1, duration: 0.75 }, 0.14);
      tl.to(sharedMotionState, { heroIntroExpand: 1, duration: 0.75 }, 0.14);
      if (kicker) {
        tl.to(kicker, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.5, clearProps: "filter,transform" }, 0.38);
      }
      tl.to(charWraps, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.55, stagger: 0.025, clearProps: "filter,transform" }, 0.45);
      if (panel) {
        tl.to(panel, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, clearProps: "filter,transform" }, 0.55);
      }
      if (actions) {
        tl.to(actions, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.55, clearProps: "filter,transform" }, 1.1);
      }
    }, rootRef);

    // 2) Phản ứng từng ký tự tiêu đề theo khoảng cách chuột (tối đa 6 độ xoay)
    if (!isFinePointer()) {
      return () => ctx.revert();
    }

    const wraps = Array.from(root.querySelectorAll(".hero-char-wrap"));
    const chars = Array.from(root.querySelectorAll(".hero-char"));
    const { REACT_RADIUS_PX, MAX_ROTATE_DEG, MAX_SHIFT_PX } = MOTION_CONFIG.HERO_CHAR;

    let charRafId = 0;
    let lastMx = 0;
    let lastMy = 0;

    const applyCharTilt = () => {
      charRafId = 0;
      const mx = lastMx;
      const my = lastMy;
      for (let i = 0; i < chars.length; i += 1) {
        const rect = wraps[i].getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dx = cx - mx;
        const dy = cy - my;
        const dist = Math.hypot(dx, dy);

        if (dist < REACT_RADIUS_PX) {
          const factor = 1 - dist / REACT_RADIUS_PX;
          const inv = dist > 0.001 ? 1 / dist : 0;
          const rot = Math.max(
            -MAX_ROTATE_DEG,
            Math.min(MAX_ROTATE_DEG, (dx / REACT_RADIUS_PX) * MAX_ROTATE_DEG * 1.5 * factor)
          );
          gsap.to(chars[i], {
            x: dx * inv * MAX_SHIFT_PX * factor,
            y: dy * inv * MAX_SHIFT_PX * factor,
            rotation: rot,
            duration: MOTION_CONFIG.DURATION.FAST,
            delay: Math.min(dist * 0.00028, 0.075),
            ease: MOTION_CONFIG.EASE.IN,
            overwrite: "auto"
          });
        } else {
          gsap.to(chars[i], {
            x: 0,
            y: 0,
            rotation: 0,
            duration: MOTION_CONFIG.DURATION.MEDIUM,
            ease: MOTION_CONFIG.EASE.IN,
            overwrite: "auto"
          });
        }
      }
    };

    const onMove = (event) => {
      lastMx = event.clientX;
      lastMy = event.clientY;
      if (!charRafId) {
        charRafId = window.requestAnimationFrame(applyCharTilt);
      }
    };

    const onLeave = () => {
      if (charRafId) {
        window.cancelAnimationFrame(charRafId);
        charRafId = 0;
      }
      gsap.to(chars, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: MOTION_CONFIG.DURATION.MEDIUM,
        ease: MOTION_CONFIG.EASE.IN,
        overwrite: "auto"
      });
    };

    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);

    return () => {
      if (charRafId) window.cancelAnimationFrame(charRafId);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      ctx.revert();
    };
  }, []);

  // Typewriter mượt trong panel kem nổi bên phải
  useEffect(() => {
    const el = typedRef.current;
    if (!el) return undefined;

    let timerId = 0;
    let phraseIdx = 0;
    let charIdx = PHRASES[0].length;
    let deleting = true;

    const tick = () => {
      if (document.hidden) {
        timerId = window.setTimeout(tick, 600);
        return;
      }
      const phrase = PHRASES[phraseIdx];
      charIdx += deleting ? -1 : 1;
      el.textContent = phrase.slice(0, Math.max(0, charIdx));

      let delay = deleting ? 22 : 38;
      if (!deleting && charIdx === phrase.length) {
        deleting = true;
        delay = 2600;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % PHRASES.length;
        delay = 360;
      }
      timerId = window.setTimeout(tick, delay);
    };

    timerId = window.setTimeout(tick, 2200);
    return () => {
      window.clearTimeout(timerId);
      el.textContent = PHRASES[0];
    };
  }, []);

  return (
    <section className="hero-wrap" id="hero" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero-frame">
        <div className="hero-intro-veil" aria-hidden="true" />
        <HeroScene />

        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-kicker mono">Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo · 2026</p>

            <h1 className="hero-title" id="hero-title" aria-label={TITLE}>
              {Array.from(TITLE).map((ch, idx) => (
                <span className="hero-char-wrap" key={`${ch}-${idx}`} aria-hidden="true">
                  <span className={ch === "." ? "hero-char hero-title-dot" : "hero-char"}>
                    {ch}
                  </span>
                </span>
              ))}
            </h1>

            <div className="hero-actions">
              <MagneticLink className="btn-pill btn-pill-white" href="#works">
                <span>Khám phá bài tập</span>
                <span className="pill-arrow pill-arrow-accent" aria-hidden="true">↗</span>
              </MagneticLink>
              <TransitionLink className="hero-text-link" href="#gioi-thieu">
                Đọc giới thiệu
              </TransitionLink>
            </div>
          </div>

          <div className="hero-portrait-center">
            <div className="hero-portrait-frame">
              <img
                src="/images/huong-hero.jpg"
                alt="Chân dung Lưu Bích Hương"
                className="hero-portrait-img"
              />
              <span className="hero-portrait-chip mono" aria-hidden="true">
                ✨ Lưu Bích Hương · SBD 75
              </span>
            </div>
          </div>

          <aside className="hero-panel" aria-label="Thông tin nhanh sinh viên">
            <p className="hero-panel-label mono">Hồ sơ sinh viên</p>

            <p className="hero-subtitle" aria-live="polite">
              <span ref={typedRef}>{PHRASES[0]}</span>
              <span className="typewriter-cursor" aria-hidden="true" />
            </p>

            <dl className="hero-specs">
              <div className="hero-spec-row">
                <dt className="mono">Họ tên</dt>
                <dd>Lưu Bích Hương</dd>
              </div>
              <div className="hero-spec-row">
                <dt className="mono">Số báo danh</dt>
                <dd>75</dd>
              </div>
              <div className="hero-spec-row">
                <dt className="mono">Ngành học</dt>
                <dd>Khoa học quản lý</dd>
              </div>
              <div className="hero-spec-row">
                <dt className="mono">Trường</dt>
                <dd>Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội</dd>
              </div>
            </dl>

            <div className="hero-note-card">
              <div className="status-line mono">
                <span className="status-dot" aria-hidden="true" />
                <span>Cập nhật học kỳ · 2026</span>
              </div>
              <p className="hero-note-text">
                Không gian lưu trữ bài tập, ý tưởng và hành trình thực hành môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
