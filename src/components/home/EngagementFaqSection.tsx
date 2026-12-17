"use client";

import React, { useEffect, useRef, useState } from "react";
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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const track = scrollTrackRef.current;
      if (!track || window.innerWidth < 1024) return;

      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const passed = Math.min(Math.max(-rect.top, 0), scrollable);
      const ratio = passed / scrollable;
      setScrollProgress(ratio);

      const nextIndex = Math.min(
        TARGET_CUSTOMERS.length - 1,
        Math.floor(ratio * TARGET_CUSTOMERS.length)
      );
      setActivePartnerIndex((prev) => (prev !== nextIndex ? nextIndex : prev));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jumpToChapter = (idx: number) => {
    setActivePartnerIndex(idx);
    const track = scrollTrackRef.current;
    if (!track || window.innerWidth < 1024) return;

    const rect = track.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;

    const trackTop = window.scrollY + rect.top;
    const targetProgress = (idx + 0.35) / TARGET_CUSTOMERS.length;
    window.scrollTo({
      top: trackTop + targetProgress * scrollable,
      behavior: "smooth",
    });
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setCardTilt({
      rx: ((50 - yPct) / 50) * 3.5,
      ry: ((xPct - 50) / 50) * 4.5,
    });
  };

  return (
    <section className="on-light relative z-10 overflow-x-clip border-t border-[var(--rule-light)] bg-[var(--bg-cream)] py-20 text-[var(--ink-dark)] transition-colors duration-300 lg:py-24">
      {/* Scroll-Pinned 4-Chapter Showcase (Desktop) + Clean Stacked Cards (Mobile) */}
      <div
        ref={scrollTrackRef}
        className="relative mx-auto max-w-7xl px-6 lg:h-[290vh] lg:px-10"
      >
        <div className="lg:sticky lg:top-20 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:justify-center lg:py-8">
          {/* Heading + Scroll Counter */}
          <div className="flex flex-col justify-between gap-4 pb-8 lg:flex-row lg:items-end lg:pb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                Who We Partner With
              </p>
              <h2 className="mt-2.5 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl lg:text-5xl">
                <WordReveal
                  text="Built for teams that value consistent output."
                  highlightWords={["consistent", "output."]}
                  highlightClassName="font-semibold italic text-[var(--accent-terracotta)]"
                />
              </h2>
            </div>

            <div className="hidden items-center gap-3 border border-[var(--ink-dark)]/20 bg-[var(--bg-cream-deep)]/80 px-3.5 py-2 lg:flex">
              <span className="text-[10px] font-bold tabular-nums tracking-[0.18em] text-[var(--accent-terracotta)]">
                0{activePartnerIndex + 1} / 0{TARGET_CUSTOMERS.length}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Scroll to explore
              </span>
            </div>
          </div>

          {/* 4-Sentence Split Stage */}
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Vertical Scrub Progress Bar + 4 Scroll-Illuminated Partner Sentences */}
            <div className="relative flex gap-5 lg:col-span-6">
              {/* Vertical Scroll Rail (Desktop) */}
              <div
                aria-hidden="true"
                className="relative hidden w-[3px] shrink-0 overflow-hidden bg-[var(--ink-dark)]/15 lg:block"
              >
                <div
                  style={{
                    height: `${Math.max(
                      12,
                      Math.min(100, scrollProgress * 100 || ((activePartnerIndex + 1) / TARGET_CUSTOMERS.length) * 100)
                    )}%`,
                  }}
                  className="w-full bg-[var(--accent-terracotta)] transition-all duration-150 ease-out"
                />
              </div>

              <div className="flex w-full flex-col gap-3">
                {TARGET_CUSTOMERS.map((group, idx) => {
                  const isActive = activePartnerIndex === idx;
                  const meta = PARTNER_META[idx];
                  const Icon = meta.icon;

                  return (
                    <button
                      key={group.title}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      aria-pressed={isActive}
                      className={`group relative flex w-full items-start justify-between gap-4 border px-5 py-4 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "translate-x-1.5 border-[var(--ink-dark)] bg-[var(--ink-dark)] text-[var(--bg-cream)] shadow-[6px_6px_0px_var(--accent-terracotta)]"
                          : "border-[var(--ink-dark)]/14 bg-[var(--bg-cream-deep)]/40 text-[var(--ink-dark)]/55 hover:border-[var(--ink-dark)]/35 hover:text-[var(--ink-dark)]"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isActive
                              ? "rotate-6 border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[var(--bg-cream)]"
                              : "border-[var(--ink-dark)]/20 bg-[var(--bg-cream)] text-[var(--ink-dark)]/60"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>

                        <div>
                          <span
                            className={`text-[10px] font-bold tabular-nums tracking-[0.18em] ${
                              isActive
                                ? "text-[var(--accent-gold)]"
                                : "text-[var(--accent-terracotta)]/75"
                            }`}
                          >
                            0{idx + 1} / {group.label}
                          </span>
                          <h3
                            className={`mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight sm:text-xl ${
                              isActive
                                ? "text-[var(--bg-cream)] hover:!text-[var(--bg-cream)]"
                                : "text-current"
                            }`}
                          >
                            {group.title}
                          </h3>
                          <p
                            className={`mt-1 text-xs leading-relaxed transition-all duration-300 ${
                              isActive
                                ? "max-h-20 text-[var(--bg-cream)]/85 opacity-100 hover:!text-[var(--bg-cream)]"
                                : "max-h-0 overflow-hidden opacity-0 lg:hidden"
                            }`}
                          >
                            {group.description}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isActive
                            ? "translate-x-0.5 -translate-y-0.5 text-[var(--accent-gold)]"
                            : "opacity-40 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: 4-Card Stacked Scroll-Scrubbed Indigo Spotlight Deck */}
            <div className="lg:col-span-6">
              <div
                onMouseMove={handleStageMove}
                onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
                style={{
                  transform: `perspective(1100px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                }}
                className="relative h-[380px] transition-transform duration-200 ease-out sm:h-[400px]"
              >
                {/* Backing Accent Sheet */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rotate-2 border border-[var(--ink-dark)]/20 bg-[var(--accent-terracotta)]/25"
                />

                {TARGET_CUSTOMERS.map((group, idx) => {
                  const meta = PARTNER_META[idx];
                  const Icon = meta.icon;
                  const delta = idx - activePartnerIndex;
                  const isCurrent = delta === 0;
                  const isPast = delta < 0;

                  return (
                    <div
                      key={group.title}
                      aria-hidden={!isCurrent}
                      style={{
                        transform: isCurrent
                          ? "translate3d(0, 0, 0) scale(1) rotate(0deg)"
                          : isPast
                          ? "translate3d(0, -34px, 0) scale(0.95) rotate(-2deg)"
                          : `translate3d(0, ${Math.min(delta * 14, 28)}px, 0) scale(${Math.max(
                              0.92,
                              1 - delta * 0.03
                            )}) rotate(${Math.min(delta * 1.2, 2.5)}deg)`,
                        opacity: isCurrent ? 1 : isPast ? 0 : 0.25,
                        zIndex: isCurrent
                          ? 20
                          : TARGET_CUSTOMERS.length - Math.abs(delta),
                        pointerEvents: isCurrent ? "auto" : "none",
                      }}
                      className="on-dark absolute inset-0 flex flex-col justify-between overflow-hidden border border-[var(--ink-dark)] bg-[var(--bg-obsidian)] p-8 text-[var(--text-light)] shadow-[10px_10px_0px_var(--accent-terracotta)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-10"
                    >
                      <div className="airmail-stripe absolute inset-x-0 top-0 h-1.5" />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,98,64,0.3)_0%,rgba(15,10,58,0)_70%)]"
                      />

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-7 right-4 font-[family-name:var(--font-display)] text-[8.5rem] font-extrabold leading-none tracking-tighter text-white/[0.05] select-none"
                      >
                        0{idx + 1}
                      </span>

                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                            <Icon className="h-3.5 w-3.5" />
                            <span>0{idx + 1} / {group.label}</span>
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-light-muted)]">
                            {meta.note}
                          </span>
                        </div>

                        <h3 className="mt-7 font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-[var(--text-light)] sm:text-3xl lg:text-4xl">
                          {group.title}
                        </h3>

                        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-light-muted)] sm:text-base">
                          {group.description}
                        </p>
                      </div>

                      <div className="relative z-10 border-t border-white/12 pt-5">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <p className="text-xs font-medium tracking-wide text-[var(--bg-cream)]/85">
                            {meta.focus}
                          </p>
                          <Magnetic strength={0.18}>
                            <Link
                              href={`/contact?service=${encodeURIComponent(group.label)}`}
                              tabIndex={isCurrent ? 0 : -1}
                              className="cta-wipe inline-flex items-center gap-2 rounded-[2px] bg-[var(--accent-gold)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors [--cta-wipe-bg:var(--text-light)]"
                            >
                              <span>Work With Us</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </Magnetic>
                        </div>

                        {/* Horizontal Chapter Progress Dots */}
                        <div className="mt-4 flex items-center gap-1.5">
                          {TARGET_CUSTOMERS.map((dotGroup, dotIdx) => (
                            <span
                              key={dotGroup.title}
                              className={`h-1 transition-all duration-300 ${
                                dotIdx === idx
                                  ? "w-8 bg-[var(--accent-gold)]"
                                  : dotIdx < idx
                                  ? "w-3 bg-[var(--accent-gold)]/50"
                                  : "w-2 bg-white/20"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs Smooth Accordion */}
      <div id="faqs" className="mx-auto mt-16 max-w-7xl px-6 pt-16 lg:mt-20 lg:px-10">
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
                requirement? Reach out directly and we&apos;ll walk through how
                GetOpus can fit your workflow.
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
    </section>
  );
}
