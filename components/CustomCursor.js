"use client";

import { useEffect, useRef, useState } from "react";

const HOVER_SELECTOR = "a, button, [role='button'], summary, [data-tilt], .tilt-host";
const TEXT_INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";

const STYLES = [
  { id: "sparkle", label: "Blink ✨" },
  { id: "heart", label: "Tim 💖" },
  { id: "flower", label: "Hoa 🌸" },
  { id: "orbit", label: "Vòng ◎" }
];

const SIZES = [
  { id: "sm", label: "Nhỏ", scale: 0.8 },
  { id: "md", label: "Vừa", scale: 1 },
  { id: "lg", label: "Lớn", scale: 1.28 }
];

const COLORS = [
  { id: "orange", label: "Cam ấm", hex: "#f4730f", glow: "rgba(244, 115, 15, 0.48)" },
  { id: "pink", label: "Hồng đào", hex: "#fb7185", glow: "rgba(251, 113, 133, 0.48)" },
  { id: "gold", label: "Vàng nắng", hex: "#f59e0b", glow: "rgba(245, 158, 11, 0.5)" },
  { id: "pearl", label: "Ngọc trai", hex: "#ffffff", glow: "rgba(255, 250, 245, 0.65)" }
];

function CursorIcon({ styleId }) {
  if (styleId === "heart") {
    return (
      <svg className="cursor-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 27.2C16 27.2 5.2 20.1 5.2 11.9C5.2 8.4 7.9 5.8 11.1 5.8C13.2 5.8 15 6.9 16 8.6C17 6.9 18.8 5.8 20.9 5.8C24.1 5.8 26.8 8.4 26.8 11.9C26.8 20.1 16 27.2 16 27.2Z"
          fill="currentColor"
          stroke="#0e0e0e"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  if (styleId === "flower") {
    return (
      <svg className="cursor-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="8.5" r="4.3" fill="currentColor" />
        <circle cx="23.1" cy="13.7" r="4.3" fill="currentColor" />
        <circle cx="20.4" cy="22.1" r="4.3" fill="currentColor" />
        <circle cx="11.6" cy="22.1" r="4.3" fill="currentColor" />
        <circle cx="8.9" cy="13.7" r="4.3" fill="currentColor" />
        <circle cx="16" cy="16" r="3.6" fill="#fffaf5" stroke="#0e0e0e" strokeOpacity="0.28" strokeWidth="1" />
      </svg>
    );
  }
  if (styleId === "orbit") {
    return (
      <svg className="cursor-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="16" cy="16" r="4" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="cursor-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 2.5L18.9 13.1L29.5 16L18.9 18.9L16 29.5L13.1 18.9L2.5 16L13.1 13.1L16 2.5Z"
        fill="currentColor"
        stroke="#fffaf5"
        strokeOpacity="0.7"
        strokeWidth="1.1"
      />
      <circle cx="24.5" cy="7.5" r="1.7" fill="#fffaf5" />
    </svg>
  );
}

export default function CustomCursor() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);
  const [styleId, setStyleId] = useState("sparkle");
  const [sizeId, setSizeId] = useState("md");
  const [colorId, setColorId] = useState("orange");
  const [sparkleTrail, setSparkleTrail] = useState(true);

  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailLayerRef = useRef(null);
  const orbitLayerRef = useRef(null);
  const studioRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const activeSize = SIZES.find((s) => s.id === sizeId) || SIZES[1];
  const activeColor = COLORS.find((c) => c.id === colorId) || COLORS[0];

  useEffect(() => {
    if (!isDesktop || !enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return undefined;
    }

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const trailLayer = trailLayerRef.current;
    const orbitLayer = orbitLayerRef.current;
    if (!root || !dot || !ring || !trailLayer || !orbitLayer) return undefined;

    document.documentElement.classList.add("has-custom-cursor");

    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.5;
    let dx = tx;
    let dy = ty;
    let rx = tx;
    let ry = ty;
    let lastSparkleX = tx;
    let lastSparkleY = ty;
    let hasMoved = false;
    let rafId = 0;

    // Đàn đom đóm & bụi trắng lơ lửng quanh chuột và di chuyển theo chuột mượt mà
    const motes = sparkleTrail
      ? Array.from({ length: 14 }, (_, idx) => {
          const isFirefly = idx % 2 === 0;
          const el = document.createElement("span");
          el.className = isFirefly ? "cursor-mote is-firefly" : "cursor-mote is-dust";
          const sz = isFirefly ? 4.5 + (idx % 3) * 1.4 : 2.5 + (idx % 3) * 1.1;
          el.style.width = `${sz.toFixed(1)}px`;
          el.style.height = `${sz.toFixed(1)}px`;
          orbitLayer.appendChild(el);
          return {
            el,
            x: tx,
            y: ty,
            angle: (Math.PI * 2 * idx) / 14,
            speed: (idx % 2 === 0 ? 1 : -1) * (0.012 + (idx % 4) * 0.004),
            radius: 18 + (idx % 5) * 7,
            follow: 0.055 + (idx % 5) * 0.018,
            phase: idx * 0.85,
            pulseSpeed: 0.0028 + (idx % 4) * 0.0009
          };
        })
      : [];

    const spawnSparkle = (x, y, burst = false) => {
      if (!sparkleTrail && !burst) return;
      if (trailLayer.childElementCount > 55) return;
      const el = document.createElement("span");
      el.className = burst ? "cursor-sparkle is-burst" : "cursor-sparkle";
      el.style.left = `${x.toFixed(1)}px`;
      el.style.top = `${y.toFixed(1)}px`;
      const sz = burst ? 8 + Math.random() * 7 : 6 + Math.random() * 7;
      el.style.width = `${sz.toFixed(1)}px`;
      el.style.height = `${sz.toFixed(1)}px`;
      const angle = burst ? Math.random() * Math.PI * 2 : (Math.random() - 0.5) * Math.PI;
      const dist = burst ? 24 + Math.random() * 28 : 8 + Math.random() * 14;
      el.style.setProperty("--sx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
      el.style.setProperty("--sy", `${(Math.sin(angle) * dist + (burst ? 0 : 8)).toFixed(1)}px`);
      el.style.setProperty("--srot", `${Math.round(Math.random() * 180 - 90)}deg`);
      el.addEventListener("animationend", () => el.remove(), { once: true });
      trailLayer.appendChild(el);
    };

    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      tx = event.clientX;
      ty = event.clientY;
      if (!hasMoved) {
        dx = rx = tx;
        dy = ry = ty;
        lastSparkleX = tx;
        lastSparkleY = ty;
        hasMoved = true;
      }
      const now = performance.now();
      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        const bob = Math.sin(now * 0.002 + m.phase) * 5;
        m.x = tx + Math.cos(m.angle) * (m.radius + bob);
        m.y = ty + Math.sin(m.angle) * (m.radius + bob * 0.8);
        m.el.style.transform = `translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0)`;
      }
      root.classList.add("is-visible");

      if (sparkleTrail && Math.hypot(tx - lastSparkleX, ty - lastSparkleY) >= 26) {
        lastSparkleX = tx;
        lastSparkleY = ty;
        spawnSparkle(tx, ty, false);
      }
    };

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const isInput = Boolean(target && target.closest(TEXT_INPUT_SELECTOR));
      const hitInteractive = Boolean(target && target.closest(HOVER_SELECTOR));
      root.classList.toggle("is-input", isInput);
      root.classList.toggle("is-hover", !isInput && hitInteractive);
    };

    const onDown = (event) => {
      if (event.pointerType === "touch") return;
      root.classList.add("is-pressed");
      if (studioRef.current && event.target instanceof Node && studioRef.current.contains(event.target)) {
        return;
      }
      const count = sparkleTrail ? 7 : 4;
      for (let i = 0; i < count; i += 1) {
        spawnSparkle(event.clientX, event.clientY, true);
      }
    };

    const onUp = () => root.classList.remove("is-pressed");
    const onLeave = () => {
      root.classList.remove("is-visible", "is-hover", "is-pressed", "is-input");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    const loop = (now) => {
      if (!document.hidden && hasMoved) {
        dx += (tx - dx) * 0.45;
        dy += (ty - dy) * 0.45;
        rx += (tx - rx) * 0.16;
        ry += (ty - ry) * 0.16;
        dot.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;

        for (let i = 0; i < motes.length; i += 1) {
          const m = motes[i];
          m.angle += m.speed;
          const bob = Math.sin(now * 0.002 + m.phase) * 5;
          m.x = tx + Math.cos(m.angle) * (m.radius + bob);
          m.y = ty + Math.sin(m.angle) * (m.radius + bob * 0.8);
          const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(now * m.pulseSpeed + m.phase));
          const scale = 0.65 + pulse * 0.55;
          m.el.style.opacity = pulse.toFixed(2);
          m.el.style.transform = `translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
        }
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      trailLayer.innerHTML = "";
      orbitLayer.innerHTML = "";
    };
  }, [isDesktop, enabled, sparkleTrail]);

  if (!isDesktop) return null;

  return (
    <>
      {enabled ? (
        <div
          ref={rootRef}
          className={`custom-cursor cursor-style-${styleId}`}
          style={{
            "--cursor-scale": activeSize.scale,
            "--cursor-color": activeColor.hex,
            "--cursor-glow": activeColor.glow
          }}
          aria-hidden="true"
        >
          <div ref={trailLayerRef} className="cursor-sparkle-layer" />
          <div ref={orbitLayerRef} className="cursor-orbit-layer" />
          <div ref={ringRef} className="cursor-ring">
            <span className="cursor-ring-base" />
            <span className="cursor-ring-accent" />
          </div>
          <div ref={dotRef} className="cursor-dot">
            <span className="cursor-dot-core">
              <CursorIcon styleId={styleId} />
            </span>
          </div>
        </div>
      ) : null}

      {/* Bảng tùy chỉnh con trỏ chuột riêng trên máy tính */}
      <div
        ref={studioRef}
        className={`cursor-studio${panelOpen ? " is-open" : ""}`}
        aria-label="Tùy chỉnh con trỏ chuột"
      >
        {panelOpen ? (
          <div className="cursor-studio-panel">
            <div className="cursor-studio-head">
              <span className="mono cursor-studio-title">Chuột Blink ✨</span>
              <button
                type="button"
                className="cursor-studio-close"
                onClick={() => setPanelOpen(false)}
                aria-label="Đóng bảng tùy chỉnh chuột"
              >
                ✕
              </button>
            </div>

            <div className="cursor-studio-group">
              <span className="mono cursor-studio-label">Kiểu dáng</span>
              <div className="cursor-studio-chips">
                {STYLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cursor-chip${styleId === item.id ? " is-active" : ""}`}
                    onClick={() => {
                      setStyleId(item.id);
                      setEnabled(true);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="cursor-studio-group">
              <span className="mono cursor-studio-label">Kích cỡ</span>
              <div className="cursor-studio-chips">
                {SIZES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cursor-chip${sizeId === item.id ? " is-active" : ""}`}
                    onClick={() => {
                      setSizeId(item.id);
                      setEnabled(true);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="cursor-studio-group">
              <span className="mono cursor-studio-label">Màu lấp lánh</span>
              <div className="cursor-studio-swatches">
                {COLORS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cursor-swatch${colorId === item.id ? " is-active" : ""}`}
                    style={{ backgroundColor: item.hex }}
                    aria-label={item.label}
                    title={item.label}
                    onClick={() => {
                      setColorId(item.id);
                      setEnabled(true);
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="cursor-studio-toggles">
              <button
                type="button"
                className={`cursor-chip${sparkleTrail ? " is-active" : ""}`}
                onClick={() => setSparkleTrail((v) => !v)}
              >
                {sparkleTrail ? "Vệt sao: Bật ✨" : "Vệt sao: Tắt"}
              </button>
              <button
                type="button"
                className={`cursor-chip${enabled ? " is-active" : ""}`}
                onClick={() => setEnabled((v) => !v)}
              >
                {enabled ? "Đang bật" : "Đang tắt"}
              </button>
            </div>
          </div>
        ) : null}

        <button
          type="button"
          className="cursor-studio-trigger mono"
          onClick={() => setPanelOpen((v) => !v)}
          aria-expanded={panelOpen}
          title="Tùy chỉnh kiểu dáng & kích cỡ con trỏ chuột"
        >
          <span>✨</span>
          <span>{panelOpen ? "Thu gọn" : "Chuột Blink"}</span>
        </button>
      </div>
    </>
  );
}
