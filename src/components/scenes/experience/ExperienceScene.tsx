"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Cpu, Eye, Sparkles } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const EXP_ICONS = [Briefcase, Cpu, Eye];

export function ExperienceScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Illuminated timeline spine grows smoothly with scroll
      gsap.fromTo(
        spineFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".experience-timeline",
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.7,
          },
        }
      );

      // Experience cards emerge from depth along the timeline
      const items = gsap.utils.toArray<HTMLElement>(".exp-milestone");
      items.forEach((item, idx) => {
        const fromX = idx % 2 === 0 ? -42 : 42;
        gsap.fromTo(
          item,
          { x: fromX, opacity: 0, scale: 0.94 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative lg:min-h-[100svh] flex items-center bg-transparent pt-20 sm:pt-24 pb-10 sm:pb-12 px-5 sm:px-8 overflow-hidden"
    >

      <div className="relative z-10 max-w-5xl w-full mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="font-mono-tech text-[11px] tracking-[0.28em] uppercase text-cyan-300">
            MY JOURNEY
          </span>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-tight text-white">
            EVERY EXPERIENCE{" "}
            <span className="text-gradient-electric">BUILDS SOMETHING.</span>
          </h2>
        </div>

        {/* 3D Vertical Timeline */}
        <div className="experience-timeline relative">
          {/* Background track spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-6 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-white/10"
          />
          {/* Illuminated scrub-controlled energy spine */}
          <div
            ref={spineFillRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-6 md:left-1/2 md:-translate-x-1/2 w-[2px] origin-top will-change-transform"
            style={{
              background:
                "linear-gradient(180deg, #22d3ee 0%, #10b981 50%, #a855f7 100%)",
              boxShadow: "0 0 18px rgba(34,211,238,0.8)",
            }}
          />

          <div className="space-y-5 sm:space-y-6">
            {EXPERIENCES.map((exp, idx) => {
              const Icon = EXP_ICONS[idx % EXP_ICONS.length];
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className="exp-milestone relative grid grid-cols-1 md:grid-cols-2 items-center gap-4"
                >
                  {/* Glowing center node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full flex items-center justify-center z-20"
                    style={{
                      backgroundColor: "#02040a",
                      border: `2px solid ${exp.accent}`,
                      boxShadow: `0 0 18px ${exp.accent}`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: exp.accent }}
                    />
                  </div>

                  {/* Card wrapper positioned alternating on desktop */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-9"
                        : "md:col-start-2 md:pl-9"
                    }`}
                  >
                    <article className="relative rounded-2xl holo-glass holo-card-glow p-4 sm:p-5 hover:-translate-y-0.5 transition-transform duration-300">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[9px] tracking-[0.24em] uppercase"
                            style={{ color: exp.accent }}
                          >
                            <Sparkles className="w-3 h-3" />
                            {exp.tag}
                          </span>
                          <h3 className="mt-1 font-display font-bold text-lg sm:text-xl text-white leading-tight">
                            {exp.role}
                          </h3>
                          <p
                            className="mt-0.5 font-display font-semibold text-xs sm:text-sm"
                            style={{ color: exp.accent }}
                          >
                            {exp.company}
                          </p>
                        </div>

                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${exp.accent}1f`,
                            border: `1px solid ${exp.accent}50`,
                            boxShadow: `0 0 20px ${exp.accent}25`,
                          }}
                        >
                          <Icon className="w-4 h-4" style={{ color: exp.accent }} />
                        </div>
                      </div>

                      <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {exp.summary}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {exp.focus.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech uppercase tracking-wider text-slate-200 bg-white/5 border border-white/10"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
