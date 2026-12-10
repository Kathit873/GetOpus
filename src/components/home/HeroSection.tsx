"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Check, Layers, Search } from "lucide-react";
import { ParallaxLayer } from "@/components/Reveal";
import { DrawRule, Magnetic, WordReveal } from "@/components/MotionPrimitives";

const BRIEF_SCOPES = {
  video: {
    label: "Video Editing",
    items: [
      {
        title: "YouTube Video Editing (Long-Form)",
        note: "Cuts, pacing, colour, audio & motion graphics",
      },
      {
        title: "Instagram Reels (Short-Form Video)",
        note: "Scroll-stopping hooks, captions & SFX sync",
      },
      {
        title: "Colour, Audio & Subtitles Included",
        note: "Consistent broadcast-ready polish every export",
      },
    ],
  },
  design: {
    label: "Social Design",
    items: [
      {
        title: "Multi-Slide Carousel Posts",
        note: "Educational & product storytelling decks",
      },
      {
        title: "Campaign Instagram Stories",
        note: "Launch announcements, offers & safe zones",
      },
      {
        title: "Brand-Aligned Static Posts",
        note: "Crisp single-frame feed creatives",
      },
    ],
  },
} as const;

type DossierMode = "brief" | "spread" | "loupe";

export function HeroSection() {
  const [activeScope, setActiveScope] = useState<"video" | "design">("video");
  const [dossierMode, setDossierMode] = useState<DossierMode>("brief");
  const [stampKey, setStampKey] = useState(0);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const dossierRef = useRef<HTMLDivElement | null>(null);

  const handleDossierMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = dossierRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rx = ((50 - yPct) / 50) * 3.5;
      const ry = ((xPct - 50) / 50) * 4.5;
      setTilt({ rx, ry });
    }

    if (dossierMode === "loupe") {
      setLoupePos({ x: xPct, y: yPct, active: true });
    }
  };

  const handleDossierLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setLoupePos((prev) => ({ ...prev, active: false }));
  };

  const isSpread = dossierMode === "spread";
  const isLoupe = dossierMode === "loupe";

  return (
    <section className="on-dark relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--bg-obsidian)] pt-28 pb-20 transition-colors duration-300 lg:pt-32 lg:pb-24">
      {/* Full-bleed atmospheric studio photography */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-studio.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-obsidian)] via-[var(--bg-obsidian)]/88 to-[var(--bg-obsidian)]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-obsidian)] via-transparent to-[var(--bg-obsidian)]/70" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-7">
          <p className="animate-page-enter text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
            Your On-Demand Creative Partner
          </p>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-light)] sm:text-5xl lg:text-[3.9rem]">
            <WordReveal text="Need creative work done?" />
            <span className="block">
              <WordReveal
                text="We've got you covered."
                delay={220}
                highlightWords={["We've", "got", "you", "covered."]}
                highlightClassName="font-semibold italic text-[var(--accent-gold)]"
              />
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-light-muted)] sm:text-lg">
            We help businesses with video editing, social media designs and
            other creative work. We find the right people and manage the work
            from start to finish.
          </p>

          <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-light)]/85">
            One place for all your creative needs.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Magnetic strength={0.22}>
              <Link
                href="/contact"
                className="cta-wipe inline-flex items-center gap-2.5 rounded-[2px] bg-[var(--accent-gold)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors duration-300 [--cta-wipe-bg:var(--text-light)]"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>

            <a
              href="#services"
              className="editorial-link group gap-2 pb-1 text-sm font-medium text-[var(--text-light)] transition-colors hover:text-[var(--accent-gold)]"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          <DrawRule className="mt-12 max-w-xl" delay={300} />

          {/* Interactive Pillars */}
          <div className="mt-7 grid max-w-xl grid-cols-3 gap-6">
            {[
              { code: "01 / Contact", label: "Single Point of Contact" },
              { code: "02 / Workflow", label: "End-to-End Managed" },
              { code: "03 / Standard", label: "Brief-Checked Quality" },
            ].map((item) => (
              <div
                key={item.code}
                className="group transition-transform duration-200 hover:-translate-y-0.5"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)] transition-transform duration-200 group-hover:translate-x-0.5">
                  {item.code}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-light)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Tactile Stacked Paper Production Dossier with 3D tilt + Peekaboo Tab */}
        <div className="lg:col-span-5">
          <ParallaxLayer speed={-0.025}>
            <div className="group/dossier relative pt-6 sm:px-3">
              {/* Peekaboo Bookmark Tab sticking out from top-right */}
              <button
                type="button"
                onClick={() =>
                  setDossierMode((m) =>
                    m === "brief" ? "spread" : m === "spread" ? "loupe" : "brief"
                  )
                }
                className="absolute right-8 top-1 z-0 flex items-center gap-1.5 border border-[#171715]/25 bg-[var(--accent-gold)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-all duration-300 group-hover/dossier:-translate-y-3 group-hover/dossier:rotate-2"
              >
                <span>
                  {isSpread
                    ? "Try Loupe →"
                    : isLoupe
                    ? "Back to Brief →"
                    : "Peek Inside →"}
                </span>
              </button>

              {/* Underlying Sheet 2 */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-2 top-8 border border-[#171715]/25 bg-[var(--bg-cream-deep)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isSpread
                    ? "-translate-x-6 -translate-y-5 -rotate-3 shadow-lg"
                    : "-translate-x-1.5 translate-y-1.5 -rotate-1 group-hover/dossier:-translate-x-3 group-hover/dossier:-rotate-2"
                }`}
              >
                <div className="airmail-stripe h-1.5 w-full opacity-80" />
                {isSpread && (
                  <p className="px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-dark)]">
                    Sheet 02 — Vetted Talent Match
                  </p>
                )}
              </div>

              {/* Underlying Sheet 3 */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-2 top-8 border border-[#171715]/25 bg-[#dfd0b8] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isSpread
                    ? "translate-x-6 -translate-y-3 rotate-3 shadow-lg"
                    : "translate-x-2 translate-y-2.5 rotate-1 group-hover/dossier:translate-x-3.5 group-hover/dossier:rotate-2"
                }`}
              >
                {isSpread && (
                  <p className="px-4 py-2 text-right text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
                    Sheet 03 — Quality Assurance
                  </p>
                )}
              </div>

              {/* Main Interactive Paper Dossier with live 3D perspective */}
              <div
                ref={dossierRef}
                onMouseMove={handleDossierMove}
                onMouseLeave={handleDossierLeave}
                data-cursor="preview"
                data-cursor-label={isLoupe ? "LOUPE" : "INSPECT"}
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${
                    isSpread ? "translateY(10px)" : ""
                  }`,
                }}
                className="relative z-10 border border-[#171715]/25 bg-[var(--bg-cream)] text-[var(--ink-dark)] shadow-[10px_10px_0px_rgba(226,184,66,0.22)] transition-transform duration-200 ease-out"
              >
                <div className="airmail-stripe h-1.5 w-full" />

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule-light)] pb-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
                        Creative Brief Desk
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-dark)]">
                        What we handle for you
                      </p>
                    </div>

                    <div
                      role="group"
                      aria-label="Inspect brief folder"
                      className="inline-flex border border-[#171715]/20 bg-[var(--bg-cream-deep)] p-0.5"
                    >
                      {(
                        [
                          { id: "brief", label: "Brief", icon: Check },
                          { id: "spread", label: "Spread", icon: Layers },
                          { id: "loupe", label: "Loupe", icon: Search },
                        ] as const
                      ).map((tab) => {
                        const Icon = tab.icon;
                        const active = dossierMode === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setDossierMode(tab.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                              active
                                ? "bg-[var(--ink-dark)] text-[var(--bg-cream)]"
                                : "text-[var(--ink-muted)] hover:text-[var(--ink-dark)]"
                            }`}
                          >
                            <Icon className="h-3 w-3" />
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Scope Tabs */}
                  <div className="mt-5 grid grid-cols-2 border border-[#171715]/18 bg-[var(--bg-cream-deep)]">
                    <button
                      type="button"
                      onClick={() => setActiveScope("video")}
                      className={`py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                        activeScope === "video"
                          ? "bg-[var(--ink-dark)] text-[var(--bg-cream)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-dark)]"
                      }`}
                    >
                      Video Editing
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScope("design")}
                      className={`py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                        activeScope === "design"
                          ? "bg-[var(--ink-dark)] text-[var(--bg-cream)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-dark)]"
                      }`}
                    >
                      Social Design
                    </button>
                  </div>

                  <ul className="mt-5 divide-y divide-[var(--rule-light)]">
                    {BRIEF_SCOPES[activeScope].items.map((item) => (
                      <li
                        key={item.title}
                        className="group flex items-start justify-between gap-3 py-3 transition-all duration-200 hover:bg-[var(--bg-cream-deep)]/50 hover:px-2"
                      >
                        <div className="flex items-start gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-terracotta)] transition-transform duration-200 group-hover:scale-125" />
                          <div>
                            <span className="block text-sm font-semibold text-[var(--ink-dark)]">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-[var(--ink-muted)]">
                              {item.note}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--rule-light)] pt-4">
                    <button
                      key={stampKey}
                      type="button"
                      onClick={() => setStampKey((k) => k + 1)}
                      title="Click to stamp QA approval"
                      className="animate-stamp-press inline-flex items-center gap-1.5 border-2 border-[var(--accent-terracotta)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent-terracotta)] transition-colors hover:bg-[var(--accent-terracotta)] hover:text-[var(--bg-cream)]"
                    >
                      QA CHECKED • OPUS
                    </button>

                    <Link
                      href="/contact"
                      className="editorial-link gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors hover:text-[var(--accent-terracotta)]"
                    >
                      <span>Start Brief</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {isLoupe && (
                    <p className="mt-3 text-[11px] font-medium text-[var(--accent-terracotta)]">
                      Move your cursor over this card to inspect micro-details with the Diamond Loupe.
                    </p>
                  )}
                </div>

                {isLoupe && loupePos.active && (
                  <div
                    aria-hidden="true"
                    style={{
                      left: `${loupePos.x}%`,
                      top: `${loupePos.y}%`,
                    }}
                    className="pointer-events-none absolute z-20 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[var(--ink-dark)] bg-[var(--bg-cream)]/92 p-3 text-center shadow-2xl backdrop-blur-sm"
                  >
                    <Search className="h-4 w-4 text-[var(--accent-terracotta)]" />
                    <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--ink-dark)]">
                      Loupe Check
                    </span>
                    <span className="mt-0.5 text-[9px] leading-tight text-[var(--ink-muted)]">
                      Audio, cuts &amp; brief verified
                    </span>
                  </div>
                )}
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
