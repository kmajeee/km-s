"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, Smartphone, Brain, Bot, Database } from "lucide-react";
import { SKILL_WORLDS, type SkillWorld } from "@/data/portfolio";
import { TechIcon } from "@/components/cinematic/TechIcon";
import { cinematicAudio } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

const WORLD_ICONS = [Globe, Smartphone, Brain, Bot, Database];

function WorldBackdropArt({ world }: { world: SkillWorld }) {
  if (world.id === "world-ai") {
    return (
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        viewBox="0 0 600 380"
        fill="none"
      >
        <path
          d="M80 90L210 150L360 90L500 180M210 150L260 280L420 290L500 180M80 260L210 150M360 90L420 290"
          stroke={world.accent}
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        {[
          [80, 90],
          [210, 150],
          [360, 90],
          [500, 180],
          [260, 280],
          [420, 290],
          [80, 260],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="6"
            fill={i % 2 === 0 ? world.accent : world.accentSecondary}
          />
        ))}
      </svg>
    );
  }
  return (
    <div
      aria-hidden="true"
      className="absolute -right-20 -top-20 w-72 h-72 rounded-full pointer-events-none opacity-25 blur-2xl"
      style={{
        background: `radial-gradient(circle, ${world.accent} 0%, ${world.accentSecondary} 45%, transparent 72%)`,
      }}
    />
  );
}

function SkillHologramCard({
  id,
  name,
  tag,
  color,
}: {
  id: string;
  name: string;
  tag: string;
  color: string;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 12 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onMouseEnter={() => cinematicAudio.playHover()}
      className="group relative rounded-xl sm:rounded-2xl p-2.5 sm:p-4 flex flex-row sm:flex-col items-center sm:items-start gap-2.5 sm:gap-0 holo-glass border border-white/10 hover:border-cyan-300/60 transition-[border-color,box-shadow] duration-300 cursor-default will-change-transform"
      style={{
        transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        boxShadow:
          tilt.x !== 0 || tilt.y !== 0
            ? `0 18px 36px rgba(0,0,0,0.45), 0 0 28px ${color}33`
            : undefined,
      }}
    >
      <div
        className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center sm:mb-2.5 shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{
          background: `linear-gradient(145deg, ${color}26, rgba(5, 11, 28, 0.85))`,
          border: `1px solid ${color}50`,
        }}
      >
        <TechIcon id={id} className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
      <div className="min-w-0">
        <h4 className="font-display font-bold text-xs sm:text-[15px] text-white tracking-tight truncate">
          {name}
        </h4>
        <p
          className="mt-0.5 font-mono-tech text-[8px] sm:text-[9px] tracking-[0.16em] uppercase opacity-85 truncate"
          style={{ color }}
        >
          {tag}
        </p>
      </div>
    </div>
  );
}

export function SkillsScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const trackWrap = trackWrapRef.current;
    const track = trackRef.current;
    if (!section || !trackWrap || !track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Pinned horizontal cinematic scroll travel through skill categories on ALL screens
      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - trackWrap.clientWidth);

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: trackWrap,
          start: "top top",
          end: () => `+=${Math.max(1200, getScrollDistance() * 1.1)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative overflow-hidden">
      {/* Pinned cinematic horizontal chamber (desktop, tablet, and mobile) */}
      <div
        ref={trackWrapRef}
        className="flex flex-col justify-center h-[100dvh] w-full relative overflow-hidden"
      >
        {/* Ambient chamber header */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 pt-14 sm:pt-20 pb-2 sm:pb-4 flex items-end justify-between gap-6 z-20">
          <div>
            <div className="flex items-center gap-3 mb-0.5 sm:mb-1">
              <span className="font-mono-tech text-[9px] sm:text-[11px] tracking-[0.26em] uppercase text-cyan-300">
                THE TECHNOLOGY WORLD
              </span>
            </div>
            <h2 className="font-display font-extrabold text-xl sm:text-3xl xl:text-4xl text-white tracking-tight">
              MY DIGITAL{" "}
              <span className="text-gradient-electric">TOOLKIT.</span>
            </h2>
          </div>
        </div>

        {/* Horizontal world track */}
        <div className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex items-stretch gap-4 sm:gap-8 px-4 sm:px-8 xl:px-[6vw] pb-4 sm:pb-8 pt-1 sm:pt-2 w-max will-change-transform"
          >
            {SKILL_WORLDS.map((world, wIdx) => {
              const WorldIcon = WORLD_ICONS[wIdx % WORLD_ICONS.length];
              return (
                <article
                  key={world.id}
                  id={world.id}
                  className="relative w-[90vw] sm:w-[82vw] lg:w-[80vw] max-w-[960px] rounded-2xl sm:rounded-[1.75rem] holo-glass holo-card-glow p-4 sm:p-6 xl:p-8 overflow-hidden flex flex-col justify-between"
                >
                  <WorldBackdropArt world={world} />

                  <div className="relative z-10 flex items-start justify-between gap-4 sm:gap-6">
                    <div>
                      <span
                        className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.22em]"
                        style={{ color: world.accent }}
                      >
                        {world.subtitle}
                      </span>

                      <h3 className="mt-1.5 sm:mt-2 font-display font-extrabold text-xl sm:text-2xl xl:text-3xl text-white">
                        {world.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {world.description}
                      </p>
                    </div>

                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 animate-float-y"
                      style={{
                        background: `linear-gradient(135deg, ${world.accent}30, ${world.accentSecondary}25)`,
                        border: `1px solid ${world.accent}55`,
                        boxShadow: `0 0 28px ${world.accent}30`,
                      }}
                    >
                      <WorldIcon
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        style={{ color: world.accent }}
                      />
                    </div>
                  </div>

                  {/* Floating Holographic Tech Cards */}
                  <div className="relative z-10 mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
                    {world.skills.map((skill) => (
                      <SkillHologramCard key={skill.id} {...skill} />
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
