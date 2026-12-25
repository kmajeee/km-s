"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroScene } from "@/components/scenes/hero/HeroScene";
import { AboutScene } from "@/components/scenes/about/AboutScene";

gsap.registerPlugin(ScrollTrigger);

interface HeroAboutPortalProps {
  onExplore: () => void;
  onActiveChange?: (section: "hero" | "about") => void;
  scrollTargetRef?: React.MutableRefObject<number>;
}

const STREAK_CONFIGS = [
  { top: "16%", left: "-20%", width: "42vw", color: "rgba(34,211,238,0.8)", rot: -12, delay: 0.14 },
  { top: "32%", left: "100%", width: "48vw", color: "rgba(168,85,247,0.8)", rot: -10, delay: 0.18 },
  { top: "54%", left: "-24%", width: "52vw", color: "rgba(56,189,248,0.75)", rot: -8, delay: 0.22 },
  { top: "71%", left: "104%", width: "40vw", color: "rgba(139,92,246,0.75)", rot: -11, delay: 0.26 },
  { top: "84%", left: "-18%", width: "36vw", color: "rgba(34,211,238,0.65)", rot: -7, delay: 0.30 },
];

export function HeroAboutPortal({
  onExplore,
  onActiveChange,
  scrollTargetRef,
}: HeroAboutPortalProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const aboutLayerRef = useRef<HTMLDivElement>(null);
  const energyWaveRef = useRef<HTMLDivElement>(null);
  const portalRingRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);
  const vignettePulseRef = useRef<HTMLDivElement>(null);
  const streaksRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const heroLayer = heroLayerRef.current;
    const aboutLayer = aboutLayerRef.current;
    if (!outer || !stage || !heroLayer || !aboutLayer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Unified pinned 3D cinematic transition timeline (Hero -> About) on ALL screens
      const heroMedia = heroLayer.querySelector<HTMLElement>(
        "[data-portal='hero-media']"
      );
      const heroCopy = heroLayer.querySelector<HTMLElement>(
        "[data-portal='hero-copy']"
      );
      const heroScrollCue = heroLayer.querySelector<HTMLElement>(
        "[data-portal='hero-scroll-cue']"
      );
      const aboutPortrait = aboutLayer.querySelector<HTMLElement>(
        "[data-portal='about-portrait']"
      );
      const aboutHeadlineWords = aboutLayer.querySelectorAll<HTMLElement>(
        ".about-headline-word"
      );
      const aboutFadeItems = aboutLayer.querySelectorAll<HTMLElement>(
        ".about-fade-up"
      );

        // Initial resting states for the pinned 3D stage
        gsap.set(heroLayer, {
          opacity: 1,
          pointerEvents: "auto",
          zIndex: 2,
          transformOrigin: "50% 48%",
        });
        gsap.set(aboutLayer, {
          opacity: 0,
          scale: 0.9,
          rotateX: 5,
          yPercent: 4,
          pointerEvents: "none",
          zIndex: 1,
          transformOrigin: "50% 50%",
        });

        if (aboutPortrait) {
          gsap.set(aboutPortrait, { x: -34, scale: 0.88, opacity: 0 });
        }
        if (aboutHeadlineWords.length) {
          gsap.set(aboutHeadlineWords, { y: 20, opacity: 0 });
        }
        if (aboutFadeItems.length) {
          gsap.set(aboutFadeItems, { y: 18, opacity: 0 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => (window.innerWidth < 1024 ? "+=105%" : "+=145%"),
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              if (scrollTargetRef) {
                scrollTargetRef.current = self.end;
              }
            },
            onUpdate: (self) => {
              if (scrollTargetRef) {
                scrollTargetRef.current = self.end;
              }
              const showAbout = self.progress >= 0.48;
              heroLayer.style.pointerEvents = showAbout ? "none" : "auto";
              aboutLayer.style.pointerEvents = showAbout ? "auto" : "none";
              heroLayer.style.zIndex = showAbout ? "1" : "2";
              aboutLayer.style.zIndex = showAbout ? "2" : "1";
              if (onActiveChange) {
                onActiveChange(self.progress >= 0.46 ? "about" : "hero");
              }
            },
          },
        });

        if (scrollTargetRef && tl.scrollTrigger) {
          scrollTargetRef.current = tl.scrollTrigger.end;
        }

        // 1) Camera push-in & Hero departure (0.00 -> 0.56)
        if (heroMedia) {
          tl.to(
            heroMedia,
            {
              scale: 1.34,
              rotateZ: -1.4,
              yPercent: -4,
              ease: "power2.inOut",
              duration: 0.58,
            },
            0
          );
        }

        if (heroCopy) {
          tl.to(
            heroCopy,
            {
              x: -76,
              y: -24,
              scale: 0.92,
              opacity: 0,
              ease: "power2.in",
              duration: 0.34,
            },
            0
          );
        }

        if (heroScrollCue) {
          tl.to(
            heroScrollCue,
            {
              y: 18,
              opacity: 0,
              ease: "power2.in",
              duration: 0.2,
            },
            0
          );
        }

        // Depth vignette gently intensifies at midpoint before releasing
        tl.to(
          vignettePulseRef.current,
          {
            opacity: 0.72,
            ease: "sine.inOut",
            duration: 0.36,
          },
          0.14
        ).to(
          vignettePulseRef.current,
          {
            opacity: 0,
            ease: "sine.out",
            duration: 0.36,
          },
          0.52
        );

        // Fade Hero layer cleanly into the portal depth
        tl.to(
          heroLayer,
          {
            opacity: 0,
            scale: 1.06,
            ease: "power2.inOut",
            duration: 0.34,
          },
          0.26
        );

        // 2) Blue & purple light trails gliding with 3D parallax (0.14 -> 0.72)
        streaksRef.current.forEach((streak, i) => {
          if (!streak) return;
          const cfg = STREAK_CONFIGS[i];
          const fromLeft = i % 2 === 0;
          tl.fromTo(
            streak,
            { xPercent: 0, opacity: 0 },
            {
              xPercent: fromLeft ? 320 : -320,
              opacity: 0.9,
              ease: "power1.inOut",
              duration: 0.42,
            },
            cfg.delay
          ).to(
            streak,
            { opacity: 0, duration: 0.14, ease: "power1.out" },
            cfg.delay + 0.28
          );
        });

        // 3) Sweeping glowing cyan-to-purple energy wave & aperture portal rings (0.24 -> 0.72)
        tl.fromTo(
          energyWaveRef.current,
          { xPercent: -120, opacity: 0 },
          {
            xPercent: 120,
            opacity: 0.92,
            ease: "power2.inOut",
            duration: 0.46,
          },
          0.24
        ).to(
          energyWaveRef.current,
          { opacity: 0, duration: 0.14, ease: "power1.out" },
          0.58
        );

        tl.fromTo(
          portalRingRef.current,
          { scale: 0.22, rotateZ: -28, opacity: 0 },
          {
            scale: 1.9,
            rotateZ: 22,
            opacity: 0.85,
            ease: "power2.out",
            duration: 0.5,
          },
          0.22
        ).to(
          portalRingRef.current,
          { opacity: 0, duration: 0.18, ease: "power1.out" },
          0.56
        );

        tl.fromTo(
          innerRingRef.current,
          { scale: 0.15, rotateZ: 30, opacity: 0 },
          {
            scale: 1.55,
            rotateZ: -25,
            opacity: 0.8,
            ease: "power2.out",
            duration: 0.48,
          },
          0.26
        ).to(
          innerRingRef.current,
          { opacity: 0, duration: 0.18, ease: "power1.out" },
          0.58
        );

        // 4) About scene materializes seamlessly from the same digital universe (0.40 -> 0.96)
        tl.to(
          aboutLayer,
          {
            opacity: 1,
            scale: 1,
            rotateX: 0,
            yPercent: 0,
            ease: "power3.out",
            duration: 0.44,
          },
          0.4
        );

        if (aboutPortrait) {
          tl.to(
            aboutPortrait,
            {
              x: 0,
              scale: 1,
              opacity: 1,
              ease: "power3.out",
              duration: 0.42,
            },
            0.44
          );
        }

        if (aboutHeadlineWords.length) {
          tl.to(
            aboutHeadlineWords,
            {
              y: 0,
              opacity: 1,
              stagger: 0.045,
              ease: "power3.out",
              duration: 0.28,
            },
            0.5
          );
        }

        if (aboutFadeItems.length) {
          tl.to(
            aboutFadeItems,
            {
              y: 0,
              opacity: 1,
              stagger: 0.055,
              ease: "power3.out",
              duration: 0.3,
            },
            0.56
          );
        }
    }, outer);

    return () => ctx.revert();
  }, [onActiveChange, scrollTargetRef]);

  return (
    <div ref={outerRef} className="relative w-full">
      {/* Unified pinned 3D stage on desktop, tablet, and mobile */}
      <div
        ref={stageRef}
        className="relative w-full h-[100dvh] overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        {/* Hero Layer */}
        <div
          ref={heroLayerRef}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <HeroScene onExplore={onExplore} portalManaged />
        </div>

        {/* About Layer */}
        <div
          ref={aboutLayerRef}
          className="absolute inset-0 w-full h-full flex items-center overflow-y-auto lg:overflow-hidden will-change-transform"
        >
          <AboutScene portalManaged />
        </div>

        {/* GPU-composited cinematic portal FX layers (all devices) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-20 overflow-hidden"
        >
          {/* Midpoint depth vignette pulse */}
          <div
            ref={vignettePulseRef}
            className="absolute inset-0 opacity-0 will-change-[opacity]"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(34,211,238,0.14) 0%, rgba(15,23,42,0.55) 55%, rgba(2,4,10,0.92) 100%)",
            }}
          />

          {/* Sweeping cyan-to-purple energy wave */}
          <div
            ref={energyWaveRef}
            className="absolute -inset-y-24 w-[55vw] opacity-0 -skew-x-12 will-change-transform"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.18) 38%, rgba(56,189,248,0.34) 50%, rgba(168,85,247,0.26) 64%, transparent 100%)",
            }}
          />

          {/* Expanding portal aperture rings (responsive sizing for phone & desktop) */}
          <div
            ref={portalRingRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72vw] max-w-[520px] aspect-square rounded-full opacity-0 border border-cyan-300/60 shadow-[0_0_55px_rgba(34,211,238,0.45),inset_0_0_45px_rgba(168,85,247,0.35)] will-change-transform"
          />
          <div
            ref={innerRingRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] max-w-[360px] aspect-square rounded-full opacity-0 border border-dashed border-violet-400/65 shadow-[0_0_40px_rgba(168,85,247,0.4)] will-change-transform"
          />

          {/* Thin glowing light trails */}
          {STREAK_CONFIGS.map((cfg, i) => (
            <div
              key={i}
              ref={(el) => {
                streaksRef.current[i] = el;
              }}
              className="absolute h-[2px] rounded-full opacity-0 will-change-transform"
              style={{
                top: cfg.top,
                left: cfg.left,
                width: cfg.width,
                transform: `rotate(${cfg.rot}deg)`,
                background: `linear-gradient(90deg, transparent 0%, ${cfg.color} 50%, transparent 100%)`,
                boxShadow: `0 0 18px ${cfg.color}`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
