"use client";

import React, { useState } from "react";
import { HOW_IT_WORKS_STEPS } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="how-it-works"
      className="on-dark relative border-t border-[#F5F1E8]/12 bg-[#0D0C14] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B842]">
                How It Works
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-5xl">
                Five clear steps from{" "}
                <span className="font-semibold italic text-[#E2B842]">
                  brief to delivery.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A8A399] sm:text-base">
              You experience GetOpus as one responsive partner—while we handle
              talent selection, coordination, and quality review behind the
              scenes.
            </p>
          </div>
        </Reveal>

        {/* Connected Progress Rule */}
        <div className="mt-14 hidden lg:block">
          <div className="relative h-px w-full bg-[#F5F1E8]/15">
            <div
              style={{
                width: `${((activeIndex + 1) / HOW_IT_WORKS_STEPS.length) * 100}%`,
              }}
              className="h-full bg-[#E2B842] transition-all duration-500 ease-out"
            />
          </div>
        </div>

        {/* 5-Stage Architectural Columns */}
        <div className="mt-8 grid gap-px border border-[#F5F1E8]/14 bg-[#F5F1E8]/14 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isActive = activeIndex === index;

            return (
              <Reveal key={step.number} delay={index * 55}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`flex h-full w-full flex-col justify-between p-6 text-left transition-colors duration-200 ${
                    isActive
                      ? "bg-[#15141F]"
                      : "bg-[#0D0C14] hover:bg-[#15141F]/65"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold tabular-nums tracking-[0.18em] ${
                          isActive ? "text-[#E2B842]" : "text-[#A8A399]"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? "bg-[#E2B842]" : "bg-[#F5F1E8]/20"
                        }`}
                      />
                    </div>

                    <h3 className="mt-6 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#F5F1E8]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#A8A399] sm:text-sm">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#F5F1E8]/10 pt-4">
                    <p
                      className={`text-xs leading-relaxed ${
                        isActive ? "text-[#F5F1E8]/90" : "text-[#A8A399]/75"
                      }`}
                    >
                      {step.detail}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
