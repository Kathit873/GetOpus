import React from "react";
import { WHY_PILLARS } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { DrawRule, WordReveal } from "@/components/MotionPrimitives";

export function WhyGetOpusSection() {
  return (
    <section className="on-light relative z-10 border-t border-[var(--rule-light)] bg-[var(--bg-cream)] py-24 text-[var(--ink-dark)] transition-colors duration-300 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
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
