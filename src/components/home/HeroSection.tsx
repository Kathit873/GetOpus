"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Film,
  Layers,
  Play,
  Sliders,
  Sparkles,
} from "lucide-react";
import { ParallaxLayer } from "@/components/Reveal";

export function HeroSection() {
  const [activeTrack, setActiveTrack] = useState<string>("V1");

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0B0A1F] pt-24 pb-20 lg:pt-28 lg:pb-24">
      {/* Background grid & calibrated ambient indigo glows */}
      <div className="studio-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#5146E5]/18 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-[#786BFF]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Editorial Copy Column */}
        <div className="animate-page-enter lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#786BFF]/25 bg-[#191747]/65 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#786BFF] shadow-[0_0_10px_#786BFF]" />
            <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#A6A5C4]">
              Your On-Demand Creative Partner
            </span>
          </div>

          <h1 className="mt-7 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.04] tracking-tight text-[#F7F7FF] sm:text-5xl lg:text-[3.9rem]">
            Need creative work done?{" "}
            <span className="block font-[family-name:var(--font-serif-accent)] text-[1.1em] font-normal italic text-[#786BFF]">
              We&apos;ve got you covered.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A6A5C4] sm:text-lg">
            We help businesses with video editing, social media designs and
            other creative work. We find the right people and manage the work
            from start to finish.
          </p>

          <p className="mt-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#F7F7FF]/90">
            One place for all your creative needs.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#5146E5] px-7 py-3.5 text-sm font-semibold text-[#F7F7FF] shadow-[0_0_32px_rgba(81,70,229,0.45)] transition-all duration-300 hover:bg-[#786BFF] hover:shadow-[0_0_40px_rgba(120,107,255,0.6)]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full border border-[#786BFF]/30 bg-[#11102B]/80 px-6 py-3.5 text-sm font-medium text-[#F7F7FF] transition-all duration-300 hover:border-[#786BFF]/70 hover:bg-[#191747]/80"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="h-4 w-4 text-[#786BFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          {/* Managed Service Pillars Strip */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-[#786BFF]/15 pt-7">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#786BFF]">
                Point of Contact
              </p>
              <p className="mt-1 text-sm font-medium text-[#F7F7FF]">
                Single Managed Team
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#786BFF]">
                Deliverables
              </p>
              <p className="mt-1 text-sm font-medium text-[#F7F7FF]">
                Video &amp; Social Design
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#786BFF]">
                Assurance
              </p>
              <p className="mt-1 text-sm font-medium text-[#F7F7FF]">
                Brief-Checked Quality
              </p>
            </div>
          </div>
        </div>

        {/* Creative Studio Composition Column */}
        <div className="relative lg:col-span-6">
          <ParallaxLayer speed={-0.04} className="relative mx-auto max-w-xl">
            {/* Main Cinema Canvas Frame */}
            <div className="relative overflow-hidden rounded-3xl border border-[#786BFF]/25 bg-[#11102B] p-2.5 shadow-[0_32px_90px_rgba(4,3,18,0.85)]">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-[#0B0A1F]">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="GetOpus dark indigo glass prism and precision diamond-inspired studio visual"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A1F]/85 via-transparent to-[#0B0A1F]/30" />

                {/* Top Managed Workflow HUD */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#F7F7FF]/15 bg-[#0B0A1F]/70 px-3 py-1 backdrop-blur-md">
                    <CheckCircle2 className="h-3 w-3 text-[#786BFF]" />
                    <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[#F7F7FF]">
                      MANAGED DELIVERY • QA VERIFIED
                    </span>
                  </div>
                  <span className="rounded-full border border-[#786BFF]/30 bg-[#191747]/80 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] text-[#A6A5C4] backdrop-blur-md">
                    START → FINISH
                  </span>
                </div>

                {/* Bottom Caption Bar inside Frame */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#786BFF]">
                      You Tell Us What You Need
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F7F7FF]">
                      We match the talent and handle delivery.
                    </p>
                  </div>
                  <a
                    href="#how-it-works"
                    data-cursor="preview"
                    data-cursor-label="PROCESS"
                    aria-label="Jump to how GetOpus works"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F7F7FF]/20 bg-[#5146E5]/90 text-[#F7F7FF] shadow-[0_0_24px_rgba(81,70,229,0.55)] transition-transform duration-300 hover:scale-105 hover:bg-[#786BFF]"
                  >
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </a>
                </div>
              </div>
            </div>

            {/* Floating 9:16 Vertical Frame Card (Top Right) */}
            <div className="animate-float-slow absolute -right-3 -top-6 hidden w-44 overflow-hidden rounded-2xl border border-[#786BFF]/30 bg-[#11102B]/95 p-2 shadow-[0_24px_60px_rgba(6,5,22,0.85)] backdrop-blur-xl sm:block">
              <div className="relative aspect-[9/12] overflow-hidden rounded-xl bg-[#191747]">
                <Image
                  src="/images/portfolio-shortform.jpg"
                  alt="Instagram Reels and Stories vertical creative preview"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A1F]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-2.5 bottom-2.5">
                  <span className="inline-flex items-center gap-1 rounded bg-[#5146E5]/85 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-wider text-[#F7F7FF]">
                    <Sparkles className="h-2.5 w-2.5" /> Reels &amp; Stories
                  </span>
                  <p className="mt-1 text-[11px] font-medium leading-tight text-[#F7F7FF]">
                    Platform-Ready Cuts &amp; Designs
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Interactive Managed Production Timeline Card */}
            <div className="animate-float-delayed mt-4 rounded-2xl border border-[#786BFF]/25 bg-[#11102B]/95 p-4 shadow-[0_24px_60px_rgba(5,4,18,0.8)] backdrop-blur-xl sm:-mt-10 sm:ml-4 sm:max-w-sm">
              <div className="flex items-center justify-between border-b border-[#786BFF]/15 pb-2.5">
                <div className="flex items-center gap-2">
                  <Sliders className="h-3.5 w-3.5 text-[#786BFF]" />
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#F7F7FF]">
                    Managed Workflow
                  </span>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#786BFF]">
                  {activeTrack} TRACK
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {[
                  {
                    id: "V1",
                    label: "Video Editing",
                    icon: Film,
                    segments: [
                      { left: "4%", width: "38%", accent: true },
                      { left: "45%", width: "50%", accent: false },
                    ],
                  },
                  {
                    id: "DS",
                    label: "Social Design",
                    icon: Layers,
                    segments: [
                      { left: "0%", width: "28%", accent: true },
                      { left: "34%", width: "32%", accent: true },
                      { left: "70%", width: "24%", accent: false },
                    ],
                  },
                ].map((track) => {
                  const Icon = track.icon;
                  const selected = activeTrack === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setActiveTrack(track.id)}
                      className={`flex w-full items-center gap-3 rounded-lg border px-2.5 py-1.5 text-left transition-all ${
                        selected
                          ? "border-[#786BFF]/50 bg-[#191747]/80"
                          : "border-[#786BFF]/10 bg-[#0B0A1F]/70 hover:border-[#786BFF]/30"
                      }`}
                    >
                      <span className="flex w-24 shrink-0 items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] text-[#A6A5C4]">
                        <Icon className="h-3 w-3 text-[#786BFF]" />
                        {track.label}
                      </span>
                      <span className="relative h-3 flex-1 overflow-hidden rounded bg-[#0B0A1F]">
                        {track.segments.map((seg, i) => (
                          <span
                            key={i}
                            style={{ left: seg.left, width: seg.width }}
                            className={`absolute inset-y-0.5 rounded-sm ${
                              seg.accent
                                ? "bg-gradient-to-r from-[#5146E5] to-[#786BFF]"
                                : "border border-[#786BFF]/30 bg-[#191747]"
                            }`}
                          />
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
