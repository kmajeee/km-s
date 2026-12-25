"use client";

import React from "react";

interface PortalTransitionProps {
  label?: string;
  accent?: string;
  secondary?: string;
}

export function PortalTransition({
  label = "PORTAL TRANSITION",
  accent = "#22d3ee",
  secondary = "#a855f7",
}: PortalTransitionProps) {
  return (
    <div
      className="relative w-full h-14 md:h-20 flex items-center justify-center overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Vertical energy beam linking scenes */}
      <div
        className="absolute inset-y-0 w-px opacity-50"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${accent} 45%, ${secondary} 65%, transparent 100%)`,
          boxShadow: `0 0 18px ${accent}`,
        }}
      />

      {/* Horizontal horizon energy pulse */}
      <div
        className="absolute w-[78%] max-w-5xl h-px opacity-35"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accent} 35%, ${secondary} 65%, transparent 100%)`,
        }}
      />

      {/* Concentric portal ring */}
      <div className="relative flex items-center justify-center">
        <div
          className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-dashed animate-orbit-slow opacity-55"
          style={{ borderColor: accent }}
        />
        <div
          className="absolute w-7 h-7 md:w-8 md:h-8 rounded-full border animate-orbit-reverse opacity-70"
          style={{
            borderColor: secondary,
            boxShadow: `0 0 20px ${accent}55, inset 0 0 14px ${secondary}40`,
          }}
        />
        <div
          className="absolute w-2 h-2 rounded-full animate-pulse-beacon"
          style={{
            backgroundColor: accent,
            boxShadow: `0 0 14px ${accent}, 0 0 26px ${secondary}`,
          }}
        />
      </div>

      {/* Subtle chapter tag hidden on small screens to keep spacing ultra-tight */}
      <span
        className="hidden md:inline-block absolute right-8 font-mono-tech text-[9px] tracking-[0.3em] uppercase opacity-40"
        style={{ color: accent }}
      >
        {label}
      </span>
    </div>
  );
}
