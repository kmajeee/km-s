"use client";

import React from "react";

interface TechIconProps {
  id: string;
  className?: string;
}

export function TechIcon({ id, className = "w-8 h-8" }: TechIconProps) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="32" r="5" fill="#61dafb" />
          <ellipse cx="32" cy="32" rx="25" ry="9.5" stroke="#61dafb" strokeWidth="2.8" />
          <ellipse
            cx="32"
            cy="32"
            rx="25"
            ry="9.5"
            stroke="#61dafb"
            strokeWidth="2.8"
            transform="rotate(60 32 32)"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="25"
            ry="9.5"
            stroke="#61dafb"
            strokeWidth="2.8"
            transform="rotate(120 32 32)"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#f7df1e" />
          <text
            x="41"
            y="49"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="28"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#3178c6" />
          <text
            x="40"
            y="49"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="26"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path d="M11 8h42l-4 40-17 8-17-8-4-40z" fill="#e34f26" />
          <path d="M32 13h16l-3 31-13 6V13z" fill="#f16529" />
          <path
            d="M21 20h22l-1 6H27l.5 6h14l-1.5 13-8 3-8-3-.5-6h5.5l.2 2.5L32 42l2.8-1 .5-4.5H22.5L21 20z"
            fill="#fff"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path d="M11 8h42l-4 40-17 8-17-8-4-40z" fill="#1572b6" />
          <path d="M32 13h16l-3 31-13 6V13z" fill="#33a9dc" />
          <path
            d="M20.5 20h23l-1 6H27l.5 6h14.5l-1.5 13-8.5 3-8.5-3-.6-6h5.5l.2 2.5L32 42l2.8-1 .5-4.5H22l-1.5-16.5z"
            fill="#fff"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M32 16c-7.5 0-12.2 3.8-14 11.4 2.8-3.8 6.1-5.2 9.8-4.2 2.1.5 3.6 2.1 5.3 3.8 2.7 2.7 5.8 5.9 12.7 5.9 7.5 0 12.2-3.8 14-11.4-2.8 3.8-6.1 5.2-9.8 4.2-2.1-.5-3.6-2.1-5.3-3.8-2.7-2.7-5.8-5.9-12.7-5.9zm-14 16.5c-7.5 0-12.2 3.8-14 11.4 2.8-3.8 6.1-5.2 9.8-4.2 2.1.5 3.6 2.1 5.3 3.8 2.7 2.7 5.8 5.9 12.7 5.9 7.5 0 12.2-3.8 14-11.4-2.8 3.8-6.1 5.2-9.8 4.2-2.1-.5-3.6-2.1-5.3-3.8-2.7-2.7-5.8-5.9-12.7-5.9z"
            fill="#38bdf8"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <polygon
            points="32,6 55,19 55,45 32,58 9,45 9,19"
            fill="rgba(104,160,99,0.16)"
            stroke="#68a063"
            strokeWidth="3.5"
          />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="#86efac"
            fontSize="16"
            fontWeight="800"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <rect
            x="8"
            y="16"
            width="48"
            height="32"
            rx="8"
            fill="rgba(226,232,240,0.08)"
            stroke="#cbd5e1"
            strokeWidth="2.5"
          />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize="17"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            ex
          </text>
        </svg>
      );
    case "flutter":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path d="M36 8L12 32l7.5 7.5L51 8H36z" fill="#42a5f5" />
          <path d="M36 30L23.5 42.5 31 50 51 30H36z" fill="#0d47a1" />
          <path d="M31 50l5.5 5.5H51L38.5 42.5 31 50z" fill="#42a5f5" />
          <path d="M23.5 42.5L31 35l7.5 7.5L31 50l-7.5-7.5z" fill="#29b6f6" />
        </svg>
      );
    case "dart":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path d="M16 18L36 8l18 18v20l-6 6-14-14L16 18z" fill="#0175c2" />
          <path d="M16 18l-6 18 16 16h22L16 18z" fill="#13b9fd" />
          <path d="M16 18l18 18 14 14H26L10 34l6-16z" fill="#00b4ab" opacity="0.65" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M31.5 10c-10 0-9.5 4.4-9.5 4.4v4.6h9.8v1.8H18.2S11 20 11 30s6.3 9.7 6.3 9.7h3.8v-4.7s-.2-6.3 6.2-6.3h10.5s5.9.1 5.9-5.7V15.5S44.6 10 31.5 10zm-5.6 3.5a2 2 0 110 4 2 2 0 010-4z"
            fill="#3776ab"
          />
          <path
            d="M32.5 54c10 0 9.5-4.4 9.5-4.4V45h-9.8v-1.8h13.6S53 44 53 34s-6.3-9.7-6.3-9.7h-3.8V29s.2 6.3-6.2 6.3H26.2s-5.9-.1-5.9 5.7v7.5S19.4 54 32.5 54zm5.6-3.5a2 2 0 110-4 2 2 0 010 4z"
            fill="#ffd43b"
          />
        </svg>
      );
    case "nlp":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect
            x="10"
            y="14"
            width="44"
            height="30"
            rx="8"
            stroke="#c084fc"
            strokeWidth="3"
          />
          <path d="M22 44l-4 10 12-10" fill="#c084fc" />
          <path d="M19 25h26M19 33h17" stroke="#e9d5ff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "cv":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M8 32s9-16 24-16 24 16 24 16-9 16-24 16S8 32 8 32z"
            stroke="#38bdf8"
            strokeWidth="3"
          />
          <circle cx="32" cy="32" r="7.5" stroke="#22d3ee" strokeWidth="3" />
          <circle cx="32" cy="32" r="2.8" fill="#e0f2fe" />
          <path
            d="M14 14h6M14 14v6M50 14h-6M50 14v6M14 50h6M14 50v-6M50 50h-6M50 50v-6"
            stroke="#818cf8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "llm":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="14" r="5" fill="#818cf8" />
          <circle cx="14" cy="32" r="5" fill="#38bdf8" />
          <circle cx="50" cy="32" r="5" fill="#c084fc" />
          <circle cx="32" cy="50" r="5" fill="#22d3ee" />
          <circle cx="32" cy="32" r="7" fill="#a855f7" />
          <path
            d="M32 19v6M19 32h6M39 32h6M32 39v6M18 28l10-10M46 28L36 18M18 36l10 10M46 36L36 46"
            stroke="#93c5fd"
            strokeWidth="2"
          />
        </svg>
      );
    case "ros2":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="20" cy="20" r="5.5" fill="#38bdf8" />
          <circle cx="32" cy="20" r="5.5" fill="#e0f2fe" />
          <circle cx="44" cy="20" r="5.5" fill="#38bdf8" />
          <circle cx="20" cy="32" r="5.5" fill="#e0f2fe" />
          <circle cx="32" cy="32" r="5.5" fill="#22d3ee" />
          <circle cx="44" cy="32" r="5.5" fill="#e0f2fe" />
          <circle cx="20" cy="44" r="5.5" fill="#38bdf8" />
          <circle cx="32" cy="44" r="5.5" fill="#e0f2fe" />
          <circle cx="44" cy="44" r="5.5" fill="#38bdf8" />
        </svg>
      );
    case "isaac":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <polygon
            points="32,8 54,21 54,43 32,56 10,43 10,21"
            stroke="#76b900"
            strokeWidth="3"
            fill="rgba(118,185,0,0.14)"
          />
          <path d="M32 8v24l22 11M32 32L10 43M32 32l22-11M32 32L10 21" stroke="#a3e635" strokeWidth="1.8" opacity="0.8" />
          <circle cx="32" cy="32" r="5" fill="#76b900" />
        </svg>
      );
    case "jetson":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            rx="5"
            stroke="#84cc16"
            strokeWidth="3"
            fill="rgba(132,204,22,0.12)"
          />
          <rect x="24" y="24" width="16" height="16" rx="2" fill="#84cc16" />
          <path
            d="M22 10v6M32 10v6M42 10v6M22 48v6M32 48v6M42 48v6M10 22h6M10 32h6M10 42h6M48 22h6M48 32h6M48 42h6"
            stroke="#bef264"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "rpi":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <ellipse cx="26" cy="17" rx="7" ry="4" transform="rotate(-25 26 17)" fill="#4ade80" />
          <ellipse cx="38" cy="17" rx="7" ry="4" transform="rotate(25 38 17)" fill="#22c55e" />
          <circle cx="32" cy="37" r="16" fill="#e11d48" />
          <circle cx="26" cy="33" r="3" fill="#fda4af" />
          <circle cx="38" cy="33" r="3" fill="#fda4af" />
          <circle cx="32" cy="43" r="3" fill="#fda4af" />
          <circle cx="32" cy="32" r="2.2" fill="#9f1239" />
        </svg>
      );
    case "esp32":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect
            x="14"
            y="18"
            width="36"
            height="34"
            rx="4"
            stroke="#22d3ee"
            strokeWidth="3"
            fill="rgba(34,211,238,0.1)"
          />
          <rect x="22" y="26" width="20" height="18" rx="2" stroke="#67e8f9" strokeWidth="2" />
          <path d="M23 12c4-4 14-4 18 0M26 16c2.5-2.5 9.5-2.5 12 0" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M32 8s15 14 15 28c0 9-6.5 15-15 20-8.5-5-15-11-15-20C17 22 32 8 32 8z"
            fill="#22c55e"
          />
          <path d="M32 8v48c8.5-5 15-11 15-20C47 22 32 8 32 8z" fill="#4ade80" />
          <rect x="31" y="46" width="2" height="10" fill="#14532d" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path d="M16 47L23 12l11 20-18 15z" fill="#ffa000" />
          <path d="M16 47l22-27 10 27-16 9-16-9z" fill="#ffca28" />
          <path d="M16 47l32-19-10-8-22 27z" fill="#f57c00" opacity="0.85" />
        </svg>
      );
    case "sqlite":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <ellipse cx="32" cy="18" rx="18" ry="7" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="2.6" />
          <path d="M14 18v28c0 3.9 8 7 18 7s18-3.1 18-7V18" stroke="#38bdf8" strokeWidth="2.6" />
          <path d="M14 32c0 3.9 8 7 18 7s18-3.1 18-7" stroke="#22d3ee" strokeWidth="2.2" />
        </svg>
      );
    case "powerbi":
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <rect x="14" y="34" width="9" height="20" rx="2" fill="#f59e0b" />
          <rect x="27.5" y="23" width="9" height="31" rx="2" fill="#fbbf24" />
          <rect x="41" y="12" width="9" height="42" rx="2" fill="#fde047" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="32" cy="32" r="8" fill="#22d3ee" />
        </svg>
      );
  }
}
