"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Clapperboard,
  Gem,
  Plus,
} from "lucide-react";
import { FAQS, TARGET_CUSTOMERS } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { DrawRule, Magnetic, WordReveal } from "@/components/MotionPrimitives";

const PARTNER_META = [
  {
    icon: Building2,
    note: "Weekly Reels & Statics",
    focus: "Consistent output without full-time overhead",
  },
  {
    icon: Gem,
    note: "Full Campaign Support",
    focus: "Cohesive multi-format brand storytelling",
  },
  {
    icon: Briefcase,
    note: "White-Label Overflow",
    focus: "Dependable execution across client accounts",
  },
  {
    icon: Clapperboard,
    note: "Consistent Authority",
    focus: "Studio-grade editing matched to your voice",
  },
] as const;

export function EngagementFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activePartnerIndex, setActivePartnerIndex] = useState(0);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });

  const activeGroup = TARGET_CUSTOMERS[activePartnerIndex];
  const activeMeta = PARTNER_META[activePartnerIndex];
  const ActiveIcon = activeMeta.icon;

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setCardTilt({
      rx: ((50 - yPct) / 50) * 4,
      ry: ((xPct - 50) / 50) * 5,
    });
  };

  return (
    <section className="on-light relative z-10 overflow-hidden border-t border-[var(--rule-light)] bg-[var(--bg-cream)] py-24 text-[var(--ink-dark)] transition-colors duration-300 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Who We Work With */}
        <Reveal>
          <div className="pb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
              Who We Partner With
            </p>
            <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl lg:text-5xl">
              <WordReveal
                text="Built for teams that value consistent output."
                highlightWords={["consistent", "output."]}
                highlightClassName="font-semibold italic text-[var(--accent-terracotta)]"
              />
            </h2>
          </div>
        </Reveal>

        {/* Interactive Split Editorial Partner Showcase (Zero Table) */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Floating Interactive Partner Selector Pills */}
          <div className="flex flex-col justify-between gap-3.5 lg:col-span-6">
            {TARGET_CUSTOMERS.map((group, idx) => {
              const isActive = activePartnerIndex === idx;
              const meta = PARTNER_META[idx];
              const Icon = meta.icon;

              return (
                <Reveal key={group.title} delay={idx * 55}>
                  <button
                    type="button"
                    onClick={() => setActivePartnerIndex(idx)}
                    onMouseEnter={() => setActivePartnerIndex(idx)}
                    aria-pressed={isActive}
                    className={`group relative flex w-full items-center justify-between gap-4 overflow-hidden border px-5 py-5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 ${
                      isActive
                        ? "-translate-y-0.5 translate-x-1.5 border-[var(--ink-dark)] bg-[var(--ink-dark)] text-[var(--bg-cream)] shadow-[6px_6px_0px_var(--accent-terracotta)]"
                        : "border-[var(--ink-dark)]/18 bg-[var(--bg-cream-deep)]/65 text-[var(--ink-dark)] hover:translate-x-1 hover:border-[var(--ink-dark)]/45 hover:bg-[var(--bg-cream-deep)]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "rotate-6 border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[var(--bg-cream)]"
                            : "border-[var(--ink-dark)]/20 bg-[var(--bg-cream)] text-[var(--ink-dark)] group-hover:scale-105"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`text-[10px] font-bold tabular-nums tracking-[0.18em] ${
                              isActive
                                ? "text-[var(--accent-gold)]"
                                : "text-[var(--accent-terracotta)]"
                            }`}
                          >
                            0{idx + 1} / {group.label}
                          </span>
                        </div>
                        <h3
                          className={`mt-1 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight sm:text-xl ${
                            isActive
                              ? "text-[var(--bg-cream)] hover:!text-[var(--bg-cream)]"
                              : "text-[var(--ink-dark)]"
                          }`}
                        >
                          {group.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className={`hidden border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 sm:inline-block ${
                          isActive
                            ? "border-[var(--bg-cream)]/25 bg-[var(--bg-cream)]/10 text-[var(--bg-cream)]"
                            : "border-[var(--ink-dark)]/15 bg-[var(--bg-cream)] text-[var(--ink-muted)] opacity-75 group-hover:opacity-100"
                        }`}
                      >
                        {meta.note}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isActive
                            ? "translate-x-0.5 -translate-y-0.5 text-[var(--accent-gold)]"
                            : "text-[var(--ink-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        }`}
                      />
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Right: 3D-Tilt Tactile Indigo Spotlight Poster */}
          <div className="lg:col-span-6">
            <Reveal delay={120} className="h-full">
              <div className="relative h-full pt-3 sm:pr-3">
                {/* Underlying Stacked Accent Sheet */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0 top-6 translate-x-2 translate-y-2 rotate-2 border border-[var(--ink-dark)]/20 bg-[var(--accent-terracotta)]/20 transition-transform duration-500"
                />

                {/* Foreground 3D Perspective Stage */}
                <div
                  onMouseMove={handleStageMove}
                  onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
                  style={{
                    transform: `perspective(1000px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                  }}
                  className="on-dark relative z-10 flex h-full min-h-[360px] flex-col justify-between overflow-hidden border border-[var(--ink-dark)] bg-[var(--bg-obsidian)] p-8 text-[var(--text-light)] shadow-[12px_12px_0px_var(--accent-terracotta)] transition-transform duration-200 ease-out sm:p-10"
                >
                  <div className="airmail-stripe absolute inset-x-0 top-0 h-1.5" />

                  {/* Subtle Radial Orbit Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,98,64,0.28)_0%,rgba(15,10,58,0)_70%)]"
                  />

                  {/* Giant Background Watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 right-4 font-[family-name:var(--font-display)] text-[9rem] font-extrabold leading-none tracking-tighter text-white/[0.04] select-none"
                  >
                    0{activePartnerIndex + 1}
                  </span>

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                        <ActiveIcon className="h-3.5 w-3.5" />
                        <span>{activeGroup.label} Spotlight</span>
                      </span>

                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-light-muted)]">
                        {activeMeta.note}
                      </span>
                    </div>

                    <div
                      key={activeGroup.title}
                      className="animate-page-enter mt-8"
                    >
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-[var(--text-light)] sm:text-4xl">
                        {activeGroup.title}
                      </h3>

                      <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-light-muted)] sm:text-base">
                        {activeGroup.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                    <p className="text-xs font-medium tracking-wide text-[var(--bg-cream)]/85">
                      {activeMeta.focus}
                    </p>

                    <Magnetic strength={0.18}>
                      <Link
                        href={`/contact?service=${encodeURIComponent(activeGroup.label)}`}
                        className="cta-wipe inline-flex items-center gap-2 rounded-[2px] bg-[var(--accent-gold)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors [--cta-wipe-bg:var(--text-light)]"
                      >
                        <span>Work With Us</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* FAQs Smooth Accordion */}
        <div id="faqs" className="mt-24 pt-16">
          <DrawRule tone="light" className="mb-16" />
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                  FAQs
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl">
                  <WordReveal
                    text="Common questions, clear answers."
                    highlightWords={["clear", "answers."]}
                    highlightClassName="font-semibold italic text-[var(--accent-terracotta)]"
                  />
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
                  Have a specific deliverable, rush deadline, or agency overflow
                  requirement? Reach out directly and we&apos;ll walk through
                  how GetOpus can fit your workflow.
                </p>
              </Reveal>
            </div>

            <div className="divide-y divide-[var(--rule-light)] border-y border-[var(--rule-light)] lg:col-span-7">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <Reveal key={faq.question} delay={idx * 40}>
                    <div className="transition-colors hover:bg-[var(--bg-cream-deep)]/40">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="group flex w-full items-center justify-between gap-4 px-2 py-5 text-left"
                      >
                        <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ink-dark)] transition-transform duration-200 group-hover:translate-x-1 sm:text-lg">
                          {faq.question}
                        </span>
                        <Plus
                          className={`h-5 w-5 shrink-0 text-[var(--accent-terracotta)] transition-transform duration-300 ${
                            isOpen ? "rotate-45" : "group-hover:rotate-90"
                          }`}
                        />
                      </button>

                      <div
                        id={panelId}
                        className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-2 pb-5 text-sm leading-relaxed text-[var(--ink-muted)]">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
