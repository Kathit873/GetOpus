"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Building2,
  Clapperboard,
  Gem,
  Plus,
} from "lucide-react";
import { FAQS, TARGET_CUSTOMERS } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { DrawRule, WordReveal } from "@/components/MotionPrimitives";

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

  return (
    <section className="on-dark relative z-10 border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian)] py-20 text-[var(--text-light)] transition-colors duration-300 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Who We Work With */}
        <Reveal>
          <div className="pb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
              Who We Partner With
            </p>
            <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-light)] sm:text-4xl lg:text-5xl">
              <WordReveal
                text="Built for teams that value consistent output."
                highlightWords={["consistent", "output."]}
                highlightClassName="font-semibold italic text-[var(--accent-gold)]"
              />
            </h2>
          </div>
        </Reveal>

        {/* Simple, Mobile-First Floating Staggered Partner Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {TARGET_CUSTOMERS.map((group, idx) => {
            const meta = PARTNER_META[idx];
            const Icon = meta.icon;
            const isOffset = idx % 2 === 1;

            return (
              <Reveal
                key={group.title}
                delay={idx * 75}
                className={isOffset ? "sm:mt-6" : ""}
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[var(--rule-dark)] bg-[var(--bg-obsidian-soft)]/70 p-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[var(--accent-gold)] hover:bg-[var(--bg-obsidian-soft)] hover:shadow-[8px_8px_0px_var(--accent-gold)] sm:p-8">
                  {/* Folded Corner Accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 h-0 w-0 border-l-[18px] border-t-[18px] border-l-transparent border-t-[var(--accent-gold)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Giant Background Numeral */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 right-3 font-[family-name:var(--font-display)] text-[5.5rem] font-extrabold leading-none tracking-tighter text-white/[0.05] select-none transition-transform duration-500 group-hover:scale-105 group-hover:text-[var(--accent-gold)]/[0.14]"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[var(--bg-obsidian)] text-[var(--accent-gold)] transition-all duration-300 group-hover:rotate-6 group-hover:border-[var(--accent-gold)] group-hover:bg-[var(--accent-gold)] group-hover:text-[var(--ink-dark)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                          0{idx + 1} / {group.label}
                        </span>
                      </div>

                      <span className="border border-white/15 bg-[var(--bg-obsidian)] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--text-light-muted)] transition-colors group-hover:border-[var(--accent-gold)]/50 group-hover:text-[var(--text-light)]">
                        {meta.note}
                      </span>
                    </div>

                    <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--text-light)] transition-transform duration-300 group-hover:translate-x-0.5 sm:text-2xl">
                      {group.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-light-muted)] sm:text-base">
                      {group.description}
                    </p>
                  </div>

                  {/* Animated Accent Line */}
                  <div className="relative z-10 mt-7 flex items-center gap-2">
                    <span className="h-[2px] w-6 bg-white/20 transition-all duration-300 group-hover:w-14 group-hover:bg-[var(--accent-gold)]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]/50 transition-all duration-300 group-hover:scale-125 group-hover:bg-[var(--accent-gold)]" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* FAQs Smooth Accordion */}
        <div id="faqs" className="mt-24 pt-16">
          <DrawRule className="mb-16" />
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  FAQs
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-light)] sm:text-4xl">
                  <WordReveal
                    text="Common questions, clear answers."
                    highlightWords={["clear", "answers."]}
                    highlightClassName="font-semibold italic text-[var(--accent-gold)]"
                  />
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-light-muted)]">
                  Have a specific deliverable, rush deadline, or agency overflow
                  requirement? Reach out directly and we&apos;ll walk through
                  how GetOpus can fit your workflow.
                </p>
              </Reveal>
            </div>

            <div className="divide-y divide-[var(--rule-dark)] border-y border-[var(--rule-dark)] lg:col-span-7">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <Reveal key={faq.question} delay={idx * 40}>
                    <div className="transition-colors hover:bg-[var(--bg-obsidian-soft)]/50">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="group flex w-full items-center justify-between gap-4 px-2 py-5 text-left"
                      >
                        <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-light)] transition-transform duration-200 group-hover:translate-x-1 sm:text-lg">
                          {faq.question}
                        </span>
                        <Plus
                          className={`h-5 w-5 shrink-0 text-[var(--accent-gold)] transition-transform duration-300 ${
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
                          <p className="px-2 pb-5 text-sm leading-relaxed text-[var(--text-light-muted)]">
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
