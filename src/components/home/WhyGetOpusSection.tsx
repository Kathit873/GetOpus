import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WHY_PILLARS } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function WhyGetOpusSection() {
  return (
    <section className="on-light relative border-t border-[#171715]/14 bg-[#EFE5D6] py-24 text-[#171715] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD4A3B]">
                  Why Choose GetOpus
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.06] tracking-tight text-[#171715] sm:text-4xl lg:text-[3.15rem]">
                  One managed partner.{" "}
                  <span className="block font-semibold italic text-[#AD4A3B]">
                    Zero freelancer chaos.
                  </span>
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-[#5C574F]">
                  Instead of vetting portfolios, chasing updates, and reviewing
                  inconsistent drafts yourself, GetOpus brings talent matching,
                  coordination, and quality assurance into one dependable
                  workflow.
                </p>

                <div className="mt-8 border border-[#171715]/18 bg-[#E4D7C3] p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#AD4A3B]">
                    Operating Principle
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#171715]">
                    You experience GetOpus as your main partner and single point
                    of contact—responsible for alignment, quality checks, and
                    on-time delivery from start to finish.
                  </p>
                  <Link
                    href="/about"
                    className="mt-5 inline-flex items-center gap-2 border-b border-[#171715]/35 pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171715] transition-colors hover:border-[#AD4A3B] hover:text-[#AD4A3B]"
                  >
                    <span>See How We Operate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Editorial List Column */}
          <div className="divide-y divide-[#171715]/14 border-y border-[#171715]/14 lg:col-span-7">
            {WHY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 55}>
                <div className="group flex flex-col gap-4 py-7 transition-colors duration-200 hover:bg-[#E4D7C3]/55 sm:flex-row sm:items-start sm:px-4">
                  <span className="w-16 shrink-0 text-xs font-semibold tabular-nums tracking-[0.18em] text-[#AD4A3B]">
                    0{idx + 1}
                  </span>

                  <div className="flex-1">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#171715]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C574F]">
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
