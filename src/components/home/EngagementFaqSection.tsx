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
    <section className="on-light relative border-t border-[#171715]/14 bg-[#EFE5D6] py-24 text-[#171715] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Who We Work With */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD4A3B]">
                Who We Partner With
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#171715] sm:text-4xl lg:text-5xl">
                Built for teams that value{" "}
                <span className="font-semibold italic text-[#AD4A3B]">
                  consistent output.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5C574F] sm:text-base">
              Whether you run a growing business, manage client campaigns at an
              agency, or publish under a personal brand, GetOpus adapts to your
              cadence.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-px border border-[#171715]/15 bg-[#171715]/15 sm:grid-cols-2 lg:grid-cols-4">
          {TARGET_CUSTOMERS.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 55}>
              <article className="flex h-full flex-col justify-between bg-[#EFE5D6] p-7 transition-colors hover:bg-[#E4D7C3]/75">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AD4A3B]">
                    {group.label}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#171715]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C574F]">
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
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD4A3B]">
                  Engagement Options
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#171715] sm:text-4xl">
                  Flexible collaboration,{" "}
                  <span className="font-semibold italic text-[#AD4A3B]">
                    scoped to your brief.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5C574F]">
                Every quote is tailored to your deliverables, volume, and
                timeline—never locked into rigid one-size-fits-all tiers.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {ENGAGEMENT_OPTIONS.map((opt, idx) => (
              <Reveal key={opt.title} delay={idx * 80}>
                <article className="flex h-full flex-col justify-between border border-[#171715]/18 bg-[#E4D7C3]/65 p-8 transition-colors hover:border-[#171715]/40">
                  <div>
                    <span className="inline-block border border-[#171715]/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#AD4A3B]">
                      {opt.badge}
                    </span>
                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#171715]">
                      {opt.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                      {opt.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-[#171715]/14 pt-5">
                      {opt.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-3 text-sm font-medium text-[#171715]"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#AD4A3B]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/contact?service=${encodeURIComponent(opt.title)}`}
                      className="cta-wipe inline-flex items-center gap-2 rounded-[2px] bg-[#171715] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#EFE5D6] transition-colors hover:text-[#171715] [--cta-wipe-bg:#E2B842]"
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
        <div id="faqs" className="mt-24 border-t border-[#171715]/14 pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD4A3B]">
                  FAQs
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#171715] sm:text-4xl">
                  Common questions,{" "}
                  <span className="font-semibold italic text-[#AD4A3B]">
                    clear answers.
                  </span>
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C574F]">
                  Have a specific deliverable, rush deadline, or agency overflow
                  requirement? Reach out directly and we&apos;ll walk through
                  how GetOpus can fit your workflow.
                </p>
              </Reveal>
            </div>

            <div className="divide-y divide-[#171715]/14 border-y border-[#171715]/14 lg:col-span-7">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <Reveal key={faq.question} delay={idx * 40}>
                    <div>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      >
                        <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[#171715] sm:text-lg">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#AD4A3B] transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div id={panelId} className="pb-5">
                          <p className="text-sm leading-relaxed text-[#5C574F]">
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
