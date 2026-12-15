"use client";

import type { Project } from "@/data/site";

/** Generative, animated cover art for a project — no screenshots required. */
export function ProjectArt({ project, variant, className }: { project: Project; variant: number; className?: string }) {
  const [a, b] = project.hue;
  const id = project.slug;
  const v = variant % 6;
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`} style={{ background: `radial-gradient(120% 90% at 0% 0%, ${a}33, transparent 55%), radial-gradient(100% 100% at 100% 100%, ${b}2e, transparent 50%), #080a12` }}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
          <pattern id={`d-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#ffffff14" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#d-${id})`} />

        {v === 0 && (
          <g fill="none" stroke={`url(#g-${id})`}>
            {[40, 70, 100, 130].map((r, i) => (
              <circle key={r} cx="290" cy="150" r={r} strokeWidth="1.2" strokeDasharray={`${4 + i * 3} ${8 + i * 2}`} opacity={0.9 - i * 0.18}>
                <animateTransform attributeName="transform" type="rotate" from={`${i % 2 ? 360 : 0} 290 150`} to={`${i % 2 ? 0 : 360} 290 150`} dur={`${14 + i * 6}s`} repeatCount="indefinite" />
              </circle>
            ))}
            <path d="M290 110 320 125v25c0 20-14 32-30 38-16-6-30-18-30-38v-25Z" fill={`${a}22`} strokeWidth="2" />
          </g>
        )}
        {v === 1 && (
          <g>
            {Array.from({ length: 14 }, (_, i) => (
              <rect key={i} x={40 + i * 24} y={60} width="12" height="180" rx="6" fill={`url(#g-${id})`} opacity={0.25 + (i % 4) * 0.15}>
                <animate attributeName="height" values={`${60 + (i * 37) % 120};${150 - (i * 23) % 90};${60 + (i * 37) % 120}`} dur={`${2.4 + (i % 5) * 0.4}s`} repeatCount="indefinite" />
                <animate attributeName="y" values={`${240 - 60 - (i * 37) % 120};${240 - 150 + (i * 23) % 90};${240 - 60 - (i * 37) % 120}`} dur={`${2.4 + (i % 5) * 0.4}s`} repeatCount="indefinite" />
              </rect>
            ))}
          </g>
        )}
        {v === 2 && (
          <g fill="none" stroke={`url(#g-${id})`} strokeWidth="1.5">
            {Array.from({ length: 7 }, (_, i) => (
              <path key={i} d={`M0 ${120 + i * 14} Q100 ${60 + i * 20} 200 ${130 + i * 10} T400 ${110 + i * 16}`} opacity={0.2 + i * 0.1}>
                <animate attributeName="d" dur={`${6 + i}s`} repeatCount="indefinite"
                  values={`M0 ${120 + i * 14} Q100 ${60 + i * 20} 200 ${130 + i * 10} T400 ${110 + i * 16};M0 ${130 + i * 12} Q100 ${150 - i * 8} 200 ${100 + i * 14} T400 ${140 + i * 8};M0 ${120 + i * 14} Q100 ${60 + i * 20} 200 ${130 + i * 10} T400 ${110 + i * 16}`} />
              </path>
            ))}
          </g>
        )}
        {v === 3 && (
          <g>
            {Array.from({ length: 6 }, (_, r) =>
              Array.from({ length: 9 }, (_, c) => (
                <rect key={`${r}-${c}`} x={60 + c * 32} y={50 + r * 34} width="24" height="24" rx="5" fill={`url(#g-${id})`} opacity="0.12">
                  <animate attributeName="opacity" values="0.08;0.85;0.08" dur="4s" begin={`${((r * 9 + c) * 0.37) % 4}s`} repeatCount="indefinite" />
                </rect>
              )),
            )}
          </g>
        )}
        {v === 4 && (
          <g fill="none">
            <ellipse cx="200" cy="150" rx="150" ry="46" stroke={a} strokeOpacity=".5" strokeDasharray="3 6" />
            <ellipse cx="200" cy="150" rx="120" ry="70" stroke={b} strokeOpacity=".45" strokeDasharray="3 6" transform="rotate(25 200 150)" />
            <circle cx="200" cy="150" r="38" fill={`url(#g-${id})`} opacity=".85" />
            <circle r="5" fill="#fff">
              <animateMotion dur="6s" repeatCount="indefinite" path="M50 150a150 46 0 1 0 300 0a150 46 0 1 0 -300 0" />
            </circle>
            <circle r="4" fill={b}>
              <animateMotion dur="8s" repeatCount="indefinite" path="M80 150a120 70 0 1 0 240 0a120 70 0 1 0 -240 0" />
            </circle>
          </g>
        )}
        {v === 5 && (
          <g fill="none" stroke={`url(#g-${id})`} strokeWidth="1.4">
            {Array.from({ length: 9 }, (_, i) => (
              <polygon key={i} points="200,40 300,100 300,200 200,260 100,200 100,100" transform={`translate(200 150) scale(${1 - i * 0.1}) translate(-200 -150)`} opacity={0.15 + i * 0.09}>
                <animateTransform attributeName="transform" type="rotate" additive="sum" values={`0 200 150;${i % 2 ? -60 : 60} 200 150;0 200 150`} dur={`${10 + i}s`} repeatCount="indefinite" />
              </polygon>
            ))}
          </g>
        )}
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,#05060a_0%,transparent_55%)]" />
    </div>
  );
}
