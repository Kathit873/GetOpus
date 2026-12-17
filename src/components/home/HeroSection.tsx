"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import KineticGrid from "@/components/ui/kinetic-grid";
import { ParallaxLayer } from "@/components/Reveal";
import { Magnetic, WordReveal } from "@/components/MotionPrimitives";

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

export function HeroSection() {
  const [activeScope, setActiveScope] = useState<"video" | "design">("video");
  const [stampKey, setStampKey] = useState(0);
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
  };

  const handleDossierLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section className="on-dark relative overflow-hidden">
      <KineticGrid
        globalColor="brand"
        className="flex min-h-[100svh] items-center pt-28 pb-20 lg:pt-32 lg:pb-24"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F0A3A]/70 via-transparent to-[#0F0A3A]/90" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-7">
          <p className="animate-page-enter text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
            Your On-Demand Creative Partner
          </p>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold uppercase leading-[1.08] tracking-tight text-[var(--text-light)] sm:text-5xl lg:text-[3.45rem]">
            <WordReveal text="NEED CREATIVE WORK DONE?" />
            <span className="block">
              <WordReveal
                text="WE'VE GOT YOU COVERED."
                delay={220}
                highlightWords={["WE'VE", "GOT", "YOU", "COVERED."]}
                highlightClassName="font-semibold italic text-[var(--accent-gold)]"
              />
            </span>
          </h1>

          <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-light)]/85">
            One place for all your creative needs.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Magnetic strength={0.22}>
              <Link
                href="/contact"
                className="cta-wipe inline-flex items-center gap-2.5 rounded-[2px] bg-[var(--accent-gold)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors duration-300 [--cta-wipe-bg:var(--text-light)]"
              >
                <span>Get Started</span>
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
        </div>

        {/* Right Tactile Stacked Paper Production Dossier with 3D tilt + Peekaboo Tab */}
        <div className="lg:col-span-5">
          <ParallaxLayer speed={-0.025}>
            <div className="group/dossier relative pt-6 sm:px-3">
              {/* Peekaboo Bookmark Tab sticking out from top-right */}
              <button
                type="button"
                onClick={() =>
                  setActiveScope((s) => (s === "video" ? "design" : "video"))
                }
                className="absolute right-8 top-1 z-0 flex items-center gap-1.5 border border-[var(--ink-dark)]/25 bg-[var(--accent-gold)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-all duration-300 group-hover/dossier:-translate-y-3 group-hover/dossier:rotate-2"
              >
                <span>
                  {activeScope === "video"
                    ? "Social Design →"
                    : "Video Editing →"}
                </span>
              </button>

              {/* Underlying Sheet 2 */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 bottom-2 top-8 -translate-x-1.5 translate-y-1.5 -rotate-1 border border-[var(--ink-dark)]/25 bg-[var(--bg-cream-deep)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/dossier:-translate-x-3 group-hover/dossier:-rotate-2"
              >
                <div className="airmail-stripe h-1.5 w-full opacity-80" />
              </div>

              {/* Underlying Sheet 3 */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 bottom-2 top-8 translate-x-2 translate-y-2.5 rotate-1 border border-[var(--ink-dark)]/25 bg-[#c2baad] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/dossier:translate-x-3.5 group-hover/dossier:rotate-2"
              />

              {/* Main Interactive Paper Dossier with live 3D perspective */}
              <div
                ref={dossierRef}
                onMouseMove={handleDossierMove}
                onMouseLeave={handleDossierLeave}
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
                className="relative z-10 border border-[var(--ink-dark)]/25 bg-[var(--bg-cream)] text-[var(--ink-dark)] shadow-[10px_10px_0px_rgba(255,98,64,0.28)] transition-transform duration-200 ease-out"
              >
                <div className="airmail-stripe h-1.5 w-full" />

                <div className="p-6 sm:p-8">
                  <div className="border-b border-[var(--rule-light)] pb-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
                      Creative Brief Desk
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-dark)]">
                      What we handle for you
                    </p>
                  </div>

                  {/* Scope Tabs */}
                  <div className="mt-5 grid grid-cols-2 border border-[var(--ink-dark)]/18 bg-[var(--bg-cream-deep)]">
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
                </div>
              </div>
            </div>
          </ParallaxLayer>
        </div>
        </div>
      </KineticGrid>
    </section>
  );
}
