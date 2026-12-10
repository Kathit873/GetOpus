import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Film } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#0B0A1F] px-6 pt-28 pb-20">
      <div className="studio-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5146E5]/20 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-[#786BFF]/30 bg-[#191747]/70 px-4 py-1.5 backdrop-blur-md">
          <Film className="h-3.5 w-3.5 text-[#786BFF]" />
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#A6A5C4]">
            Timecode Missing • Error 404
          </span>
        </div>

        <p className="mt-8 font-[family-name:var(--font-display)] text-7xl font-bold tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(120,107,255,0.75)] sm:text-8xl">
          404
        </p>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F7F7FF] sm:text-4xl">
          This frame didn&apos;t make the{" "}
          <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
            final cut.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#A6A5C4] sm:text-base">
          The page you&apos;re looking for may have moved, been archived, or
          never existed on this timeline. Let&apos;s bring you back to the main
          stage.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#5146E5] px-7 py-3.5 text-sm font-semibold text-[#F7F7FF] shadow-[0_0_28px_rgba(81,70,229,0.45)] transition-all hover:bg-[#786BFF]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#786BFF]/30 bg-[#11102B] px-6 py-3.5 text-sm font-medium text-[#F7F7FF] transition-colors hover:border-[#786BFF]/70 hover:bg-[#191747]"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4 text-[#786BFF]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
