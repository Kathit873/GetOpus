"use client";

import React, { useState } from "react";
import { HOW_IT_WORKS_STEPS } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-[#786BFF]/12 bg-[#0B0A1F] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#191747]/65 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                How It Works
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F7F7FF] sm:text-4xl lg:text-5xl">
                Five clear steps from{" "}
                <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                  brief to delivery.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A6A5C4] sm:text-base">
              You experience GetOpus as one responsive partner—while we handle
              talent selection, coordination, and quality review behind the
              scenes.
            </p>
          </div>
        </Reveal>

        {/* Connected Progress Bar */}
        <div className="mt-14 hidden lg:block">
          <div className="relative h-px w-full bg-[#191747]">
            <div
              style={{
                width: `${((activeIndex + 1) / HOW_IT_WORKS_STEPS.length) * 100}%`,
              }}
              className="h-full bg-gradient-to-r from-[#5146E5] to-[#786BFF] transition-all duration-500 ease-out"
            />
          </div>
        </div>

        {/* Interactive 5-Stage Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isActive = activeIndex === index;
            const isCompletedOrActive = index <= activeIndex;

            return (
              <Reveal key={step.number} delay={index * 65}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`group relative flex h-full w-full flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#786BFF]/60 bg-gradient-to-b from-[#191747]/90 to-[#11102B] shadow-[0_20px_60px_rgba(81,70,229,0.22)]"
                      : "border-[#786BFF]/15 bg-[#11102B]/65 hover:border-[#786BFF]/35 hover:bg-[#11102B]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] transition-colors ${
                          isCompletedOrActive
                            ? "text-[#786BFF]"
                            : "text-[#A6A5C4]/70"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? "scale-110 bg-[#786BFF] shadow-[0_0_14px_#786BFF]"
                            : isCompletedOrActive
                            ? "bg-[#5146E5]"
                            : "bg-[#191747]"
                        }`}
                      />
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#F7F7FF]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#A6A5C4] sm:text-sm">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#786BFF]/12 pt-4">
                    <p
                      className={`text-xs leading-relaxed transition-colors ${
                        isActive ? "text-[#F7F7FF]/90" : "text-[#A6A5C4]/75"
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
