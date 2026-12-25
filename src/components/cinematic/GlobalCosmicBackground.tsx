"use client";

import React, { useEffect, useRef } from "react";

interface DriftParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
  depth: number;
}

interface LightTrail {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  color: string;
  life: number;
  maxLife: number;
}

const PARTICLE_COLORS = [
  "34, 211, 238", // cyan
  "56, 189, 248", // sky
  "99, 102, 241", // indigo
  "168, 85, 247", // violet
  "224, 242, 254", // soft white-blue
];

export function GlobalCosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let scrollY = window.scrollY;
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const particleCount = isMobile ? 38 : 78;

    const particles: DriftParticle[] = Array.from(
      { length: particleCount },
      (_, i) => {
        const depth = 0.35 + ((i * 37) % 100) / 140;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28 * depth,
          vy: (Math.random() - 0.5) * 0.24 * depth - 0.05,
          radius: 1.0 + Math.random() * 2.1,
          alpha: 0.28 + Math.random() * 0.52,
          twinkleSpeed: 0.008 + Math.random() * 0.018,
          twinklePhase: Math.random() * Math.PI * 2,
          color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
          depth,
        };
      }
    );

    const spawnTrail = (): LightTrail => {
      const fromLeft = Math.random() > 0.35;
      const color = Math.random() > 0.45 ? "34, 211, 238" : "168, 85, 247";
      const speed = 1.6 + Math.random() * 2.0;
      return {
        x: fromLeft ? -140 : width + 140,
        y: Math.random() * height * 0.85,
        vx: fromLeft ? speed : -speed,
        vy: 0.22 + Math.random() * 0.42,
        length: 110 + Math.random() * 140,
        alpha: 0.22 + Math.random() * 0.28,
        color,
        life: 0,
        maxLife: Math.floor(width / speed) + 180,
      };
    };

    const trails: LightTrail[] = isMobile
      ? [spawnTrail()]
      : [spawnTrail(), spawnTrail(), spawnTrail()];
    // Stagger initial positions so trails feel natural immediately
    trails.forEach((tr, idx) => {
      tr.x = (width / (trails.length + 1)) * (idx + 1);
      tr.life = Math.floor(tr.maxLife * 0.25 * idx);
    });

    const onScroll = () => {
      scrollY = window.scrollY;
      if (parallaxRef.current && !prefersReduced) {
        const offset = (scrollY * 0.06) % 240;
        parallaxRef.current.style.transform = `translate3d(0, ${-offset}px, 0)`;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    let time = 0;

    const renderFrame = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw gentle drifting particles with soft glow & subtle scroll parallax
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        const parallaxY = ((p.y - scrollY * 0.09 * p.depth) % height + height) % height;
        const twinkle = 0.65 + 0.35 * Math.sin(time * p.twinkleSpeed + p.twinklePhase);
        const alpha = p.alpha * twinkle;

        // Soft outer halo
        const grad = ctx.createRadialGradient(
          p.x,
          parallaxY,
          0,
          p.x,
          parallaxY,
          p.radius * 4.2
        );
        grad.addColorStop(0, `rgba(${p.color}, ${alpha})`);
        grad.addColorStop(0.4, `rgba(${p.color}, ${alpha * 0.35})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, parallaxY, p.radius * 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Crisp glowing core
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.1)})`;
        ctx.beginPath();
        ctx.arc(p.x, parallaxY, p.radius * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw ultra-subtle nearby particle constellation lines (desktop only)
      if (!isMobile) {
        ctx.lineWidth = 0.7;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          const ay = ((a.y - scrollY * 0.09 * a.depth) % height + height) % height;
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const by = ((b.y - scrollY * 0.09 * b.depth) % height + height) % height;
            const dx = a.x - b.x;
            const dy = ay - by;
            const distSq = dx * dx + dy * dy;
            if (distSq < 135 * 135) {
              const dist = Math.sqrt(distSq);
              const lineAlpha = (1 - dist / 135) * 0.11;
              ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, ay);
              ctx.lineTo(b.x, by);
              ctx.stroke();
            }
          }
        }
      }

      // Draw thin animated glowing light trails
      if (!prefersReduced) {
        for (let i = 0; i < trails.length; i++) {
          const tr = trails[i];
          tr.x += tr.vx;
          tr.y += tr.vy;
          tr.life += 1;

          const dir = tr.vx >= 0 ? -1 : 1;
          const tailX = tr.x + dir * tr.length;
          const tailY = tr.y - tr.vy * (tr.length / Math.max(0.5, Math.abs(tr.vx)));

          const fadeIn = Math.min(1, tr.life / 45);
          const fadeOut = Math.min(1, (tr.maxLife - tr.life) / 60);
          const alpha = tr.alpha * Math.max(0, Math.min(fadeIn, fadeOut));

          const grad = ctx.createLinearGradient(tr.x, tr.y, tailX, tailY);
          grad.addColorStop(0, `rgba(${tr.color}, ${alpha})`);
          grad.addColorStop(0.35, `rgba(${tr.color}, ${alpha * 0.45})`);
          grad.addColorStop(1, `rgba(${tr.color}, 0)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(tr.x, tr.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (tr.life >= tr.maxLife || tr.x > width + 220 || tr.x < -220) {
            trails[i] = spawnTrail();
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden select-none bg-transparent"
    >
      {/* Lightweight Canvas 2D floating particles, soft constellation & light trails */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-75" />
    </div>
  );
}
