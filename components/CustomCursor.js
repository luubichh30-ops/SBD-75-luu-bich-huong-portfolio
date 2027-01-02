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
  const [isPastelTheme, setIsPastelTheme] = useState(false);

  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailLayerRef = useRef(null);
  const swarmCanvasRef = useRef(null);
  const studioRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const syncTheme = () => {
      setIsPastelTheme(document.documentElement.dataset.theme === "pastel");
    };
    syncTheme();
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });
    return () => obs.disconnect();
  }, []);

  const activeSize = SIZES.find((s) => s.id === sizeId) || SIZES[1];
  const activeColor = isPastelTheme
    ? { id: "pastel-pink", hex: "#fb7185", glow: "rgba(251, 113, 133, 0.55)" }
    : COLORS.find((c) => c.id === colorId) || COLORS[0];
  const effectiveStyleId = isPastelTheme ? "flower" : styleId;

  useEffect(() => {
    if (!isDesktop || !enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return undefined;
    }

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const trailLayer = trailLayerRef.current;
    const canvas = swarmCanvasRef.current;
    if (!root || !dot || !ring || !trailLayer || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    document.documentElement.classList.add("has-custom-cursor");

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;

    const resizeCanvas = () => {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = viewW;
      canvas.height = viewH;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };
    resizeCanvas();

    let tx = viewW * 0.5;
    let ty = viewH * 0.5;
    let dx = tx;
    let dy = ty;
    let rx = tx;
    let ry = ty;
    let prevCanvasX = tx;
    let prevCanvasY = ty;
    let hasCanvasContent = false;
    let lastSparkleX = tx;
    let lastSparkleY = ty;
    let isPointerInside = false;
    let hasMoved = false;
    let rafId = 0;

    // Khoảng 48 hạt bụi nhỏ cùng màu, lơ lửng dịu nhẹ quanh con chuột
    const SWARM_COUNT = 48;
    const swarm = sparkleTrail
      ? Array.from({ length: SWARM_COUNT }, (_, idx) => {
          const t = Math.pow(Math.random(), 1.35);
          return {
            angle: (Math.PI * 2 * idx) / SWARM_COUNT + Math.random() * 0.4,
            speed: (idx % 2 === 0 ? 1 : -1) * (0.006 + Math.random() * 0.016),
            baseDist: 10 + t * 44,
            size: 0.8 + (1 - t) * 1.1,
            phase: Math.random() * Math.PI * 2,
            pulseSpeed: 0.002 + Math.random() * 0.003,
            baseAlpha: 0.22 + (1 - t) * 0.48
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
      isPointerInside = true;
      if (!hasMoved) {
        dx = rx = tx;
        dy = ry = ty;
        lastSparkleX = tx;
        lastSparkleY = ty;
        hasMoved = true;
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
      isPointerInside = false;
      if (hasCanvasContent) {
        ctx.clearRect(prevCanvasX - 95, prevCanvasY - 95, 190, 190);
        hasCanvasContent = false;
      }
      root.classList.remove("is-visible", "is-hover", "is-pressed", "is-input");
    };

    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    const moteColor = activeColor.hex;
    const sizeMul = activeSize.scale;
    const clearHalf = Math.ceil(78 * sizeMul);

    const loop = (now) => {
      if (!document.hidden && hasMoved) {
        const ddx = tx - dx;
        const ddy = ty - dy;
        const drx = tx - rx;
        const dry = ty - ry;
        if (Math.abs(ddx) > 0.05 || Math.abs(ddy) > 0.05) {
          dx += ddx * 0.45;
          dy += ddy * 0.45;
          dot.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }
        if (Math.abs(drx) > 0.05 || Math.abs(dry) > 0.05) {
          rx += drx * 0.16;
          ry += dry * 0.16;
          ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        }

        if (hasCanvasContent) {
          ctx.clearRect(prevCanvasX - clearHalf, prevCanvasY - clearHalf, clearHalf * 2, clearHalf * 2);
          hasCanvasContent = false;
        }
        if (isPointerInside && swarm.length > 0) {
          const pastelPalette = ["#fde047", "#fda4af", "#86efac", "#fffaf5"];
          for (let i = 0; i < swarm.length; i += 1) {
            const p = swarm[i];
            p.angle += p.speed;
            const jitter = Math.sin(now * 0.003 + p.phase) * 3.5;
            const dist = (p.baseDist + jitter) * sizeMul;
            const px = tx + Math.cos(p.angle) * dist;
            const py = ty + Math.sin(p.angle) * dist;
            const twinkle = 0.55 + 0.45 * Math.sin(now * p.pulseSpeed + p.phase);
            ctx.globalAlpha = p.baseAlpha * twinkle;
            if (isPastelTheme) {
              ctx.fillStyle = pastelPalette[i % pastelPalette.length];
              if (i % 3 === 0) {
                // Hạt phấn hoa tròn nhỏ
                ctx.beginPath();
                ctx.arc(px, py, p.size * 0.95, 0, Math.PI * 2);
                ctx.fill();
              } else {
                // Cánh hoa / chiếc lá li ti xoay nhẹ
                ctx.beginPath();
                ctx.ellipse(px, py, p.size * 1.45, p.size * 0.72, p.angle + p.phase, 0, Math.PI * 2);
                ctx.fill();
              }
            } else {
              ctx.fillStyle = moteColor;
              const sz = p.size * 2;
              ctx.fillRect(px - p.size, py - p.size, sz, sz);
            }
          }
          ctx.globalAlpha = 1;
          prevCanvasX = tx;
          prevCanvasY = ty;
          hasCanvasContent = true;
        }
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      trailLayer.innerHTML = "";
      ctx.clearRect(0, 0, viewW, viewH);
    };
  }, [isDesktop, enabled, sparkleTrail, activeColor.hex, activeSize.scale, isPastelTheme]);

  if (!isDesktop) return null;

  return (
    <>
      {enabled ? (
        <div
          ref={rootRef}
          className={`custom-cursor cursor-style-${effectiveStyleId}`}
          style={{
            "--cursor-scale": activeSize.scale,
            "--cursor-color": activeColor.hex,
            "--cursor-glow": activeColor.glow
          }}
          aria-hidden="true"
        >
          <canvas ref={swarmCanvasRef} className="cursor-swarm-canvas" />
          <div ref={trailLayerRef} className="cursor-sparkle-layer" />
          <div ref={ringRef} className="cursor-ring">
            <span className="cursor-ring-base" />
            <span className="cursor-ring-accent" />
          </div>
          <div ref={dotRef} className="cursor-dot">
            <span className="cursor-dot-core">
              <CursorIcon styleId={effectiveStyleId} />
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
