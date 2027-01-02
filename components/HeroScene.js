"use client";

import { useEffect, useRef } from "react";
import { MOTION_CONFIG } from "@/lib/motionConfig";
import {
  isLowEndDevice,
  isReducedMotion,
  sharedMotionState,
  subscribeFrame
} from "@/lib/motionRuntime";

function hasWebGL() {
  try {
    const probe = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext && (probe.getContext("webgl2") || probe.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function startThreeHero(THREE, host) {
  const isMobile = window.innerWidth < MOTION_CONFIG.LOW_END.MOBILE_BREAKPOINT_PX;
  const canvas = document.createElement("canvas");
  canvas.className = "hero-canvas";
  host.appendChild(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance"
    });
  } catch {
    canvas.remove();
    return null;
  }

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, MOTION_CONFIG.PARTICLES.MAX_PIXEL_RATIO)
  );

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 45);
  camera.position.set(0, 0, 7.5);

  // Mạng lưới nơ-ron chằng chịt phủ kín toàn bộ khung cam
  const neuralGroup = new THREE.Group();
  scene.add(neuralGroup);

  const neuralCount = isMobile ? 40 : 78;
  const neuralBase = [];
  const neuralPos = new Float32Array(neuralCount * 3);
  for (let i = 0; i < neuralCount; i += 1) {
    const nx = (Math.random() - 0.5) * (isMobile ? 8.2 : 14.2);
    const ny = (Math.random() - 0.5) * (isMobile ? 7.6 : 8.0);
    const nz = (Math.random() - 0.5) * 2.2;
    neuralBase.push({
      x: nx,
      y: ny,
      z: nz,
      phase: Math.random() * Math.PI * 2,
      speed: 0.35 + Math.random() * 0.45
    });
    neuralPos[i * 3] = nx;
    neuralPos[i * 3 + 1] = ny;
    neuralPos[i * 3 + 2] = nz;
  }

  const linkPairs = [];
  const maxLinkDistSq = isMobile ? 2.6 * 2.6 : 2.35 * 2.35;
  for (let i = 0; i < neuralCount; i += 1) {
    for (let j = i + 1; j < neuralCount; j += 1) {
      const dx = neuralBase[i].x - neuralBase[j].x;
      const dy = neuralBase[i].y - neuralBase[j].y;
      const dz = neuralBase[i].z - neuralBase[j].z;
      if (dx * dx + dy * dy + dz * dz <= maxLinkDistSq) {
        linkPairs.push(i, j);
      }
    }
  }

  const neuralNodeGeo = new THREE.BufferGeometry();
  const neuralNodeAttr = new THREE.BufferAttribute(neuralPos, 3);
  neuralNodeGeo.setAttribute("position", neuralNodeAttr);
  const neuralNodeMat = new THREE.PointsMaterial({
    color: 0xfffaf5,
    size: isMobile ? 0.095 : 0.082,
    transparent: true,
    opacity: 0.65,
    sizeAttenuation: true
  });
  const neuralNodes = new THREE.Points(neuralNodeGeo, neuralNodeMat);

  const linePositions = new Float32Array(linkPairs.length * 3);
  const neuralLineGeo = new THREE.BufferGeometry();
  const neuralLineAttr = new THREE.BufferAttribute(linePositions, 3);
  neuralLineGeo.setAttribute("position", neuralLineAttr);
  const neuralLineMat = new THREE.LineBasicMaterial({
    color: 0xfffaf5,
    transparent: true,
    opacity: isMobile ? 0.24 : 0.22
  });
  const neuralLines = new THREE.LineSegments(neuralLineGeo, neuralLineMat);
  neuralGroup.add(neuralLines, neuralNodes);

  // Lưới hạt 1500 (desktop) / 500 (mobile) màu kem sáng phản ứng chuột bằng lerp giới hạn tốc độ
  const count = isMobile ? MOTION_CONFIG.PARTICLES.MOBILE : MOTION_CONFIG.PARTICLES.DESKTOP;
  const basePos = new Float32Array(count * 3);
  const livePos = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const idx = i * 3;
    const bx = (Math.random() - 0.5) * 14.5;
    const by = (Math.random() - 0.5) * 8.4;
    const bz = (Math.random() - 0.5) * 4.2;
    basePos[idx] = bx;
    basePos[idx + 1] = by;
    basePos[idx + 2] = bz;
    livePos[idx] = bx * sharedMotionState.heroIntroExpand;
    livePos[idx + 1] = by * sharedMotionState.heroIntroExpand;
    livePos[idx + 2] = bz * sharedMotionState.heroIntroExpand;
  }

  const particleGeo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(livePos, 3);
  particleGeo.setAttribute("position", posAttr);
  const particleMat = new THREE.PointsMaterial({
    color: 0xfffaf5,
    size: isMobile ? 0.044 : 0.034,
    transparent: true,
    opacity: 0.48,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  let worldHalfW = 6.5;
  let worldHalfH = 3.8;

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    worldHalfH = Math.tan(((camera.fov * Math.PI) / 180) * 0.5) * camera.position.z;
    worldHalfW = worldHalfH * camera.aspect;
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const pointer = { nx: 0, ny: 0, sx: 0, sy: 0, wx: 999, wy: 999, active: false };
  const onPointerMove = (event) => {
    const rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    pointer.nx = nx;
    pointer.ny = ny;
    pointer.wx = nx * worldHalfW;
    pointer.wy = ny * worldHalfH;
    pointer.active = true;
  };
  const onPointerLeave = () => {
    pointer.active = false;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", onPointerLeave);

  let heroVisible = true;
  let contextLost = false;
  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      heroVisible = entry.isIntersecting;
    },
    { threshold: 0.02 }
  );
  intersectionObserver.observe(host);

  const onContextLost = (event) => {
    event.preventDefault();
    contextLost = true;
    canvas.classList.remove("is-ready");
  };
  canvas.addEventListener("webglcontextlost", onContextLost);

  const reactRadius = MOTION_CONFIG.PARTICLES.REACT_RADIUS_WORLD;
  const reactRadiusSq = reactRadius * reactRadius;
  const maxSpeed = MOTION_CONFIG.PARTICLES.MAX_SPEED;
  const pushStrength = MOTION_CONFIG.PARTICLES.PUSH_STRENGTH;
  const lerpBase = MOTION_CONFIG.PARTICLES.LERP;

  let frameSkip = 0;
  let particlesSettled = false;

  const unsubscribe = subscribeFrame((_timeMs, dtRatio, elapsedSec) => {
    if (!heroVisible || contextLost) return;

    frameSkip = (frameSkip + 1) & 1;
    if (frameSkip === 1 && !pointer.active && sharedMotionState.heroIntroExpand >= 0.999) {
      return;
    }

    const ptrLerp = 1 - Math.pow(1 - 0.08, dtRatio);
    pointer.sx += ((pointer.active ? pointer.nx : 0) - pointer.sx) * ptrLerp;
    pointer.sy += ((pointer.active ? pointer.ny : 0) - pointer.sy) * ptrLerp;

    const expand = sharedMotionState.heroIntroExpand;
    const scrollShift = sharedMotionState.heroScrollProgress * 0.45;

    neuralGroup.scale.setScalar(0.86 + 0.14 * expand);
    neuralGroup.rotation.y = pointer.sx * 0.08 + scrollShift * 0.25;
    neuralGroup.rotation.x = -pointer.sy * 0.05;

    for (let i = 0; i < neuralCount; i += 1) {
      const b = neuralBase[i];
      const idx = i * 3;
      neuralPos[idx] = b.x + Math.sin(elapsedSec * b.speed + b.phase) * 0.14;
      neuralPos[idx + 1] = b.y + Math.cos(elapsedSec * b.speed * 0.85 + b.phase) * 0.14;
      neuralPos[idx + 2] = b.z + Math.sin(elapsedSec * 0.5 + b.phase) * 0.08;
    }
    neuralNodeAttr.needsUpdate = true;

    for (let p = 0; p < linkPairs.length; p += 2) {
      const a = linkPairs[p] * 3;
      const b = linkPairs[p + 1] * 3;
      const out = p * 3;
      linePositions[out] = neuralPos[a];
      linePositions[out + 1] = neuralPos[a + 1];
      linePositions[out + 2] = neuralPos[a + 2];
      linePositions[out + 3] = neuralPos[b];
      linePositions[out + 4] = neuralPos[b + 1];
      linePositions[out + 5] = neuralPos[b + 2];
    }
    neuralLineAttr.needsUpdate = true;

    if (pointer.active || expand < 0.999 || !particlesSettled) {
      const alpha = 1 - Math.pow(1 - lerpBase, dtRatio);
      const stepCap = maxSpeed * dtRatio;
      let maxMove = 0;

      for (let i = 0; i < count; i += 1) {
        const idx = i * 3;
        let tx = basePos[idx] * expand;
        let ty = basePos[idx + 1] * expand;
        let tz = basePos[idx + 2] * expand;

        const px = livePos[idx];
        const py = livePos[idx + 1];
        const pz = livePos[idx + 2];

        if (pointer.active) {
          const dx = px - pointer.wx;
          const dy = py - pointer.wy;
          const distSq = dx * dx + dy * dy;
          if (distSq < reactRadiusSq) {
            const dist = Math.sqrt(distSq) || 0.001;
            const force = (1 - dist / reactRadius) * pushStrength;
            tx += (dx / dist) * force;
            ty += (dy / dist) * force;
            tz += force * 0.3;
          }
        }

        const nx = px + Math.max(-stepCap, Math.min(stepCap, (tx - px) * alpha));
        const ny = py + Math.max(-stepCap, Math.min(stepCap, (ty - py) * alpha));
        const nz = pz + Math.max(-stepCap, Math.min(stepCap, (tz - pz) * alpha));
        maxMove = Math.max(maxMove, Math.abs(nx - px), Math.abs(ny - py));
        livePos[idx] = nx;
        livePos[idx + 1] = ny;
        livePos[idx + 2] = nz;
      }

      posAttr.needsUpdate = true;
      particlesSettled = !pointer.active && expand >= 0.999 && maxMove < 0.0008;
    }

    renderer.render(scene, camera);
  });

  renderer.render(scene, camera);
  canvas.classList.add("is-ready");

  return () => {
    unsubscribe();
    intersectionObserver.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("mouseleave", onPointerLeave);
    canvas.removeEventListener("webglcontextlost", onContextLost);

    neuralNodeGeo.dispose();
    neuralNodeMat.dispose();
    neuralLineGeo.dispose();
    neuralLineMat.dispose();
    particleGeo.dispose();
    particleMat.dispose();

    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}

const FALLBACK_NODES = [
  [70, 80, 4], [190, 50, 3], [320, 110, 5], [470, 65, 3.5], [620, 120, 4.5], [770, 55, 3], [920, 105, 5], [1080, 70, 3.5], [1230, 115, 4.5], [1370, 75, 4],
  [45, 220, 3.5], [155, 195, 5], [275, 250, 3], [415, 210, 4.5], [565, 260, 3.5], [710, 190, 5], [860, 245, 3], [1010, 200, 4.5], [1165, 255, 3.5], [1330, 215, 5],
  [95, 375, 4.5], [235, 340, 3.5], [375, 405, 5], [520, 355, 3], [670, 415, 4.5], [815, 350, 3.5], [965, 410, 5], [1120, 360, 3], [1275, 400, 4.5], [1400, 345, 3.5],
  [60, 535, 3.5], [195, 495, 5], [335, 555, 3.5], [485, 505, 4.5], [630, 565, 3], [780, 500, 5], [935, 555, 3.5], [1085, 510, 4.5], [1235, 560, 3], [1365, 505, 5],
  [120, 680, 4], [280, 700, 3.5], [440, 665, 5], [600, 710, 3.5], [750, 670, 4.5], [900, 705, 3], [1050, 665, 5], [1210, 700, 3.5], [1350, 670, 4]
];

const FALLBACK_EDGES = FALLBACK_NODES.flatMap((a, i) =>
  FALLBACK_NODES.slice(i + 1)
    .map((b, offset) => ({ b, j: i + 1 + offset, d: Math.hypot(a[0] - b[0], a[1] - b[1]) }))
    .filter((item) => item.d <= 220)
    .map((item) => [i, item.j, item.d])
);

export default function HeroScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    if (isReducedMotion() || !hasWebGL() || isLowEndDevice()) {
      return undefined;
    }

    let disposed = false;
    let teardown = null;

    import("three")
      .then((THREE) => {
        if (disposed) return;
        teardown = startThreeHero(THREE, host);
      })
      .catch(() => {
        // Fallback mạng lưới nơ-ron SVG tĩnh đã có sẵn bên dưới
      });

    return () => {
      disposed = true;
      if (teardown) teardown();
    };
  }, []);

  return (
    <div ref={hostRef} className="hero-scene" aria-hidden="true">
      <svg
        className="hero-wire-fallback"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#fffaf5" strokeLinecap="round">
          {FALLBACK_EDGES.map(([i, j, dist], idx) => (
            <line
              key={idx}
              x1={FALLBACK_NODES[i][0]}
              y1={FALLBACK_NODES[i][1]}
              x2={FALLBACK_NODES[j][0]}
              y2={FALLBACK_NODES[j][1]}
              strokeOpacity={(0.28 - (dist / 220) * 0.14).toFixed(2)}
              strokeWidth="1.15"
            />
          ))}
        </g>
        <g fill="#fffaf5">
          {FALLBACK_NODES.map(([cx, cy, r], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={r * 2.1} fillOpacity="0.1" />
              <circle cx={cx} cy={cy} r={r} fillOpacity="0.52" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
