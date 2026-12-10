"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Film,
  LayoutGrid,
} from "lucide-react";
import { ParallaxLayer } from "@/components/Reveal";

const SCOPE_TRACKS = {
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
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0B0A1F] pt-24 pb-20 lg:pt-28 lg:pb-24">
      {/* Subtle architectural indigo atmospheric wash (no neon grid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#191747]/55 blur-[160px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Editorial Copy Column */}
        <div className="animate-page-enter lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F7F7FF]/12 bg-[#11102B]/90 px-4 py-1.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A6A5C4]">
              Your On-Demand Creative Partner
            </span>
          </div>

          <h1 className="mt-7 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.08] tracking-tight text-[#F7F7FF] sm:text-5xl lg:text-[3.75rem]">
            Need creative work done?{" "}
            <span className="block font-[family-name:var(--font-serif-accent)] font-semibold italic text-[#786BFF]">
              We&apos;ve got you covered.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A6A5C4] sm:text-lg">
            We help businesses with video editing, social media designs and
            other creative work. We find the right people and manage the work
            from start to finish.
          </p>

          <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F7FF]/80">
            One place for all your creative needs.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#786BFF]/35 bg-[#5146E5] px-7 py-3.5 text-sm font-medium text-[#F7F7FF] transition-all duration-300 hover:bg-[#5E53F0]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full border border-[#F7F7FF]/15 bg-[#11102B]/80 px-6 py-3.5 text-sm font-medium text-[#F7F7FF] transition-all duration-300 hover:border-[#786BFF]/50 hover:bg-[#191747]/70"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="h-4 w-4 text-[#A6A5C4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#F7F7FF]" />
            </a>
          </div>

          {/* Managed Service Pillars Strip */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-[#F7F7FF]/[0.08] pt-7">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#786BFF]">
                Point of Contact
              </p>
              <p className="mt-1 text-sm font-medium text-[#F7F7FF]">
                Single Managed Team
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#786BFF]">
                Deliverables
              </p>
              <p className="mt-1 text-sm font-medium text-[#F7F7FF]">
                Video &amp; Social Design
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#786BFF]">
                Assurance
              </p>
              <p className="mt-1 text-sm font-medium text-[#F7F7FF]">
                Brief-Checked Quality
              </p>
            </div>
          </div>
        </div>

        {/* Editorial Creative Agency Showcase Column */}
        <div className="relative lg:col-span-6">
          <ParallaxLayer speed={-0.03} className="relative mx-auto max-w-xl">
            {/* Primary Editorial Studio Frame */}
            <div className="relative overflow-hidden rounded-3xl border border-[#F7F7FF]/[0.1] bg-[#11102B] p-2.5 shadow-[0_30px_80px_rgba(4,3,16,0.75)]">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-[#0B0A1F]">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="GetOpus creative direction desk with cinema optics, colour swatches, and editorial storyboards"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A1F]/85 via-[#0B0A1F]/15 to-transparent" />

                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A6A5C4]">
                      End-to-End Coordination
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-[#F7F7FF]">
                      Right talent, managed workflow, checked output.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    data-cursor="preview"
                    data-cursor-label="BRIEF"
                    aria-label="Start a creative brief"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F7F7FF]/20 bg-[#0B0A1F]/75 text-[#F7F7FF] backdrop-blur-md transition-colors hover:border-[#786BFF] hover:bg-[#5146E5]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Clean Editorial Scope Switcher Card */}
            <div className="animate-float-slow mt-5 rounded-2xl border border-[#F7F7FF]/[0.1] bg-[#11102B]/95 p-5 shadow-[0_20px_50px_rgba(4,3,16,0.7)] backdrop-blur-xl sm:-mt-10 sm:ml-6 sm:max-w-md">
              <div className="flex items-center justify-between gap-3 border-b border-[#F7F7FF]/[0.08] pb-3">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#A6A5C4]">
                  Managed Capabilities
                </span>

                <div className="inline-flex rounded-full border border-[#F7F7FF]/[0.08] bg-[#0B0A1F] p-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveScope("video")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                      activeScope === "video"
                        ? "bg-[#191747] text-[#F7F7FF]"
                        : "text-[#A6A5C4] hover:text-[#F7F7FF]"
                    }`}
                  >
                    <Film className="h-3 w-3 text-[#786BFF]" />
                    <span>Video</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveScope("design")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                      activeScope === "design"
                        ? "bg-[#191747] text-[#F7F7FF]"
                        : "text-[#A6A5C4] hover:text-[#F7F7FF]"
                    }`}
                  >
                    <LayoutGrid className="h-3 w-3 text-[#786BFF]" />
                    <span>Design</span>
                  </button>
                </div>
              </div>

              <ul className="mt-3.5 space-y-2">
                {SCOPE_TRACKS[activeScope].items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs font-medium text-[#F7F7FF]/90"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#191747] text-[#786BFF]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
