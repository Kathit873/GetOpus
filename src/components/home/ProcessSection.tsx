"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { DrawRule, WordReveal } from "@/components/MotionPrimitives";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  return (
    <section
      id="how-it-works"
      className="on-dark relative z-10 border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian)] py-24 transition-colors duration-300 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                How It Works
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-light)] sm:text-4xl lg:text-5xl">
                <WordReveal
                  text="Five clear steps from brief to delivery."
                  highlightWords={["brief", "to", "delivery."]}
                  highlightClassName="font-semibold italic text-[var(--accent-gold)]"
                />
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-md text-sm leading-relaxed text-[var(--text-light-muted)] sm:text-base lg:text-right">
                You experience GetOpus as one responsive partner, while we
                handle talent selection, coordination, and quality review behind
                the scenes.
              </p>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-2 border border-[var(--rule-dark)] bg-[var(--bg-obsidian-soft)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-light)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                {autoPlay ? (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>Pause Sequence</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" />
                    <span>Play Sequence</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Connected Progress Rule */}
        <div className="mt-14 hidden lg:block">
          <DrawRule />
          <div className="-mt-px relative h-[2px] w-full">
            <div
              style={{
                width: `${((activeIndex + 1) / HOW_IT_WORKS_STEPS.length) * 100}%`,
              }}
              className="h-full bg-[var(--accent-gold)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </div>
        </div>

        {/* 5-Stage Architectural Columns with Folded Corner Peel */}
        <div className="mt-8 grid gap-px border border-[var(--rule-dark)] bg-[var(--rule-dark)] sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isActive = activeIndex === index;

            return (
              <Reveal key={step.number} delay={index * 55}>
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIndex(index);
                  }}
                  onMouseEnter={() => {
                    if (!autoPlay) setActiveIndex(index);
                  }}
                  aria-pressed={isActive}
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden p-6 text-left transition-all duration-300 ${
                    isActive
                      ? "bg-[var(--bg-obsidian-soft)]"
                      : "bg-[var(--bg-obsidian)] hover:bg-[var(--bg-obsidian-soft)]/70"
                  }`}
                >
                  {/* Top Active Accent Sweep */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--accent-gold)] transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />

                  {/* Folded Paper Corner Peel */}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 top-0 h-0 w-0 border-l-[18px] border-t-[18px] border-l-transparent transition-all duration-300 ${
                      isActive
                        ? "border-t-[var(--accent-gold)] opacity-100"
                        : "border-t-[var(--accent-gold)] opacity-0 group-hover:opacity-60"
                    }`}
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold tabular-nums tracking-[0.18em] transition-transform duration-200 ${
                          isActive
                            ? "translate-x-0.5 text-[var(--accent-gold)]"
                            : "text-[var(--text-light-muted)]"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "scale-125 bg-[var(--accent-gold)]"
                            : "bg-[var(--text-light)]/20"
                        }`}
                      />
                    </div>

                    <h3 className="mt-6 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[var(--text-light)] transition-transform duration-200 group-hover:translate-x-0.5">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-light-muted)] sm:text-sm">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--rule-dark)] pt-4">
                    <p
                      className={`text-xs leading-relaxed transition-colors ${
                        isActive
                          ? "text-[var(--text-light)]/90"
                          : "text-[var(--text-light-muted)]/75"
                      }`}
                    >
                      {step.detail}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
