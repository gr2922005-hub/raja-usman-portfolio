"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function glowTexture() {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.22, "rgba(200,228,255,0.9)");
  g.addColorStop(0.55, "rgba(47,143,255,0.3)");
  g.addColorStop(1, "rgba(47,143,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

type OrbitOpts = {
  count: number;
  radius: number;
  spread: number;
  size: number;
  opacity: number;
  color: number;
  yOffset?: number;
};

function orbitPoints(tex: THREE.Texture, o: OrbitOpts) {
  const positions = new Float32Array(o.count * 3);
  for (let i = 0; i < o.count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = o.radius + (Math.random() - 0.5) * o.spread;
    positions[i * 3] = Math.cos(a) * r;
    positions[i * 3 + 1] = (o.yOffset ?? 0) + (Math.random() - 0.5) * o.spread * 0.45;
    positions[i * 3 + 2] = Math.sin(a) * r * 0.55;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: o.color,
    size: o.size,
    map: tex,
    transparent: true,
    opacity: o.opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  return new THREE.Points(geo, mat);
}

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    const baseZ = 9.5;
    camera.position.set(0, 0, baseZ);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);

    const tex = glowTexture();
    const disposables: { dispose: () => void }[] = [tex];

    scene.add(new THREE.AmbientLight(0x9ec5ff, 0.9));
    const key = new THREE.DirectionalLight(0x2f8fff, 3.2);
    key.position.set(3, 4, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xcfe4ff, 1.4);
    rim.position.set(-5, 2, 3);
    scene.add(rim);

    type Spinner = { spinner: THREE.Group; speed: number; phase: number };
    const spinners: Spinner[] = [];

    function layer(tiltX: number, tiltZ: number, speed: number, phase = 0) {
      const tilt = new THREE.Group();
      tilt.rotation.set(tiltX, 0, tiltZ);
      const spinner = new THREE.Group();
      spinner.rotation.y = phase;
      tilt.add(spinner);
      root.add(tilt);
      spinners.push({ spinner, speed, phase });
      return spinner;
    }

    // far dust — slow, wide, deep
    const far = layer(-0.32, 0.1, 0.035);
    const farPts = orbitPoints(tex, { count: 230, radius: 6.4, spread: 2.6, size: 0.075, opacity: 0.6, color: 0x6fb2ff, yOffset: 0.2 });
    far.add(farPts);

    // mid orbit — glowing orbs + small 3D solids
    const mid = layer(-0.16, -0.14, 0.085, 0.6);
    const midPts = orbitPoints(tex, { count: 54, radius: 4.5, spread: 1.3, size: 0.15, opacity: 0.9, color: 0xbfe0ff, yOffset: 0.1 });
    mid.add(midPts);

    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x16335c,
      emissive: 0x2f8fff,
      emissiveIntensity: 1.15,
      metalness: 0.75,
      roughness: 0.22,
    });
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa, wireframe: true, transparent: true, opacity: 0.55 });
    disposables.push(solidMat, wireMat);

    const solids: THREE.Mesh[] = [];
    function addSolid(geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Group, radius: number, angle: number, y: number, depth = 0.55) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius * depth);
      parent.add(m);
      solids.push(m);
      disposables.push(geo);
      return m;
    }
    addSolid(new THREE.IcosahedronGeometry(0.13, 0), solidMat, mid, 4.5, 0.3, 0.25);
    addSolid(new THREE.TorusGeometry(0.13, 0.04, 12, 28), solidMat, mid, 4.7, 2.2, -0.35);
    addSolid(new THREE.OctahedronGeometry(0.12, 0), wireMat, mid, 4.2, 4.1, 0.5);

    // near bokeh — faster, counter-rotating, closer
    const near = layer(0.24, 0.28, -0.14, 1.8);
    const nearPts = orbitPoints(tex, { count: 22, radius: 3.7, spread: 1.0, size: 0.3, opacity: 0.42, color: 0x2f8fff, yOffset: -0.1 });
    near.add(nearPts);
    addSolid(new THREE.DodecahedronGeometry(0.1, 0), solidMat, near, 3.8, 1.1, 0.35);
    addSolid(new THREE.IcosahedronGeometry(0.1, 0), wireMat, near, 3.6, 4.6, -0.4);

    // tilted wire ring that frames the stage
    const ringGroup = new THREE.Group();
    ringGroup.rotation.set(1.18, 0.2, 0.35);
    const ringGeo = new THREE.TorusGeometry(4.3, 0.008, 8, 160);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x2f8fff, transparent: true, opacity: 0.38 });
    ringGroup.add(new THREE.Mesh(ringGeo, ringMat));
    root.add(ringGroup);
    disposables.push(ringGeo, ringMat);

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      const aspect = w / h;
      camera.aspect = aspect;
      const narrow = aspect < 0.95;
      camera.position.z = narrow ? 13.5 : baseZ;
      root.scale.setScalar(narrow ? 0.78 : 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let onScreen = true;
    const clock = new THREE.Clock();

    const render = (t: number) => {
      for (const s of spinners) s.spinner.rotation.y = s.phase + t * s.speed;
      for (let i = 0; i < solids.length; i++) {
        solids[i].rotation.x = t * (0.3 + i * 0.07);
        solids[i].rotation.y = t * (0.42 - i * 0.04);
      }
      ringGroup.rotation.z = 0.35 + Math.sin(t * 0.12) * 0.08;
      camera.position.x += (mx * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (-my * 0.32 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!onScreen || document.hidden) return;
      render(clock.getElapsedTime());
    };

    if (reduce) {
      render(0);
    } else {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => (onScreen = e.isIntersecting)),
        { threshold: 0.02 }
      );
      io.observe(el);
      tick();
      disposables.push({ dispose: () => io.disconnect() });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="hero-canvas" aria-hidden="true" />;
}
