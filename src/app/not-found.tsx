"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Film } from "lucide-react";
import KineticGrid from "@/components/ui/kinetic-grid";
import { Magnetic } from "@/components/MotionPrimitives";

export default function NotFound() {
  const [takeNumber, setTakeNumber] = useState(1);

  return (
    <section className="on-dark relative overflow-hidden">
      <KineticGrid
        globalColor="monochrome"
        className="flex min-h-[88vh] items-center justify-center px-6 pt-28 pb-20"
      >
        <div className="relative z-10 mx-auto max-w-2xl border border-[var(--rule-dark)] bg-[var(--bg-obsidian-soft)]/95 shadow-[10px_10px_0px_rgba(226,184,66,0.18)] backdrop-blur-sm">
          <div className="airmail-stripe h-1.5 w-full" />

          <div className="p-10 text-center sm:p-14">
            <button
              type="button"
              onClick={() => setTakeNumber((t) => t + 1)}
              className="group inline-flex items-center gap-2 border border-[var(--rule-dark)] bg-[var(--bg-obsidian)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)] transition-transform duration-200 active:scale-95"
            >
              <Film className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
              <span>Error 404 • Take 0{takeNumber}</span>
            </button>

            <p className="mt-6 font-[family-name:var(--font-display)] text-7xl font-bold tracking-tight text-[var(--text-light)] transition-transform duration-300 hover:scale-105 sm:text-8xl">
              404
            </p>

            <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-light)] sm:text-4xl">
              This frame didn&apos;t make the{" "}
              <span className="font-semibold italic text-[var(--accent-gold)]">
                final cut.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[var(--text-light-muted)] sm:text-base">
              The page you&apos;re looking for may have moved, been archived, or
              never existed. Click anywhere on the grid to ripple, or jump back
              below.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.2}>
                <Link
                  href="/"
                  className="cta-wipe inline-flex items-center gap-2 rounded-[2px] bg-[var(--accent-gold)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors [--cta-wipe-bg:var(--text-light)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Home</span>
                </Link>
              </Magnetic>

              <Link
                href="/contact"
                className="editorial-link gap-2 border border-[var(--text-light)]/25 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-light)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </KineticGrid>
    </section>
  );
}
