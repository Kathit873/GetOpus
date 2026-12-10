"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { DrawRule, WordReveal } from "@/components/MotionPrimitives";

export function ServicesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="on-dark relative border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian)] py-24 transition-colors duration-300 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                Services
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-light)] sm:text-4xl lg:text-5xl">
                <WordReveal
                  text="Social & digital content done right."
                  highlightWords={["done", "right."]}
                  highlightClassName="font-semibold italic text-[var(--accent-gold)]"
                />
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-light-muted)] sm:text-base">
              Focused creative services businesses and agencies regularly need—
              fulfilled reliably through our vetted creative network.
            </p>
          </div>
        </Reveal>

        <DrawRule />

        {/* Architectural Numbered Editorial Ledger with Left-to-Right Hover Sweep */}
        <div className="divide-y divide-[var(--rule-dark)] border-b border-[var(--rule-dark)]">
          {SERVICES.map((service, index) => {
            const isHovered = hoveredId === service.id;
            return (
              <Reveal key={service.id} delay={index * 55}>
                <article
                  onMouseEnter={() => setHoveredId(service.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative grid items-start gap-6 overflow-hidden py-8 transition-all duration-300 lg:grid-cols-12 lg:gap-8 lg:px-5"
                >
                  {/* Animated background sweep */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -z-10 origin-left bg-[var(--bg-obsidian-soft)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? "scale-x-100" : "scale-x-0"
                    }`}
                  />

                  {/* Index & Category */}
                  <div className="flex items-center gap-5 lg:col-span-4">
                    <span
                      className={`text-sm font-semibold tabular-nums tracking-[0.16em] text-[var(--accent-gold)] transition-transform duration-300 ${
                        isHovered ? "translate-x-1.5 scale-110" : ""
                      }`}
                    >
                      {service.number}
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-light)] transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-light-muted)]">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description & Interactive Deliverables */}
                  <div className="lg:col-span-6">
                    <p className="text-sm leading-relaxed text-[var(--text-light-muted)] sm:text-base">
                      {service.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="border border-[var(--rule-dark)] bg-[var(--bg-obsidian)] px-3 py-1 text-xs font-medium text-[var(--text-light)]/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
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
                      className="cta-wipe inline-flex items-center gap-2 border border-[var(--text-light)]/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-light)] transition-colors group-hover:border-[var(--accent-gold)] hover:text-[var(--ink-dark)] [--cta-wipe-bg:var(--accent-gold)]"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
