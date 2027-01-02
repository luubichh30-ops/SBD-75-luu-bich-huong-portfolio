"use client";

import { useEffect, useRef } from "react";

function createSakuraSprites() {
  const palettes = [
    { petal: "rgba(255, 250, 252, 0.9)", center: "rgba(255, 195, 210, 0.95)", size: 16 },
    { petal: "rgba(255, 224, 234, 0.88)", center: "rgba(244, 104, 131, 0.85)", size: 14 },
    { petal: "rgba(255, 240, 245, 0.82)", center: "rgba(253, 186, 116, 0.9)", size: 12 }
  ];

  return palettes.map(({ petal, center, size }) => {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const sctx = c.getContext("2d");
    const cx = size * 0.5;
    const cy = size * 0.5;
    const r = size * 0.24;

    sctx.fillStyle = petal;
    for (let p = 0; p < 5; p += 1) {
      const a = (Math.PI * 2 * p) / 5 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * r * 1.1;
      const py = cy + Math.sin(a) * r * 1.1;
      sctx.beginPath();
      sctx.ellipse(px, py, r * 0.95, r * 0.62, a, 0, Math.PI * 2);
      sctx.fill();
    }

    sctx.fillStyle = center;
    sctx.beginPath();
    sctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
    sctx.fill();
    return c;
  });
}

export default function HeroScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const host = canvas.parentElement;
    if (!host) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let w = 0;
    let h = 0;
    let nodes = [];
    let edges = [];
    let flowers = [];
    let sprites = [];
    let isPastel = document.documentElement.dataset.theme === "pastel";

    const initScene = () => {
      const isMobile = w < 768;

      // 1) Mạng lưới 1.600 nơ-ron (700 trên mobile) cho chế độ Sáng / Tối
      const count = isMobile ? 700 : 1600;
      const span = Math.hypot(w, h) * 0.65;
      nodes = Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * span;
        return {
          orbitPhase: Math.random() * Math.PI * 2,
          orbitRadius: 3 + Math.random() * 6,
          r: i % 6 === 0 ? 2.0 : 1.25,
          isHub: i % 6 === 0,
          baseX: Math.cos(angle) * radius,
          baseY: Math.sin(angle) * radius,
          x: 0,
          y: 0
        };
      });

      const cellSize = isMobile ? 62 : 70;
      const maxDistSq = cellSize * cellSize;
      const grid = new Map();
      for (let i = 0; i < count; i += 1) {
        const gx = Math.floor(nodes[i].baseX / cellSize);
        const gy = Math.floor(nodes[i].baseY / cellSize);
        const key = `${gx},${gy}`;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(i);
      }

      edges = [];
      const seen = new Set();
      for (let i = 0; i < count; i += 1) {
        const a = nodes[i];
        const gx = Math.floor(a.baseX / cellSize);
        const gy = Math.floor(a.baseY / cellSize);
        let links = 0;

        for (let ox = -1; ox <= 1 && links < 3; ox += 1) {
          for (let oy = -1; oy <= 1 && links < 3; oy += 1) {
            const bucket = grid.get(`${gx + ox},${gy + oy}`);
            if (!bucket) continue;
            for (let k = 0; k < bucket.length && links < 3; k += 1) {
              const j = bucket[k];
              if (j <= i) continue;
              const b = nodes[j];
              const dx = a.baseX - b.baseX;
              const dy = a.baseY - b.baseY;
              if (dx * dx + dy * dy <= maxDistSq) {
                const edgeKey = i * count + j;
                if (!seen.has(edgeKey)) {
                  seen.add(edgeKey);
                  edges.push(i, j);
                  links += 1;
                }
              }
            }
          }
        }
      }

      // 2) 2.500 bông hoa li ti trong suốt rơi nhanh (900 trên mobile) cho chế độ Hồng Đào Pastel
      if (sprites.length === 0) {
        sprites = createSakuraSprites();
      }
      const flowerCount = isMobile ? 900 : 2500;
      flowers = Array.from({ length: flowerCount }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vy: 1.45 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.55,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.3 + Math.random() * 0.5,
        spriteIdx: Math.floor(Math.random() * sprites.length),
        scale: 0.36 + Math.random() * 0.38,
        layer: idx & 1
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = host.clientWidth || window.innerWidth;
      h = host.clientHeight || 580;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const themeObserver = new MutationObserver(() => {
      isPastel = document.documentElement.dataset.theme === "pastel";
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    let mx = -9999;
    let my = -9999;
    const onMove = (e) => {
      const rect = host.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    const onLeave = () => {
      mx = -9999;
      my = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    let heroVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    let rafId = 0;
    let globalAngle = 0;

    const tick = (nowMs = 0) => {
      if (!heroVisible || document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      const tSec = nowMs * 0.001;

      if (isPastel) {
        // Chế độ Hồng Đào Pastel: 2.500 hoa li ti chia 2 lớp alpha để vẽ nhanh & giữ chữ rõ nét
        for (let layer = 0; layer < 2; layer += 1) {
          ctx.globalAlpha = layer === 0 ? 0.22 : 0.38;
          for (let i = layer; i < flowers.length; i += 2) {
            const f = flowers[i];
            f.y += f.vy;
            f.x += f.vx + Math.sin(tSec * 1.45 + f.swayPhase) * f.swayAmp;

            if (f.y > h + 14) {
              f.y = -14;
              f.x = Math.random() * w;
            }
            if (f.x < -14) f.x = w + 12;
            else if (f.x > w + 14) f.x = -12;

            const sp = sprites[f.spriteIdx];
            const sz = sp.width * f.scale;
            ctx.drawImage(sp, f.x, f.y, sz, sz);
          }
        }
        ctx.globalAlpha = 1;
      } else {
        // Chế độ Sáng / Tối: 1.600 nơ-ron xoay tròn nhanh hơn một chút
        const cx = w * 0.5;
        const cy = h * 0.5;
        globalAngle += 0.0026;
        const cosG = Math.cos(globalAngle);
        const sinG = Math.sin(globalAngle);

        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          let px = cx + (n.baseX * cosG - n.baseY * sinG) + Math.cos(tSec * 0.8 + n.orbitPhase) * n.orbitRadius;
          let py = cy + (n.baseX * sinG + n.baseY * cosG) + Math.sin(tSec * 0.8 + n.orbitPhase) * n.orbitRadius;

          const dx = px - mx;
          const dy = py - my;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 19600) {
            const d = Math.sqrt(distSq);
            const push = (1 - d / 140) * 12;
            px += (dx / d) * push;
            py += (dy / d) * push;
          }

          n.x = px;
          n.y = py;
        }

        ctx.lineWidth = 0.78;
        ctx.strokeStyle = "rgba(255, 250, 245, 0.19)";
        ctx.beginPath();
        for (let e = 0; e < edges.length; e += 2) {
          const a = nodes[edges[e]];
          const b = nodes[edges[e + 1]];
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
        ctx.stroke();

        ctx.fillStyle = "rgba(255, 250, 245, 0.16)";
        ctx.beginPath();
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          if (!n.isHub) continue;
          ctx.moveTo(n.x + n.r * 2.1, n.y);
          ctx.arc(n.x, n.y, n.r * 2.1, 0, Math.PI * 2);
        }
        ctx.fill();

        ctx.fillStyle = "rgba(255, 250, 245, 0.74)";
        ctx.beginPath();
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          ctx.moveTo(n.x + n.r, n.y);
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="hero-scene" aria-hidden="true">
      <canvas ref={canvasRef} className="hero-neural-2d" />
    </div>
  );
}
