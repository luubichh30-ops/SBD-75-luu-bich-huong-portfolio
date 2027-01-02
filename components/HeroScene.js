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
    let maxDist = 210;

    const initNodes = () => {
      const count = w < 768 ? 36 : 74;
      maxDist = w < 768 ? 155 : 215;
      const span = Math.hypot(w, h) * 0.62;
      nodes = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * span;
        return {
          angle,
          radius,
          orbitPhase: Math.random() * Math.PI * 2,
          orbitRadius: 5 + Math.random() * 9,
          r: 2.2 + Math.random() * 2.6,
          x: 0,
          y: 0
        };
      });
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
      globalAngle += 0.0016;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const a = n.angle + globalAngle;
        let px = cx + Math.cos(a) * n.radius + Math.cos(tSec * 0.55 + n.orbitPhase) * n.orbitRadius;
        let py = cy + Math.sin(a) * n.radius + Math.sin(tSec * 0.55 + n.orbitPhase) * n.orbitRadius;

        const dx = px - mx;
        const dy = py - my;
        const d = Math.hypot(dx, dy);
        if (d > 1 && d < 145) {
          const push = (1 - d / 145) * 14;
          px += (dx / d) * push;
          py += (dy / d) * push;
        }

        n.x = px;
        n.y = py;
      }

      ctx.lineWidth = 1.25;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.38;
            ctx.strokeStyle = `rgba(255, 250, 245, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        ctx.fillStyle = "rgba(255, 250, 245, 0.2)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 250, 245, 0.82)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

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
