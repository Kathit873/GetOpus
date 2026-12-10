"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import {
  ENGAGEMENT_OPTIONS,
  FAQS,
  TARGET_CUSTOMERS,
} from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function EngagementFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section className="relative border-t border-[#786BFF]/12 bg-[#0B0A1F] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Who We Work With */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#786BFF]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                Who We Partner With
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F7F7FF] sm:text-4xl lg:text-5xl">
                Built for teams that value{" "}
                <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                  consistent output.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A6A5C4] sm:text-base">
              Whether you run a growing business, manage client campaigns at an
              agency, or publish under a personal brand, GetOpus adapts to your
              cadence.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TARGET_CUSTOMERS.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 60}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-[#786BFF]/18 bg-[#11102B]/75 p-6 transition-all duration-300 hover:border-[#786BFF]/45">
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#786BFF]">
                    {group.label}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F7FF]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A6A5C4]">
                    {group.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Engagement Options (No Published Pricing per Brief) */}
        <div className="mt-24">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                  Engagement Options
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F7F7FF] sm:text-4xl">
                  Flexible collaboration,{" "}
                  <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                    scoped to your brief.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#A6A5C4]">
                Every quote is tailored to your deliverables, volume, and
                timeline—never locked into rigid one-size-fits-all tiers.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {ENGAGEMENT_OPTIONS.map((opt, idx) => (
              <Reveal key={opt.title} delay={idx * 80}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#786BFF]/22 bg-gradient-to-b from-[#11102B] to-[#0B0A1F] p-8 transition-all duration-300 hover:border-[#786BFF]/55">
                  <div>
                    <span className="inline-block rounded-full border border-[#786BFF]/30 bg-[#191747] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#786BFF]">
                      {opt.badge}
                    </span>
                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F7F7FF]">
                      {opt.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A6A5C4] sm:text-base">
                      {opt.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-[#786BFF]/12 pt-5">
                      {opt.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-3 text-sm text-[#F7F7FF]/90"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5146E5]/25 text-[#786BFF]">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/contact?service=${encodeURIComponent(opt.title)}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#786BFF]/35 bg-[#191747]/70 px-6 py-3 text-sm font-semibold text-[#F7F7FF] transition-all hover:border-[#786BFF] hover:bg-[#5146E5]"
                    >
                      <span>Request Custom Quote</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* FAQs Accordion */}
        <div id="faqs" className="mt-24 border-t border-[#786BFF]/15 pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                  FAQs
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F7F7FF] sm:text-4xl">
                  Common questions,{" "}
                  <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                    clear answers.
                  </span>
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A6A5C4]">
                  Have a specific deliverable, rush deadline, or agency overflow
                  requirement? Reach out directly and we&apos;ll walk through
                  how GetOpus can fit your workflow.
                </p>
              </Reveal>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <Reveal key={faq.question} delay={idx * 45}>
                    <div
                      className={`overflow-hidden rounded-2xl border transition-colors ${
                        isOpen
                          ? "border-[#786BFF]/50 bg-[#11102B]"
                          : "border-[#786BFF]/16 bg-[#11102B]/55 hover:border-[#786BFF]/35"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenFaqIndex(isOpen ? null : idx)
                        }
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F7F7FF] sm:text-lg">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#786BFF] transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={panelId}
                          className="border-t border-[#786BFF]/12 px-6 pb-5 pt-4"
                        >
                          <p className="text-sm leading-relaxed text-[#A6A5C4]">
                            {faq.answer}
                          </p>
                        </div>
                      )}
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
