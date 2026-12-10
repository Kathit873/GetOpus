import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MARQUEE_PHRASES, SITE_CONFIG } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function IntroMarqueeSection() {
  const repeatedPhrases = [
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
  ];

  return (
    <section className="relative overflow-hidden border-t border-[#786BFF]/12 bg-[#11102B] pt-24 pb-20 lg:pt-28 lg:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#5146E5]/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                About GetOpus
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-tight text-[#F7F7FF] sm:text-4xl lg:text-[3.1rem]">
                Getting creative work done shouldn&apos;t be{" "}
                <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                  complicated.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-[#A6A5C4] sm:text-lg">
                Businesses often spend hours searching for video editors and
                designers, managing scattered chats, and chasing deadlines.
                GetOpus replaces that friction with one managed creative partner—
                {SITE_CONFIG.corePromise.toLowerCase()}
              </p>
              <div className="mt-5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#786BFF] transition-colors hover:text-[#F7F7FF]"
                >
                  <span>Read Our Story &amp; Model</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Scrolling Marquee */}
      <div className="marquee-wrapper relative mt-16 border-y border-[#786BFF]/15 bg-[#0B0A1F]/70 py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#11102B] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#11102B] to-transparent" />

        <div className="animate-opus-marquee items-center">
          {repeatedPhrases.map((phrase, idx) => (
            <div
              key={`${phrase}-${idx}`}
              className="flex items-center gap-8 px-4 sm:gap-12 sm:px-6"
            >
              <span
                className={`font-[family-name:var(--font-display)] text-2xl font-bold tracking-[0.08em] sm:text-4xl ${
                  idx % 2 === 0
                    ? "text-[#F7F7FF]"
                    : "text-transparent [-webkit-text-stroke:1px_rgba(166,165,196,0.5)]"
                }`}
              >
                {phrase}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rotate-45 bg-[#786BFF] shadow-[0_0_12px_rgba(120,107,255,0.8)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
