"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS, TARGET_CUSTOMERS } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { DrawRule, WordReveal } from "@/components/MotionPrimitives";

const PARTNER_PEEK_NOTES = [
  "Weekly Reels & Statics",
  "Full Campaign Support",
  "White-Label Overflow",
  "Consistent Authority",
];

export function EngagementFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section className="on-light relative z-10 border-t border-[var(--rule-light)] bg-[var(--bg-cream)] py-24 text-[var(--ink-dark)] transition-colors duration-300 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Who We Work With */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                Who We Partner With
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl lg:text-5xl">
                <WordReveal
                  text="Built for teams that value consistent output."
                  highlightWords={["consistent", "output."]}
                  highlightClassName="font-semibold italic text-[var(--accent-terracotta)]"
                />
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Whether you run a growing business, manage client campaigns at an
              agency, or publish under a personal brand, GetOpus adapts to your
              cadence.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-px border border-[var(--ink-dark)]/18 bg-[var(--ink-dark)]/18 sm:grid-cols-2 lg:grid-cols-4">
          {TARGET_CUSTOMERS.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 55}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden bg-[var(--bg-cream)] p-7 transition-colors duration-300 hover:bg-[var(--bg-cream-deep)]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--accent-terracotta)] transition-transform duration-300 group-hover:scale-x-100"
                />

                {/* Peekaboo Corner Tag */}
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 translate-y-2 border border-[var(--ink-dark)]/20 bg-[var(--bg-cream)] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[var(--accent-terracotta)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  {PARTNER_PEEK_NOTES[idx]}
                </span>

                <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
                    {group.label}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-dark)]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {group.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* FAQs Smooth Accordion */}
        <div id="faqs" className="mt-20 pt-16">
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
