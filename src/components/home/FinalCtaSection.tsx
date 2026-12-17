import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Magnetic, WordReveal } from "@/components/MotionPrimitives";

interface FinalCtaSectionProps {
  headline?: string;
  accentWord?: string;
  description?: string;
  ctaLabel?: string;
}

export function FinalCtaSection({
  headline = "HAVE A PROJECT",
  accentWord = "IN MIND?",
  description = "Share your video editing or design goals, and let's get your creative work started.",
  ctaLabel = "Get Started",
}: FinalCtaSectionProps) {
  return (
    <section className="on-light relative z-10 border-t border-[var(--rule-light)] bg-[var(--bg-cream)] py-24 transition-colors duration-300 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="scale">
          <div className="on-dark border border-[var(--ink-dark)] bg-[var(--bg-obsidian)] shadow-[12px_12px_0px_var(--accent-terracotta)]">
            <div className="airmail-stripe h-1.5 w-full" />
            <div className="px-8 py-16 text-center sm:px-14 sm:py-24">
              <div className="mx-auto max-w-4xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  Start Your Brief
                </p>

                <h2 className="mt-5 font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[1.0] tracking-tight text-[var(--text-light)] sm:text-6xl lg:text-[4.75rem]">
                  <WordReveal text={headline} />{" "}
                  <span className="block">
                    <WordReveal
                      text={accentWord}
                      delay={160}
                      highlightWords={accentWord.split(" ")}
                      highlightClassName="font-semibold italic text-[var(--accent-gold)]"
                    />
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--text-light-muted)] sm:text-lg">
                  {description}
                </p>

                <div className="mt-10 flex justify-center">
                  <Magnetic strength={0.22}>
                    <Link
                      href="/contact"
                      className="cta-wipe inline-flex items-center gap-3 rounded-[2px] bg-[var(--accent-gold)] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-dark)] transition-colors duration-300 [--cta-wipe-bg:var(--text-light)]"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
