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

  // Khối điêu khắc wireframe kem ấm #fffaf5 nổi bật trên nền cam vermilion
  const sculpture = new THREE.Group();
  scene.add(sculpture);

  const outerIco = new THREE.IcosahedronGeometry(1.9, 1);
  const outerWire = new THREE.LineSegments(
    new THREE.WireframeGeometry(outerIco),
    new THREE.LineBasicMaterial({ color: 0xfffaf5, transparent: true, opacity: isMobile ? 0.28 : 0.34 })
  );
  const innerOct = new THREE.OctahedronGeometry(1.05, 0);
  const innerWire = new THREE.LineSegments(
    new THREE.WireframeGeometry(innerOct),
    new THREE.LineBasicMaterial({ color: 0xfffaf5, transparent: true, opacity: 0.2 })
  );
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.62, 0.013, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0xfffaf5, transparent: true, opacity: 0.24 })
  );
  ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.16, 0);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(3.12, 0.009, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0xfffaf5, transparent: true, opacity: 0.15 })
  );
  ring2.rotation.set(-Math.PI * 0.24, Math.PI * 0.3, 0);
  sculpture.add(outerWire, innerWire, ring1, ring2);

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
    sculpture.position.set(width < 1024 ? 0.15 : 0.0, width < 1024 ? 0.72 : 0.1, 0);
    sculpture.scale.setScalar(width < 1024 ? 1 : 1.48);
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
    const scrollAngle = sharedMotionState.heroScrollProgress * Math.PI * 1.4;

    sculpture.scale.setScalar(0.55 + 0.45 * expand);
    outerWire.rotation.y = elapsedSec * 0.13 + pointer.sx * 0.25 + scrollAngle;
    outerWire.rotation.x = elapsedSec * 0.08 + pointer.sy * 0.2 + scrollAngle * 0.5;
    innerWire.rotation.y = -elapsedSec * 0.18 - pointer.sx * 0.2;
    innerWire.rotation.x = -elapsedSec * 0.14 - scrollAngle * 0.65;
    ring1.rotation.z = elapsedSec * 0.07 + scrollAngle * 0.8;
    ring2.rotation.z = -elapsedSec * 0.05 - scrollAngle * 0.55;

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

    outerIco.dispose();
    outerWire.geometry.dispose();
    outerWire.material.dispose();
    innerOct.dispose();
    innerWire.geometry.dispose();
    innerWire.material.dispose();
    ring1.geometry.dispose();
    ring1.material.dispose();
    ring2.geometry.dispose();
    ring2.material.dispose();
    particleGeo.dispose();
    particleMat.dispose();

    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}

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
        // Fallback gradient cam ấm tĩnh đã có sẵn trên .hero-frame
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
        viewBox="0 0 800 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g transform="translate(400 295)" stroke="#fffaf5" strokeLinecap="round" strokeLinejoin="round">
          <circle r="235" strokeOpacity="0.22" strokeWidth="1.2" />
          <ellipse rx="235" ry="96" transform="rotate(-22)" strokeOpacity="0.26" strokeWidth="1.2" />
          <ellipse rx="235" ry="96" transform="rotate(34)" strokeOpacity="0.22" strokeWidth="1.2" />
          <ellipse rx="96" ry="235" transform="rotate(-12)" strokeOpacity="0.22" strokeWidth="1.2" />
          <polygon points="0,-235 204,-118 204,118 0,235 -204,118 -204,-118" strokeOpacity="0.28" strokeWidth="1.25" />
          <polygon points="0,-235 166,96 -166,96" strokeOpacity="0.24" strokeWidth="1.15" />
          <polygon points="0,235 166,-96 -166,-96" strokeOpacity="0.24" strokeWidth="1.15" />
          <line x1="-204" y1="-118" x2="204" y2="118" strokeOpacity="0.18" strokeWidth="1" />
          <line x1="204" y1="-118" x2="-204" y2="118" strokeOpacity="0.18" strokeWidth="1" />
          <line x1="0" y1="-235" x2="0" y2="235" strokeOpacity="0.18" strokeWidth="1" />
          <circle r="128" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="6 6" />
        </g>
      </svg>
    </div>
  );
}
