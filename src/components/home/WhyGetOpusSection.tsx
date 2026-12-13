"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { WHY_PILLARS } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { DrawRule, WordReveal } from "@/components/MotionPrimitives";

const PEEKABOO_NOTES = [
  "Psst — zero chasing freelancers.",
  "Every cut is brief-checked first.",
  "One chat. One partner. Sorted.",
  "Built for consistent brand output.",
];

export function WhyGetOpusSection() {
  const [peeking, setPeeking] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);

  const triggerPeekNote = () => {
    setPeeking(true);
    setNoteIndex((i) => (i + 1) % PEEKABOO_NOTES.length);
  };

  return (
    <section className="on-light relative z-10 border-t border-[var(--rule-light)] bg-[var(--bg-cream)] py-24 text-[var(--ink-dark)] transition-colors duration-300 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column with Playful Peekaboo Card */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                  Why Choose GetOpus
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.06] tracking-tight text-[var(--ink-dark)] sm:text-4xl lg:text-[3.15rem]">
                  <WordReveal text="One managed partner." />
                  <span className="block">
                    <WordReveal
                      text="Zero freelancer chaos."
                      delay={180}
                      highlightWords={["Zero", "freelancer", "chaos."]}
                      highlightClassName="font-semibold italic text-[var(--accent-terracotta)]"
                    />
                  </span>
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--ink-muted)]">
                  Instead of vetting portfolios, chasing updates, and reviewing
                  inconsistent drafts yourself, GetOpus brings talent matching,
                  coordination, and quality assurance into one dependable
                  workflow.
                </p>

                {/* Peekaboo Wrapper */}
                <div
                  onMouseEnter={() => setPeeking(true)}
                  onMouseLeave={() => setPeeking(false)}
                  className="relative mt-12"
                >
                  {/* PEEKABOO SECRET STUDIO CARD + LOUPE EYE */}
                  <button
                    type="button"
                    onClick={triggerPeekNote}
                    aria-label="Peekaboo GetOpus studio note"
                    className={`absolute right-4 top-0 z-0 flex items-center gap-2.5 border border-[var(--ink-dark)]/25 bg-[var(--ink-dark)] px-4 py-2.5 text-left text-[var(--bg-cream)] shadow-lg transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      peeking
                        ? "-translate-y-11 rotate-2 opacity-100"
                        : "translate-y-1 rotate-0 opacity-90"
                    }`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-gold)] text-[var(--ink-dark)]">
                      <Search className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-medium tracking-wide">
                      {PEEKABOO_NOTES[noteIndex]}
                    </span>
                  </button>

                  {/* Main Operating Principle Card */}
                  <div className="relative z-10 border border-[var(--ink-dark)]/20 bg-[var(--bg-cream-deep)] transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--ink-dark)]">
                    <div className="airmail-stripe h-1.5 w-full" />
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
                          Operating Principle
                        </p>
                        <button
                          type="button"
                          onClick={triggerPeekNote}
                          className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] underline decoration-dotted underline-offset-4 hover:text-[var(--ink-dark)]"
                        >
                          {peeking ? "Peekaboo!" : "Hover / Tap card"}
                        </button>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-dark)]">
                        You experience GetOpus as your main partner and single
                        point of contact—responsible for alignment, quality
                        checks, and on-time delivery from start to finish.
                      </p>
                      <Link
                        href="/about"
                        className="editorial-link mt-5 gap-2 pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors hover:text-[var(--accent-terracotta)]"
                      >
                        <span>See How We Operate</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Editorial List Column with Expanding Accent Bar */}
          <div className="lg:col-span-7">
            <DrawRule tone="light" />
            <div className="divide-y divide-[var(--rule-light)] border-b border-[var(--rule-light)]">
              {WHY_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 55}>
                  <div className="group relative flex flex-col gap-4 py-7 transition-all duration-300 hover:bg-[var(--bg-cream-deep)]/65 sm:flex-row sm:items-start sm:px-5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-[var(--accent-terracotta)] transition-transform duration-300 group-hover:scale-y-100"
                    />

                    <span className="w-16 shrink-0 text-xs font-semibold tabular-nums tracking-[0.18em] text-[var(--accent-terracotta)] transition-transform duration-200 group-hover:translate-x-1">
                      0{idx + 1}
                    </span>

                    <div className="flex-1 transition-transform duration-300 group-hover:translate-x-1">
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-dark)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
