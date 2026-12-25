"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV_ITEMS } from "@/data/portfolio";
import { Navbar } from "@/components/navigation/Navbar";
import { PortalTransition } from "@/components/cinematic/PortalTransition";
import { HeroAboutPortal } from "@/components/cinematic/HeroAboutPortal";
import { SkillsScene } from "@/components/scenes/skills/SkillsScene";
import { ProjectsScene } from "@/components/scenes/projects/ProjectsScene";
import { ExperienceScene } from "@/components/scenes/experience/ExperienceScene";
import { AchievementsScene } from "@/components/scenes/achievements/AchievementsScene";
import { ContactScene } from "@/components/scenes/contact/ContactScene";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioUniverse() {
  const [activeSection, setActiveSection] = useState("hero");
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const aboutPortalEndRef = useRef(0);
  const portalActiveRef = useRef<"hero" | "about">("hero");

  // Detect reduced-motion preference
  useEffect(() => {
    const check = () => {
      setReducedMotion(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Smooth scrolling (Lenis) synced carefully with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Global scroll progress & active scene tracker
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(p);

      // Determine active section by viewport midpoint
      const midY = window.innerHeight * 0.42;
      let current: string = portalActiveRef.current;
      for (const item of NAV_ITEMS) {
        if (item.id === "hero" || item.id === "about") {
          continue;
        }
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY * 0.4) {
          current = item.id;
        }
      }
      if (window.scrollY <= aboutPortalEndRef.current + 120) {
        current = portalActiveRef.current;
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handlePortalActiveChange = useCallback((section: "hero" | "about") => {
    portalActiveRef.current = section;
    setActiveSection((prev) => {
      if (prev === "hero" || prev === "about") {
        return section;
      }
      return prev;
    });
  }, []);

  const handleNavigate = useCallback((id: string) => {
    if (!reducedMotion) {
      if (id === "hero") {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 1.25 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }
      if (id === "about" && aboutPortalEndRef.current > 0) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(aboutPortalEndRef.current, { duration: 1.35 });
        } else {
          window.scrollTo({ top: aboutPortalEndRef.current, behavior: "smooth" });
        }
        return;
      }
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [reducedMotion]);

  return (
    <main className="relative min-h-screen w-full text-[#f1f5ff] overflow-x-clip bg-transparent">
      {/* Persistent full-screen background image (z-0: impossible to be hidden behind html background!) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      >
        <picture className="block w-full h-full">
          <source
            media="(max-width: 767px)"
            srcSet="/images/universe-bg-mobile.jpg"
          />
          <img
            src="/images/universe-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-[#020612]/15" />
      </div>

      {/* Floating navigation + progress bar (outside z-10 wrapper so z-[70] stays on top) */}
      <Navbar
        activeSection={activeSection}
        progress={progress}
        onNavigate={handleNavigate}
      />

      {/* All scenes layered cleanly at z-10 over the fixed background */}
      <div className="relative z-10">
        {/* Unified Cinematic Scroll Transition: Hero -> About */}
        <HeroAboutPortal
          onExplore={() => handleNavigate("about")}
          onActiveChange={handlePortalActiveChange}
          scrollTargetRef={aboutPortalEndRef}
        />

        <PortalTransition
          label="OPENING TECHNOLOGY LAB"
          accent="#38bdf8"
          secondary="#a855f7"
        />

        <SkillsScene />

        <PortalTransition
          label="WARPING TO PROJECT UNIVERSE"
          accent="#22d3ee"
          secondary="#6366f1"
        />

        <ProjectsScene />

        <PortalTransition
          label="ENTERING EXPERIENCE TIMELINE"
          accent="#10b981"
          secondary="#38bdf8"
        />

        <ExperienceScene />

        <PortalTransition
          label="ILLUMINATING AWARD GALLERY"
          accent="#fbbf24"
          secondary="#a855f7"
        />

        <AchievementsScene />

        <PortalTransition
          label="CONVERGING UNIVERSE PORTAL"
          accent="#22d3ee"
          secondary="#a855f7"
        />

        <ContactScene />
      </div>
    </main>
  );
}
