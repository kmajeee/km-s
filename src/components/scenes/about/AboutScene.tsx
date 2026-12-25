"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Github, Linkedin } from "lucide-react";
import { EDUCATION, SITE_META } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const INTRO_PARAGRAPHS = [
  "I'm Sheik Abdul Majeeth K M, a B.Tech Artificial Intelligence and Data Science student at Francis Xavier Engineering College.",
  "I'm passionate about building meaningful digital experiences through full-stack development, mobile applications, artificial intelligence and robotics.",
  "I enjoy transforming innovative ideas into practical products that solve real-world problems.",
];

const EXPERTISE_LABELS = [
  "Full Stack Development",
  "AI & Robotics",
  "Mobile Application Development",
];

function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

interface AboutSceneProps {
  portalManaged?: boolean;
}

export function AboutScene({ portalManaged = false }: AboutSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (!portalManaged) {
        gsap.fromTo(
          ".about-headline-word",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".about-fade-up",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.09,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 74%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [portalManaged]);

  const socialLinks = [
    {
      label: "GitHub",
      href: SITE_META.github,
      icon: <Github className="w-4 h-4" />,
    },
    {
      label: "LinkedIn",
      href: SITE_META.linkedin,
      icon: <Linkedin className="w-4 h-4" />,
    },
    {
      label: "X",
      href: "https://x.com/kmajeee",
      icon: <XIcon className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative h-full lg:min-h-[100svh] w-full flex items-center bg-transparent pt-14 sm:pt-20 lg:pt-24 pb-3 sm:pb-8 lg:pb-12 px-3.5 sm:px-8 lg:px-[4.5vw] overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-6 lg:gap-10 items-stretch">
        {/* LEFT COLUMN — HEADLINE, STORY, EXPERTISE & SOCIALS */}
        <div className="lg:col-span-7 holo-glass holo-card-glow rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            {/* Eyebrow */}
            <div className="about-fade-up flex items-center gap-2.5 mb-1 sm:mb-3">
              <span className="font-mono-tech text-[9px] sm:text-[11px] tracking-[0.26em] uppercase text-cyan-300">
                ABOUT ME
              </span>
              <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-cyan-400/70 to-transparent" />
            </div>

            {/* Word-by-word animated headline */}
            <h2 className="font-display font-extrabold text-[1.42rem] sm:text-4xl lg:text-[clamp(2.2rem,3.05vw,3.35rem)] leading-[1.06] tracking-[-0.025em] text-white">
              <span className="block lg:whitespace-nowrap">
                <span className="about-headline-word inline-block mr-[0.24em]">
                  The
                </span>
                <span className="about-headline-word inline-block">Person</span>
              </span>
              <span className="block lg:whitespace-nowrap">
                <span className="about-headline-word inline-block mr-[0.24em]">
                  Behind
                </span>
                <span className="about-headline-word inline-block mr-[0.24em]">
                  The
                </span>
                <span
                  className="about-headline-word inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(105deg, #22d3ee 0%, #3b82f6 52%, #a855f7 100%)",
                  }}
                >
                  Code.
                </span>
              </span>
            </h2>

            {/* Personal Introduction */}
            <div className="about-fade-up mt-2 sm:mt-5 space-y-1.5 sm:space-y-3 text-[11px] sm:text-[15px] leading-[1.42] sm:leading-[1.68] text-slate-200">
              {INTRO_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Expertise + Socials footer bar */}
          <div className="about-fade-up mt-2.5 sm:mt-7 pt-2.5 sm:pt-5 border-t border-white/10 flex flex-row items-center justify-between gap-2.5 sm:gap-5 flex-wrap">
            <div>
              <span className="hidden sm:block font-mono-tech text-[10px] tracking-[0.28em] uppercase text-cyan-300/90 mb-2.5">
                EXPERTISE
              </span>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {EXPERTISE_LABELS.map((label) => (
                  <span
                    key={label}
                    className="px-2 sm:px-3.5 py-0.5 sm:py-1.5 rounded-full text-[9.5px] sm:text-xs font-medium text-slate-100 border border-sky-300/25 bg-[#060e24]/85 hover:border-cyan-400/60 hover:text-white hover:bg-cyan-500/15 transition-all duration-300 cursor-default"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-7 h-7 sm:w-10 sm:h-10 rounded-full border border-sky-300/25 bg-[#060e24]/85 flex items-center justify-center text-slate-200 hover:text-white hover:border-cyan-400/60 hover:bg-cyan-400/15 hover:scale-110 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — EDUCATION TIMELINE CARD */}
        <div className="about-fade-up lg:col-span-5 holo-glass holo-card-glow rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-2 sm:pb-4 border-b border-white/10">
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center">
                <GraduationCap className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-cyan-300" />
              </div>
              <div>
                <span className="block font-mono-tech text-[8px] sm:text-[10px] tracking-[0.26em] uppercase text-cyan-300">
                  ACADEMIC JOURNEY
                </span>
                <h3 className="font-display font-bold text-sm sm:text-lg text-white leading-tight">
                  Education
                </h3>
              </div>
            </div>

            <div className="relative mt-2.5 sm:mt-7 pl-4 sm:pl-6 space-y-2.5 sm:space-y-8">
              <span
                aria-hidden="true"
                className="absolute left-[3px] sm:left-[5px] top-1.5 sm:top-2 bottom-1.5 sm:bottom-2 w-px bg-gradient-to-b from-cyan-400/80 via-blue-500/50 to-violet-500/70"
              />

              {EDUCATION.map((edu, idx) => (
                <div key={edu.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[16px] sm:-left-[24px] top-1.5 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#040a1a] border-2"
                    style={{
                      borderColor: idx === 0 ? "#22d3ee" : "#a855f7",
                      boxShadow:
                        idx === 0
                          ? "0 0 10px rgba(34,211,238,0.75)"
                          : "0 0 10px rgba(168,85,247,0.65)",
                    }}
                  />

                  <span
                    className="inline-flex w-fit px-2 py-0.5 rounded-full font-mono-tech text-[8.5px] sm:text-[10px] tracking-wider border text-slate-100 mb-0.5 sm:mb-2"
                    style={{
                      borderColor:
                        idx === 0
                          ? "rgba(34,211,238,0.4)"
                          : "rgba(168,85,247,0.4)",
                      backgroundColor:
                        idx === 0
                          ? "rgba(34,211,238,0.12)"
                          : "rgba(168,85,247,0.12)",
                    }}
                  >
                    {edu.period}
                  </span>

                  <h4 className="font-display font-bold text-xs sm:text-lg text-white leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="text-[11px] sm:text-sm text-slate-300 italic mt-0.5">
                    {edu.institution} <span className="lg:hidden mx-1 text-slate-500">|</span>{" "}
                    <span
                      className="lg:hidden not-italic font-mono-tech text-[10.5px]"
                      style={{ color: idx === 0 ? "#67e8f9" : "#d8b4fe" }}
                    >
                      {edu.score}
                    </span>
                  </p>
                  <p
                    className="hidden lg:block text-xs font-mono-tech font-medium mt-1.5"
                    style={{ color: idx === 0 ? "#67e8f9" : "#d8b4fe" }}
                  >
                    {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Compact identity footnote */}
          <div className="hidden sm:flex mt-8 pt-4 border-t border-white/10 items-center justify-between gap-3">
            <span className="font-display font-semibold text-sm text-white">
              {SITE_META.fullName}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyan-300">
              AI &amp; Data Science
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
