"use client";

import { useEffect, useRef } from "react";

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

    const initNodes = () => {
      const isMobile = w < 768;
      const count = isMobile ? 420 : 1000;
      const span = Math.hypot(w, h) * 0.64;

      nodes = Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * span;
        return {
          angle,
          radius,
          orbitPhase: Math.random() * Math.PI * 2,
          orbitRadius: 3 + Math.random() * 6,
          r: i % 5 === 0 ? 2.1 : 1.35,
          isHub: i % 5 === 0,
          baseX: Math.cos(angle) * radius,
          baseY: Math.sin(angle) * radius,
          x: 0,
          y: 0
        };
      });

      // Chia ô không gian (spatial hash) để nối mỗi nơ-ron với 2-3 nơ-ron gần nhất, chạy O(N) siêu mượt
      const cellSize = isMobile ? 75 : 85;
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
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth || window.innerWidth;
      h = host.clientHeight || 580;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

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

    let rafId = 0;
    let globalAngle = 0;

    const tick = (nowMs = 0) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const tSec = nowMs * 0.001;

      // Xoay tròn đều với tốc độ chậm, dịu mắt
      globalAngle += 0.0014;
      const cosG = Math.cos(globalAngle);
      const sinG = Math.sin(globalAngle);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        let px = cx + (n.baseX * cosG - n.baseY * sinG) + Math.cos(tSec * 0.55 + n.orbitPhase) * n.orbitRadius;
        let py = cy + (n.baseX * sinG + n.baseY * cosG) + Math.sin(tSec * 0.55 + n.orbitPhase) * n.orbitRadius;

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

      // Gộp tất cả dây liên kết nơ-ron vào 1 lệnh stroke duy nhất để giữ 60-120fps
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = "rgba(255, 250, 245, 0.2)";
      ctx.beginPath();
      for (let e = 0; e < edges.length; e += 2) {
        const a = nodes[edges[e]];
        const b = nodes[edges[e + 1]];
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();

      // Vầng sáng nhẹ cho các nút nơ-ron chính
      ctx.fillStyle = "rgba(255, 250, 245, 0.16)";
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!n.isHub) continue;
        ctx.moveTo(n.x + n.r * 2.1, n.y);
        ctx.arc(n.x, n.y, n.r * 2.1, 0, Math.PI * 2);
      }
      ctx.fill();

      // Vẽ toàn bộ 1000 nút nơ-ron trong 1 lệnh fill duy nhất
      ctx.fillStyle = "rgba(255, 250, 245, 0.72)";
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        ctx.moveTo(n.x + n.r, n.y);
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      }
      ctx.fill();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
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
