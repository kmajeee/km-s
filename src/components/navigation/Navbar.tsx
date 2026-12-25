"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_META } from "@/data/portfolio";

interface NavbarProps {
  activeSection: string;
  progress: number;
  onNavigate: (id: string) => void;
}

export function Navbar({ activeSection, progress, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const idleTimer = useRef<number | null>(null);

  useEffect(() => {
    const clearIdle = () => {
      if (idleTimer.current !== null) {
        window.clearTimeout(idleTimer.current);
        idleTimer.current = null;
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      clearIdle();

      if (mobileOpen || y < 60) {
        setHidden(false);
        lastScrollY.current = y;
        return;
      }

      // Hide while actively scrolling
      if (Math.abs(y - lastScrollY.current) > 2) {
        setHidden(true);
      }
      lastScrollY.current = y;

      // Show again smoothly once scrolling stops
      idleTimer.current = window.setTimeout(() => {
        setHidden(false);
      }, 380);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearIdle();
      window.removeEventListener("scroll", onScroll);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setHidden(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Ultra-sleek top scroll progress beam */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[80] bg-white/5 pointer-events-none">
        <div
          className="h-full origin-left transition-[width] duration-75"
          style={{
            width: `${Math.min(100, Math.max(0, progress * 100))}%`,
            background:
              "linear-gradient(90deg, #22d3ee 0%, #3b82f6 45%, #a855f7 82%, #fbbf24 100%)",
            boxShadow: "0 0 12px rgba(34,211,238,0.8)",
          }}
        />
      </div>

      {/* Floating glassmorphism navigation bar — hides on scroll down, returns on scroll up */}
      <header
        className={`fixed top-3 left-0 right-0 z-[70] px-4 sm:px-6 flex justify-center pointer-events-none transition-all duration-300 ease-out will-change-transform ${
          hidden ? "-translate-y-24 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`${hidden ? "pointer-events-none" : "pointer-events-auto"} holo-glass rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3 sm:gap-6 max-w-5xl w-full border border-sky-400/20`}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-cyan-400/50 shadow-[0_0_16px_rgba(34,211,238,0.4)] group-hover:scale-105 transition-transform shrink-0 bg-[#050a18]">
              <img
                src="/images/avatar-icon.png"
                alt={SITE_META.brand}
                className="w-full h-full object-cover"
              />
            </span>
            <span className="font-display font-bold tracking-[0.16em] text-sm sm:text-base text-white">
              {SITE_META.brand}
            </span>
          </button>

          {/* Desktop chapter links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs tracking-[0.08em] uppercase transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-slate-300/80 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute inset-0 rounded-full -z-10"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(168,85,247,0.24))",
                          border: "1px solid rgba(56,189,248,0.45)",
                          boxShadow: "0 0 18px rgba(34,211,238,0.25)",
                        }}
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white hover:border-cyan-400/40 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </nav>
      </header>

      {/* Mobile full-glass drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[65] lg:hidden bg-[#02040a]/90 backdrop-blur-xl flex flex-col items-center justify-center p-6">
          <ul className="flex flex-col items-center gap-5 w-full max-w-xs">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="w-full">
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full py-3.5 px-6 rounded-2xl border flex items-center justify-between transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border-cyan-400/50 text-white"
                        : "bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400/30"
                    }`}
                  >
                    <span className="font-display text-lg font-semibold">
                      {item.label}
                    </span>
                    <span className="font-mono-tech text-xs text-cyan-300">
                      {item.index}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
