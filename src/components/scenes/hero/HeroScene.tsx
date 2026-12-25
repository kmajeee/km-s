"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Mail, Linkedin, Github, ChevronDown } from "lucide-react";
import { SITE_META } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface HeroSceneProps {
  onExplore: () => void;
  portalManaged?: boolean;
}

export function HeroScene({ onExplore, portalManaged = false }: HeroSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const portalGlowRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoFailed, setVideoFailed] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 950);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop continuous scrub zoom & parallax (skipped when HeroAboutPortal runs the unified timeline)
      if (!portalManaged) {
        mm.add("(min-width: 1024px)", () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });

          tl.to(
            mediaWrapRef.current,
            {
              scale: 1.22,
              yPercent: 12,
              filter: "brightness(0.45) blur(3px)",
              ease: "none",
            },
            0
          )
            .to(
              copyRef.current,
              {
                y: -90,
                opacity: 0,
                scale: 0.96,
                ease: "none",
              },
              0
            )
            .to(
              portalGlowRef.current,
              {
                opacity: 0.95,
                scale: 1.35,
                ease: "none",
              },
              0
            );
        });
      }

      // Lighter mobile parallax
      mm.add("(max-width: 1023px)", () => {
        gsap.to(mediaWrapRef.current, {
          scale: 1.08,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      // Entrance reveal for hero typography
      gsap.fromTo(
        ".hero-stagger",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.25,
        }
      );
    }, section);

    return () => ctx.revert();
  }, [portalManaged]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[100dvh] min-h-[100dvh] w-full flex flex-col justify-end overflow-hidden bg-[#02040a]"
    >
      {/* Opening blue-light ignition pulse (fades out cleanly) */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[90] flex items-center justify-center bg-[#02040a] pointer-events-none transition-opacity duration-700 ${
          introDone ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="relative flex items-center justify-center">
          <span className="w-4 h-4 rounded-full bg-cyan-300 shadow-[0_0_50px_18px_rgba(34,211,238,0.85)] animate-ping" />
          <span className="absolute w-28 h-28 rounded-full border border-cyan-400/50 animate-orbit-slow" />
        </div>
      </div>

      {/* Primary Full-Screen Hero Video / Static Cartoon Fallback */}
      <div
        ref={mediaWrapRef}
        data-portal="hero-media"
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover object-[50%_40%]"
            src={SITE_META.heroVideoPath}
            poster={SITE_META.heroImagePath}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
            aria-label="Animated hero video featuring Sheik Abdul Majeeth K M"
          />
        ) : (
          <img
            src={SITE_META.heroImagePath}
            alt="Sheik Abdul Majeeth K M cartoon developer portrait"
            className="w-full h-full object-cover object-[50%_40%]"
          />
        )}

        {/* Minimal edge-softening scrim for left-text readability — video & character stay fully vibrant */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(2,4,10,0.42) 0%, rgba(2,4,10,0.16) 36%, rgba(2,4,10,0) 56%), linear-gradient(180deg, rgba(2,4,10,0) 0%, rgba(2,4,10,0) 82%, rgba(2,4,10,0.72) 100%)",
          }}
        />
      </div>

      {/* Portal flare overlay activated as user scrolls away */}
      <div
        ref={portalGlowRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-0 scale-90"
        style={{
          background:
            "radial-gradient(circle at 50% 55%, rgba(34,211,238,0.45) 0%, rgba(99,102,241,0.32) 32%, rgba(2,4,10,0.85) 75%)",
        }}
      />

      {/* Foreground cinematic hero identity — anchored lower-left, clear of character */}
      <div
        ref={copyRef}
        data-portal="hero-copy"
        className="relative z-20 w-full px-6 sm:px-[4.5vw] pt-24 pb-16 sm:pb-[4.5rem] will-change-transform"
      >
        <div className="w-full max-w-lg lg:max-w-[40vw] flex flex-col items-start text-left">
          {/* Cursive italic eyebrow */}
          <p
            className="hero-stagger italic text-2xl sm:text-3xl lg:text-[2.1rem] text-white/95 leading-none mb-1.5 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Hello, I&apos;m
          </p>

          {/* Giant bold condensed uppercase name */}
          <h1
            className="hero-stagger uppercase font-extrabold text-[2.55rem] sm:text-[4.2rem] lg:text-[clamp(3.1rem,5.2vw,5.4rem)] leading-[0.88] tracking-[-0.01em] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)]"
            style={{ fontFamily: '"Barlow Condensed", "Segoe UI", sans-serif' }}
          >
            <span className="block">SHEIK ABDUL</span>
            <span className="block text-gradient-electric">MAJEETH K M</span>
          </h1>

          {/* Role subtitle */}
          <p className="hero-stagger mt-2.5 text-sm sm:text-base lg:text-[1.15rem] font-bold uppercase tracking-[0.26em] text-cyan-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)]">
            FULL STACK DEVELOPER
          </p>

          {/* 2x2 clickable contact grid */}
          <div className="hero-stagger mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 w-full max-w-[470px]">
            <a
              href={`tel:${SITE_META.phone.replace(/\s+/g, "")}`}
              className="group flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-100/95 hover:text-cyan-200 transition-colors"
            >
              <span className="w-7 h-7 rounded-md bg-cyan-500/18 border border-cyan-400/45 flex items-center justify-center shrink-0 group-hover:bg-cyan-400/28 transition-colors">
                <Phone className="w-3.5 h-3.5 text-cyan-300" />
              </span>
              <span className="font-medium tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                {SITE_META.phone}
              </span>
            </a>

            <a
              href={`mailto:${SITE_META.email}`}
              className="group flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-100/95 hover:text-cyan-200 transition-colors min-w-0"
            >
              <span className="w-7 h-7 rounded-md bg-cyan-500/18 border border-cyan-400/45 flex items-center justify-center shrink-0 group-hover:bg-cyan-400/28 transition-colors">
                <Mail className="w-3.5 h-3.5 text-cyan-300" />
              </span>
              <span className="font-medium tracking-wide truncate drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                {SITE_META.email}
              </span>
            </a>

            <a
              href={SITE_META.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-100/95 hover:text-cyan-200 transition-colors min-w-0"
            >
              <span className="w-7 h-7 rounded-md bg-cyan-500/18 border border-cyan-400/45 flex items-center justify-center shrink-0 group-hover:bg-cyan-400/28 transition-colors">
                <Linkedin className="w-3.5 h-3.5 text-cyan-300" />
              </span>
              <span className="font-medium tracking-wide truncate drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                linkedin.com/in/majeethkm
              </span>
            </a>

            <a
              href={SITE_META.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-100/95 hover:text-cyan-200 transition-colors min-w-0"
            >
              <span className="w-7 h-7 rounded-md bg-cyan-500/18 border border-cyan-400/45 flex items-center justify-center shrink-0 group-hover:bg-cyan-400/28 transition-colors">
                <Github className="w-3.5 h-3.5 text-cyan-300" />
              </span>
              <span className="font-medium tracking-wide truncate drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                github.com/kmajeee
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator — bottom-left corner */}
      <button
        type="button"
        onClick={onExplore}
        data-portal="hero-scroll-cue"
        className="hero-stagger absolute bottom-4 sm:bottom-5 left-6 sm:left-[4.5vw] z-20 inline-flex items-center gap-2 text-slate-200/85 hover:text-cyan-300 transition-colors cursor-pointer"
        aria-label="Scroll to begin the cinematic journey"
      >
        <ChevronDown className="w-4 h-4 animate-bounce text-cyan-300" />
        <span className="font-mono-tech text-[10px] tracking-[0.28em] uppercase">
          Scroll To Travel
        </span>
      </button>
    </section>
  );
}
