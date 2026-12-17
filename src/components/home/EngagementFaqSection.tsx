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
  },
  {
    icon: Gem,
    note: "Full Campaign Support",
  },
  {
    icon: Briefcase,
    note: "White-Label Overflow",
  },
  {
    icon: Clapperboard,
    note: "Consistent Authority",
  },
] as const;

export function EngagementFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activePartnerIndex, setActivePartnerIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const track = scrollTrackRef.current;
      if (!track) return;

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
    if (!track) return;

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

  return (
    <section className="on-light relative z-10 overflow-x-clip border-t border-[var(--rule-light)] bg-[var(--bg-cream)] text-[var(--ink-dark)] transition-colors duration-300">
      {/* Unified Mobile & Desktop 4-Scroll Statement Runway (No Right Side Card) */}
      <div
        ref={scrollTrackRef}
        className="relative mx-auto h-[240svh] max-w-6xl px-5 sm:h-[260svh] sm:px-6 lg:px-10"
      >
        <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-between py-10 sm:top-20 sm:min-h-[calc(100svh-5rem)] sm:py-14 lg:py-16">
          {/* Top Section Header */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--rule-light)] pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                Who We Partner With
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl lg:text-5xl">
                <WordReveal
                  text="Built for teams that value consistent output."
                  highlightWords={["consistent", "output."]}
                  highlightClassName="font-semibold italic text-[var(--accent-terracotta)]"
                />
              </h2>
            </div>

            <div className="flex items-center gap-2.5 border border-[var(--ink-dark)]/20 bg-[var(--bg-cream-deep)]/75 px-3 py-1.5">
              <span className="text-[11px] font-bold tabular-nums tracking-[0.18em] text-[var(--accent-terracotta)]">
                0{activePartnerIndex + 1} / 0{TARGET_CUSTOMERS.length}
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] sm:inline">
                Scroll
              </span>
            </div>
          </div>

          {/* Center Kinetic Editorial Statement Stage */}
          <div className="relative my-auto min-h-[260px] w-full py-6 sm:min-h-[290px]">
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
                      ? "translate3d(0, 0, 0)"
                      : isPast
                      ? "translate3d(0, -28px, 0)"
                      : "translate3d(0, 28px, 0)",
                    opacity: isCurrent ? 1 : 0,
                    pointerEvents: isCurrent ? "auto" : "none",
                  }}
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {/* Giant Background Numeral */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 right-0 font-[family-name:var(--font-display)] text-[6.5rem] font-extrabold leading-none tracking-tighter text-[var(--ink-dark)]/[0.06] select-none sm:text-[11rem]"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative z-10 max-w-4xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-terracotta)] text-[var(--bg-cream)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                        0{idx + 1} / {group.label}
                      </span>
                      <span className="border border-[var(--ink-dark)]/20 bg-[var(--bg-cream-deep)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)]">
                        {meta.note}
                      </span>
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-tight text-[var(--ink-dark)] sm:text-5xl lg:text-[3.5rem]">
                      {group.title}
                    </h3>

                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-xl">
                      {group.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom 4-Segment Responsive Scrub Strip + CTA */}
          <div className="border-t border-[var(--rule-light)] pt-5">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
              {TARGET_CUSTOMERS.map((group, idx) => {
                const isActive = idx === activePartnerIndex;
                const segStart = idx / TARGET_CUSTOMERS.length;
                const segSpan = 1 / TARGET_CUSTOMERS.length;
                const segFill = Math.min(
                  100,
                  Math.max(0, ((scrollProgress - segStart) / segSpan) * 100)
                );

                return (
                  <button
                    key={group.label}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-pressed={isActive}
                    className="group text-left"
                  >
                    <div className="h-[3px] w-full overflow-hidden bg-[var(--ink-dark)]/15">
                      <div
                        style={{
                          width: `${
                            idx < activePartnerIndex
                              ? 100
                              : isActive
                              ? Math.max(18, segFill)
                              : 0
                          }%`,
                        }}
                        className="h-full bg-[var(--accent-terracotta)] transition-all duration-150 ease-out"
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                          isActive
                            ? "text-[var(--ink-dark)]"
                            : "text-[var(--ink-muted)]/65 group-hover:text-[var(--ink-dark)]"
                        }`}
                      >
                        0{idx + 1} {group.label}
                      </span>
                      <ArrowUpRight
                        className={`h-3 w-3 shrink-0 transition-opacity ${
                          isActive
                            ? "text-[var(--accent-terracotta)] opacity-100"
                            : "opacity-0 group-hover:opacity-60"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex justify-end">
              <Magnetic strength={0.18}>
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    TARGET_CUSTOMERS[activePartnerIndex].label
                  )}`}
                  className="cta-wipe inline-flex items-center gap-2 rounded-[2px] bg-[var(--ink-dark)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-cream)] transition-colors hover:text-[var(--ink-dark)] [--cta-wipe-bg:var(--accent-gold)]"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs Smooth Accordion */}
      <div id="faqs" className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-32">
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
