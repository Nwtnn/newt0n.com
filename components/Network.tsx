"use client";
import { useEffect, useRef } from "react";

export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let dots: number[][] = [], frame = 0, w = 0, h = 0;
    const resize = () => {
      w = innerWidth; h = innerHeight;
      const r = devicePixelRatio || 1;
      c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0);
      dots = Array.from({ length: Math.min(90, Math.floor((w * h) / 16000)) }, () =>
        [Math.random() * w, Math.random() * h, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3]);
      if (still) draw();
    };
    const line = (ax: number, ay: number, bx: number, by: number, max: number, strength: number) => {
      const d = Math.hypot(ax - bx, ay - by);
      if (d >= max) return;
      x.strokeStyle = `rgba(63,158,104,${(1 - d / max) * strength})`;
      x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke();
    };
    function draw() {
      x.clearRect(0, 0, w, h);
      dots.forEach((p, i) => {
        if (!still) {
          p[0] += p[2]; p[1] += p[3];
          if (p[0] < 0 || p[0] > w) p[2] *= -1;
          if (p[1] < 0 || p[1] > h) p[3] *= -1;
        }
        x.fillStyle = "rgba(63,158,104,.6)";
        x.beginPath(); x.arc(p[0], p[1], 1.5, 0, 7); x.fill();
        for (let j = i + 1; j < dots.length; j++) line(p[0], p[1], dots[j][0], dots[j][1], 120, 0.22);
        line(p[0], p[1], mouse.x, mouse.y, 170, 0.6);
      });
    }
    const loop = () => { draw(); frame = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const leave = () => { mouse.x = mouse.y = -999; };
    resize();
    addEventListener("resize", resize);
    if (!still) { addEventListener("pointermove", move); document.documentElement.addEventListener("pointerleave", leave); loop(); }
    return () => {
      cancelAnimationFrame(frame); removeEventListener("resize", resize);
      removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
