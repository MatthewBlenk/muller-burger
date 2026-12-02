"use client";

import { useEffect, useRef } from "react";

type Faisca = { x: number; y: number; r: number; vy: number; vx: number; vida: number; fase: number };

/**
 * Faíscas de brasa subindo, desenhadas num canvas leve.
 * Pausa fora da tela e some para quem pede menos movimento.
 */
export function Brasas({ quantidade = 46, className }: { quantidade?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nova = (inicio = false): Faisca => ({
      x: Math.random() * w,
      y: inicio ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.8,
      vy: 0.25 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 0.3,
      vida: 0.4 + Math.random() * 0.6,
      fase: Math.random() * Math.PI * 2,
    });

    const medir = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    medir();
    const faiscas = Array.from({ length: quantidade }, () => nova(true));

    let raf = 0;
    let visivel = true;
    const quadro = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const f of faiscas) {
        f.y -= f.vy;
        f.x += f.vx + Math.sin(t / 900 + f.fase) * 0.25;
        const alturaRel = f.y / h; // 1 embaixo, 0 em cima
        const brilho = Math.max(0, Math.min(1, alturaRel * 1.3)) * f.vida * (0.7 + 0.3 * Math.sin(t / 160 + f.fase));
        if (f.y < -10 || brilho <= 0.01) Object.assign(f, nova());
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 4);
        g.addColorStop(0, `rgba(255,190,110,${brilho})`);
        g.addColorStop(0.35, `rgba(255,107,44,${brilho * 0.6})`);
        g.addColorStop(1, "rgba(255,80,20,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visivel) raf = requestAnimationFrame(quadro);
    };

    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visivel) raf = requestAnimationFrame(quadro);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(medir);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [quantidade]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
