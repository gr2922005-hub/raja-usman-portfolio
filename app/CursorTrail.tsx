"use client";

import { useEffect, useRef } from "react";

// Blue comet trail that follows the cursor (desktop only).
export default function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const N = 22;
    const pts = Array.from({ length: N }, () => ({ x: w / 2, y: h / 2 }));
    let mx = w / 2;
    let my = h / 2;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener("pointermove", onMove);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let px = mx;
      let py = my;
      for (let i = 0; i < N; i++) {
        const p = pts[i];
        p.x += (px - p.x) * 0.35;
        p.y += (py - p.y) * 0.35;
        const t = 1 - i / N;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(t * 7, 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${t * 0.35})`;
        ctx.fill();
        px = p.x;
        py = p.y;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="cursor-trail" aria-hidden />;
}
