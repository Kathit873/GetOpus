"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
  Pause,
  Play,
  UserCheck,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/MotionPrimitives";

const STEP_VISUALS = [
  {
    icon: FileText,
    tag: "Brief",
    offsetClass: "lg:mt-10 lg:-rotate-1",
    coords: { x: 120, y: 122 },
  },
  {
    icon: UserCheck,
    tag: "Match",
    offsetClass: "lg:mt-0 lg:rotate-1",
    coords: { x: 360, y: 48 },
  },
  {
    icon: Layers,
    tag: "Manage",
    offsetClass: "lg:mt-14 lg:-rotate-1",
    coords: { x: 600, y: 146 },
  },
  {
    icon: CheckCircle2,
    tag: "Verify",
    offsetClass: "lg:mt-3 lg:rotate-1",
    coords: { x: 840, y: 66 },
  },
  {
    icon: ArrowUpRight,
    tag: "Deliver",
    offsetClass: "lg:mt-8 lg:rotate-0",
    coords: { x: 1080, y: 104 },
  },
] as const;

const CURVE_PATH =
  "M 120 122 C 230 122, 250 48, 360 48 C 470 48, 490 146, 600 146 C 710 146, 730 66, 840 66 C 950 66, 970 104, 1080 104";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || isPausedByHover || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length);
    }, 2600);

    return () => window.clearInterval(id);
  }, [isAutoPlaying, isPausedByHover, inView]);

  const progressFraction = (activeIndex + 1) / HOW_IT_WORKS_STEPS.length;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="on-light relative z-10 overflow-hidden border-t border-[var(--rule-light)] bg-[var(--bg-cream)] py-24 text-[var(--ink-dark)] transition-colors duration-300 lg:py-32"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(15,10,58,0.16)_1px,transparent_1px)] [background-size:26px_26px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                How It Works
              </p>
              <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl lg:text-5xl">
                <WordReveal
                  text="Five clear steps from brief to delivery."
                  highlightWords={["brief", "to", "delivery."]}
                  highlightClassName="font-semibold italic text-[var(--accent-terracotta)]"
                />
              </h2>
            </div>

            {/* Interactive Step Pips & Auto-Sequence Control */}
            <div className="flex items-center gap-3 self-start lg:self-auto">
              <div
                aria-label="Step progress indicator"
                className="flex items-center gap-1.5 border border-[var(--ink-dark)]/20 bg-[var(--bg-cream-deep)]/75 px-3 py-2"
              >
                <span className="mr-1 text-[10px] font-bold tabular-nums tracking-[0.18em] text-[var(--accent-terracotta)]">
                  0{activeIndex + 1} / 0{HOW_IT_WORKS_STEPS.length}
                </span>
                {HOW_IT_WORKS_STEPS.map((step, i) => (
                  <button
                    key={step.number}
                    type="button"
                    aria-label={`Select step ${step.number}`}
                    onClick={() => setActiveIndex(i)}
                    className={`h-1.5 transition-all duration-300 ${
                      activeIndex === i
                        ? "w-6 bg-[var(--accent-terracotta)]"
                        : "w-2 bg-[var(--ink-dark)]/25 hover:bg-[var(--ink-dark)]/55"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsAutoPlaying((p) => !p)}
                aria-label={isAutoPlaying ? "Pause step sequence" : "Play step sequence"}
                className="inline-flex items-center gap-1.5 border border-[var(--ink-dark)]/20 bg-[var(--bg-cream-deep)]/75 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)]"
              >
                {isAutoPlaying ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
                <span>{isAutoPlaying ? "Pause" : "Play"}</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Staggered Kinetic Ribbon Stage (Zero Table Layout) */}
        <div
          className="relative mt-14 lg:mt-16"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
        >
          {/* Desktop Flowing SVG Spline Connecting the 5 Steps */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-10 hidden h-56 w-full lg:block"
          >
            {/* Base Dashed Indigo Track */}
            <path
              d={CURVE_PATH}
              fill="none"
              stroke="rgba(15, 10, 58, 0.18)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            {/* Animated Highlighted Progress Curve */}
            <path
              d={CURVE_PATH}
              fill="none"
              stroke="#FF6240"
              strokeWidth="2.5"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={100 - progressFraction * 100}
              style={{
                transition: "stroke-dashoffset 650ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />

            {/* Orbit Nodes Along the Curve */}
            {STEP_VISUALS.map((node, i) => {
              const reached = i <= activeIndex;
              const current = i === activeIndex;
              return (
                <g key={node.tag}>
                  {current && (
                    <circle
                      cx={node.coords.x}
                      cy={node.coords.y}
                      r="14"
                      fill="rgba(255, 98, 64, 0.2)"
                    />
                  )}
                  <circle
                    cx={node.coords.x}
                    cy={node.coords.y}
                    r={current ? 6 : 4}
                    fill={reached ? "#FF6240" : "#D8D2C7"}
                    stroke={reached ? "#FF6240" : "rgba(15, 10, 58, 0.35)"}
                    strokeWidth="2"
                    style={{ transition: "all 350ms ease" }}
                  />
                </g>
              );
            })}
          </svg>

          {/* 5 Elevated Staggered Step Cards (Titles Only) */}
          <div className="relative z-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const isActive = activeIndex === index;
              const visual = STEP_VISUALS[index];
              const Icon = visual.icon;

              return (
                <Reveal key={step.number} delay={index * 65}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={`group relative flex min-h-[220px] w-full flex-col justify-between overflow-hidden border p-6 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      visual.offsetClass
                    } ${
                      isActive
                        ? "on-dark -translate-y-3 !rotate-0 border-[var(--ink-dark)] bg-[var(--bg-obsidian)] text-[var(--text-light)] shadow-[8px_8px_0px_var(--accent-terracotta)]"
                        : "border-[var(--ink-dark)]/18 bg-[var(--bg-cream-deep)]/65 text-[var(--ink-dark)] hover:-translate-y-1.5 hover:border-[var(--ink-dark)]/50 hover:bg-[var(--bg-cream-deep)]"
                    }`}
                  >
                    {/* Top Airmail Accent Bar on Active Card */}
                    <div
                      aria-hidden="true"
                      className={`airmail-stripe absolute inset-x-0 top-0 h-1.5 transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    {/* Giant Sculptural Background Numeral */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-4 -right-2 font-[family-name:var(--font-display)] text-[5.5rem] font-extrabold leading-none tracking-tighter select-none transition-all duration-500 ${
                        isActive
                          ? "scale-105 text-white/[0.06]"
                          : "text-[var(--ink-dark)]/[0.06] group-hover:text-[var(--accent-terracotta)]/[0.14]"
                      }`}
                    >
                      {step.number}
                    </span>

                    {/* Card Top Row: Number + Micro Tag + Animated Icon */}
                    <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold tabular-nums tracking-[0.18em] transition-colors ${
                            isActive
                              ? "text-[var(--accent-gold)]"
                              : "text-[var(--accent-terracotta)]"
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className={`border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] transition-colors ${
                            isActive
                              ? "border-white/20 bg-white/10 text-[var(--text-light)]"
                              : "border-[var(--ink-dark)]/18 bg-[var(--bg-cream)] text-[var(--ink-muted)]"
                          }`}
                        >
                          {visual.tag}
                        </span>
                      </div>

                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ${
                          isActive
                            ? "rotate-6 scale-110 border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--ink-dark)]"
                            : "border-[var(--ink-dark)]/18 bg-[var(--bg-cream)] text-[var(--accent-terracotta)] group-hover:scale-105"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Step Heading Only */}
                    <div className="relative z-10 mt-10">
                      <h3
                        className={`font-[family-name:var(--font-display)] text-lg font-bold leading-snug tracking-tight transition-transform duration-300 group-hover:translate-x-0.5 sm:text-xl ${
                          isActive
                            ? "text-[var(--text-light)] hover:!text-[var(--text-light)]"
                            : "text-[var(--ink-dark)] hover:!text-[var(--ink-dark)]"
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>

                    {/* Active Indicator Bar at Bottom */}
                    <div className="relative z-10 mt-6 flex items-center gap-2">
                      <span
                        className={`h-[2px] transition-all duration-500 ${
                          isActive
                            ? "w-10 bg-[var(--accent-gold)]"
                            : "w-4 bg-[var(--ink-dark)]/25 group-hover:w-8 group-hover:bg-[var(--accent-terracotta)]"
                        }`}
                      />
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? "scale-125 bg-[var(--accent-gold)]"
                            : "bg-[var(--ink-dark)]/30"
                        }`}
                      />
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
