"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import { ParallaxLayer } from "@/components/Reveal";

const BRIEF_SCOPES = {
  video: {
    label: "Video Editing",
    items: [
      "YouTube Video Editing (Long-Form)",
      "Instagram Reels (Short-Form Video)",
      "Colour, Audio & Subtitles Included",
    ],
  },
  design: {
    label: "Social Design",
    items: [
      "Multi-Slide Carousel Posts",
      "Campaign Instagram Stories",
      "Brand-Aligned Static Posts",
    ],
  },
} as const;

export function HeroSection() {
  const [activeScope, setActiveScope] = useState<"video" | "design">("video");

  return (
    <section className="on-dark relative flex min-h-[100svh] items-center overflow-hidden bg-[#0D0C14] pt-28 pb-20 lg:pt-32 lg:pb-24">
      {/* Full-bleed atmospheric studio photography (Meteoric Boost style) */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-studio.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C14] via-[#0D0C14]/88 to-[#0D0C14]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C14] via-transparent to-[#0D0C14]/70" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-12 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left Editorial Copy */}
        <div className="animate-page-enter lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B842]">
            Your On-Demand Creative Partner
          </p>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F1E8] sm:text-5xl lg:text-[3.9rem]">
            Need creative work done?{" "}
            <span className="block font-semibold italic text-[#E2B842]">
              We&apos;ve got you covered.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A8A399] sm:text-lg">
            We help businesses with video editing, social media designs and
            other creative work. We find the right people and manage the work
            from start to finish.
          </p>

          <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F1E8]/85">
            One place for all your creative needs.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="cta-wipe inline-flex items-center gap-2.5 rounded-[2px] bg-[#E2B842] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171715] transition-colors duration-300 [--cta-wipe-bg:#F5F1E8]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <a
              href="#services"
              className="group inline-flex items-center gap-2 border-b border-[#F5F1E8]/30 pb-1 text-sm font-medium text-[#F5F1E8] transition-colors hover:border-[#E2B842] hover:text-[#E2B842]"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          {/* Hairline Bottom Pillars */}
          <div className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-[#F5F1E8]/15 pt-7">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
                01 / Contact
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F5F1E8]">
                Single Point of Contact
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
                02 / Workflow
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F5F1E8]">
                End-to-End Managed
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
                03 / Standard
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F5F1E8]">
                Brief-Checked Quality
              </p>
            </div>
          </div>
        </div>

        {/* Right Tactile Paper Brief Card (Madhur Virli inspired paper card on dark obsidian) */}
        <div className="lg:col-span-5">
          <ParallaxLayer speed={-0.02}>
            <div
              data-cursor="preview"
              data-cursor-label="BRIEF"
              className="border border-[#171715]/20 bg-[#EFE5D6] p-7 text-[#171715] shadow-[10px_10px_0px_rgba(226,184,66,0.22)] sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#171715]/15 pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AD4A3B]">
                    Creative Brief Desk
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#171715]">
                    What we handle for you
                  </p>
                </div>
                <span className="border border-[#171715]/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]">
                  Managed
                </span>
              </div>

              {/* Clean Paper Tabs */}
              <div className="mt-5 grid grid-cols-2 border border-[#171715]/18 bg-[#E4D7C3]">
                <button
                  type="button"
                  onClick={() => setActiveScope("video")}
                  className={`py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    activeScope === "video"
                      ? "bg-[#171715] text-[#EFE5D6]"
                      : "text-[#5C574F] hover:text-[#171715]"
                  }`}
                >
                  Video Editing
                </button>
                <button
                  type="button"
                  onClick={() => setActiveScope("design")}
                  className={`py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    activeScope === "design"
                      ? "bg-[#171715] text-[#EFE5D6]"
                      : "text-[#5C574F] hover:text-[#171715]"
                  }`}
                >
                  Social Design
                </button>
              </div>

              <ul className="mt-5 divide-y divide-[#171715]/12">
                {BRIEF_SCOPES[activeScope].items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-3 text-sm font-medium text-[#171715]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#AD4A3B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between border-t border-[#171715]/15 pt-4">
                <span className="text-xs text-[#5C574F]">
                  One-time or ongoing support
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171715] transition-colors hover:text-[#AD4A3B]"
                >
                  <span>Start Brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
