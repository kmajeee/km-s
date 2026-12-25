"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy, Award, MapPin, Sparkles } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const AWARD_ICONS = [Trophy, Award];

export function AchievementsScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".award-pedestal",
        { y: 55, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.18,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative lg:min-h-[100svh] flex items-center bg-transparent pt-20 sm:pt-24 pb-12 px-5 sm:px-8 overflow-hidden"
    >

      <div className="relative z-10 max-w-5xl w-full mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.28em] uppercase text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            RECOGNITION
          </span>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.06] tracking-tight text-white">
            THE JOURNEY OF{" "}
            <span className="text-gradient-gold">INNOVATION.</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300">
            Milestones honored on international research and engineering stages.
          </p>
        </div>

        {/* Award Gallery Pedestals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((award, idx) => {
            const Icon = AWARD_ICONS[idx % AWARD_ICONS.length];
            return (
              <article
                key={award.id}
                className="award-pedestal group relative rounded-[1.75rem] p-6 sm:p-7 overflow-hidden transition-transform duration-500 hover:-translate-y-1.5"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(24, 20, 12, 0.88) 0%, rgba(7, 14, 34, 0.86) 100%)",
                  border: "1px solid rgba(251, 191, 36, 0.42)",
                  boxShadow:
                    "0 20px 50px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(254, 240, 138, 0.22)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                }}
              >
                {/* Top spotlight beam */}
                <div
                  aria-hidden="true"
                  className="absolute -top-20 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full opacity-30 group-hover:opacity-50 blur-3xl transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${award.accent} 0%, transparent 70%)`,
                  }}
                />

                <div className="relative z-10 flex flex-col items-start">
                  {/* Floating trophy emblem */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 animate-float-y"
                    style={{
                      animationDelay: `${idx * 0.8}s`,
                      background:
                        "linear-gradient(145deg, rgba(251,191,36,0.28), rgba(245,158,11,0.1))",
                      border: "1px solid rgba(251,191,36,0.55)",
                      boxShadow: "0 0 36px rgba(251,191,36,0.35)",
                    }}
                  >
                    <Icon className="w-8 h-8 text-amber-300" />
                  </div>

                  <span className="font-mono-tech text-[10px] tracking-[0.28em] uppercase text-amber-300/90">
                    {award.type}
                  </span>

                  <h3 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-white">
                    {award.title}
                  </h3>

                  <p className="mt-1.5 font-display font-semibold text-base sm:text-lg text-gradient-gold">
                    {award.event}
                  </p>

                  {award.location && (
                    <span className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-tech text-amber-200 bg-amber-400/10 border border-amber-400/30">
                      <MapPin className="w-3.5 h-3.5" />
                      {award.location}
                    </span>
                  )}

                  <p className="mt-5 text-sm sm:text-base text-slate-200/85 leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
