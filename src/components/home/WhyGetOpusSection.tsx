import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { WHY_PILLARS } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function WhyGetOpusSection() {
  return (
    <section className="relative border-t border-[#786BFF]/12 bg-[#11102B] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                  Why Choose GetOpus
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.06] tracking-tight text-[#F7F7FF] sm:text-4xl lg:text-[3.2rem]">
                  One managed partner.{" "}
                  <span className="block font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                    Zero freelancer chaos.
                  </span>
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-[#A6A5C4]">
                  Instead of vetting portfolios, chasing updates, and reviewing
                  inconsistent drafts yourself, GetOpus brings talent matching,
                  coordination, and quality assurance into one dependable
                  workflow.
                </p>

                <div className="mt-8 rounded-2xl border border-[#786BFF]/20 bg-[#0B0A1F]/80 p-6">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#786BFF]">
                    Operating Principle
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F7F7FF]/90">
                    You experience GetOpus as your main partner and single point
                    of contact—responsible for alignment, quality checks, and
                    on-time delivery from start to finish.
                  </p>
                  <Link
                    href="/about"
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#786BFF] transition-colors hover:text-[#F7F7FF]"
                  >
                    <span>See How We Operate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Editorial List Column */}
          <div className="space-y-4 lg:col-span-7">
            {WHY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 60}>
                <div className="group flex flex-col justify-between gap-5 rounded-3xl border border-[#786BFF]/15 bg-[#0B0A1F]/85 p-7 transition-all duration-300 hover:border-[#786BFF]/45 hover:bg-[#191747]/40 sm:flex-row sm:items-start">
                  <div className="flex items-center gap-4 sm:w-44 sm:shrink-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#786BFF]/30 bg-[#191747]/80 text-[#786BFF] transition-colors duration-300 group-hover:bg-[#5146E5] group-hover:text-[#F7F7FF]">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-[#A6A5C4]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F7FF]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A6A5C4]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
