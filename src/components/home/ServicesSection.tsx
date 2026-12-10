import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="on-dark relative border-t border-[#F5F1E8]/12 bg-[#0D0C14] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B842]">
                Services
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-5xl">
                Social &amp; digital content{" "}
                <span className="font-semibold italic text-[#E2B842]">
                  done right.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A8A399] sm:text-base">
              Focused creative services businesses and agencies regularly need—
              fulfilled reliably through our vetted creative network.
            </p>
          </div>
        </Reveal>

        {/* Architectural Numbered Editorial Ledger (Meteoric + Madhur Virli hairline craft) */}
        <div className="divide-y divide-[#F5F1E8]/14 border-y border-[#F5F1E8]/14">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 55}>
              <article className="group grid items-start gap-6 py-8 transition-colors duration-300 hover:bg-[#15141F]/70 lg:grid-cols-12 lg:gap-8 lg:px-4">
                {/* Index & Category */}
                <div className="flex items-center gap-5 lg:col-span-4">
                  <span className="text-sm font-semibold tabular-nums tracking-[0.16em] text-[#E2B842]">
                    {service.number}
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F5F1E8] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#A8A399]">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* Description & Deliverables */}
                <div className="lg:col-span-6">
                  <p className="text-sm leading-relaxed text-[#A8A399] sm:text-base">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="border border-[#F5F1E8]/15 bg-[#0D0C14] px-3 py-1 text-xs font-medium text-[#F5F1E8]/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <div className="flex items-center lg:col-span-2 lg:justify-end">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 border border-[#F5F1E8]/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F1E8] transition-colors group-hover:border-[#E2B842] group-hover:bg-[#E2B842] group-hover:text-[#171715]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
