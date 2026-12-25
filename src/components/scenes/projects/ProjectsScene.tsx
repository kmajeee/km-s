"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  X,
  Radio,
  MapPin,
  AudioWaveform,
  Layers,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { cinematicAudio } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

function ProjectLiveOverlay({ project }: { project: ProjectItem }) {
  if (project.id === "smart-shopping-trolley") {
    return (
      <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/75 border border-cyan-400/45 backdrop-blur-md">
        <Radio className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
        <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyan-200">
          NFC · AI LIVE
        </span>
      </div>
    );
  }
  if (project.id === "rydr") {
    return (
      <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/75 border border-sky-400/45 backdrop-blur-md">
        <MapPin className="w-3.5 h-3.5 text-sky-300 animate-bounce" />
        <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-sky-200">
          GPS GROUP SYNC
        </span>
      </div>
    );
  }
  return (
    <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/75 border border-violet-400/45 backdrop-blur-md">
      <AudioWaveform className="w-3.5 h-3.5 text-violet-300 animate-pulse" />
      <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-violet-200">
        VOICE ACTIVE
      </span>
    </div>
  );
}

function GrootWaveformOverlay() {
  const bars = [18, 34, 24, 48, 60, 42, 72, 54, 38, 64, 46, 28, 52, 30, 18];
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-4 left-4 right-4 flex items-end justify-center gap-1.5 h-14 pointer-events-none opacity-85"
    >
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-1.5 rounded-full bg-gradient-to-t from-cyan-400 via-sky-300 to-violet-400 animate-pulse"
          style={{
            height: `${h}%`,
            animationDelay: `${i * 0.11}s`,
            animationDuration: `${1.1 + (i % 4) * 0.25}s`,
            boxShadow: "0 0 10px rgba(34,211,238,0.65)",
          }}
        />
      ))}
    </div>
  );
}

export function ProjectsScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-world-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 70, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );

        const media = card.querySelector(".project-parallax-img");
        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.12, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
        void i;
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative pt-20 sm:pt-24 pb-12 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono-tech text-[11px] tracking-[0.28em] uppercase text-cyan-300">
              THE PROJECT UNIVERSE
            </span>
            <span className="h-px w-16 bg-gradient-to-r from-cyan-400/70 to-transparent" />
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-tight text-white">
            IDEAS TRANSFORMED{" "}
            <span className="text-gradient-electric">INTO REALITY.</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300">
            Three distinct worlds where hardware, intelligence, mobile engineering,
            and design collide.
          </p>
        </div>

        {/* Project World Showcases */}
        <div className="space-y-8 sm:space-y-12">
          {PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="project-world-card relative rounded-[1.75rem] holo-glass holo-card-glow overflow-hidden p-4 sm:p-5 lg:p-6"
              >
                {/* Transparent backdrop lets global DEVELOPER image shine through */}

                <div
                  className={`relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center ${
                    reverse ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Visual cinematic preview */}
                  <div
                    className={`lg:col-span-7 relative rounded-2xl overflow-hidden aspect-[16/10] bg-transparent border border-white/15 group cursor-pointer ${
                      reverse ? "lg:order-2" : ""
                    }`}
                    onClick={() => {
                      cinematicAudio.playPortal();
                      setSelected(project);
                    }}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} futuristic showcase visual`}
                      className="project-parallax-img w-full h-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(2,4,10,0.18) 0%, transparent 45%, rgba(2,4,10,0.72) 100%)",
                      }}
                    />

                    {/* Project number watermark */}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/75 border border-white/15 backdrop-blur-md">
                      <span
                        className="font-mono-tech text-[11px] font-bold tracking-[0.22em]"
                        style={{ color: project.accent }}
                      >
                        PROJECT {project.number}
                      </span>
                    </div>

                    <ProjectLiveOverlay project={project} />

                    {project.id === "groot-voice-assistant" && (
                      <GrootWaveformOverlay />
                    )}
                  </div>

                  {/* Narrative & Stack */}
                  <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
                    <span
                      className="font-mono-tech text-[10px] tracking-[0.24em] uppercase"
                      style={{ color: project.accent }}
                    >
                      {project.category}
                    </span>
                    <h3 className="mt-1.5 font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-300/80">
                      {project.tagline}
                    </p>

                    <p className="mt-3 text-sm text-slate-200/90 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Highlight chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] text-slate-200 bg-white/5 border border-white/10"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: project.accent }}
                          />
                          {h}
                        </span>
                      ))}
                    </div>

                    {/* Tech stack line */}
                    <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-slate-300">
                      <Layers className="w-3.5 h-3.5 text-cyan-300 mr-1" />
                      {project.stack.join(" · ")}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Cinematic Case-Study Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] bg-[#02040a]/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl holo-glass holo-card-glow p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-950/80 border border-white/20 flex items-center justify-center text-white hover:border-cyan-400 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#050a18] border border-white/10">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
              {selected.id === "groot-voice-assistant" && <GrootWaveformOverlay />}
            </div>

            <div className="mt-6">
              <span
                className="font-mono-tech text-xs tracking-[0.26em] uppercase"
                style={{ color: selected.accent }}
              >
                PROJECT {selected.number} · {selected.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-white"
              >
                {selected.title}
              </h3>
              <p className="mt-4 text-slate-200 leading-relaxed text-base">
                {selected.details}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium text-white bg-white/8 border border-white/15"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono-tech text-xs text-cyan-200 uppercase tracking-wider">
                  {selected.stack.join(" · ")}
                </div>
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-300 to-blue-400 hover:scale-[1.03] transition-transform"
                >
                  <Github className="w-4 h-4" />
                  <span>Explore Repository</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
