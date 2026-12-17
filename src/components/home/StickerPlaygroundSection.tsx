"use client";

import React, { useState } from "react";
import Image from "next/image";
import { RotateCcw, Shapes } from "lucide-react";
import { StickerFlood } from "@/components/ui/sticker-flood";
import { WordReveal } from "@/components/MotionPrimitives";

export function StickerPlaygroundSection() {
  const [look, setLook] = useState<"logos" | "shapes">("logos");
  const [pourKey, setPourKey] = useState(0);

  return (
    <section
      aria-label="Interactive Brand Playground"
      className="on-dark relative z-10 border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian-soft)] transition-colors duration-300"
    >
      {/* Editorial Control Bar (keeps mobile scroll safe outside touch-none canvas) */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-b border-[var(--rule-dark)] px-6 py-4 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
            Interactive Studio Playground
          </p>
          <span className="hidden text-xs text-[var(--text-light-muted)] sm:inline">
            Move cursor to splash / Press &amp; hold to pour
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Particle style"
            className="inline-flex border border-[var(--rule-dark)] bg-[var(--bg-obsidian)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLook("logos")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                look === "logos"
                  ? "bg-[var(--accent-gold)] text-[var(--ink-dark)]"
                  : "text-[var(--text-light-muted)] hover:text-[var(--text-light)]"
              }`}
            >
              <Image
                src="/icon-192.png"
                alt=""
                width={12}
                height={12}
                className="h-3 w-3 rounded-full object-contain"
              />
              <span>GetOpus</span>
            </button>
            <button
              type="button"
              onClick={() => setLook("shapes")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                look === "shapes"
                  ? "bg-[var(--accent-gold)] text-[var(--ink-dark)]"
                  : "text-[var(--text-light-muted)] hover:text-[var(--text-light)]"
              }`}
            >
              <Shapes className="h-3 w-3" />
              <span>Shapes</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPourKey((k) => k + 1)}
            aria-label="Replay particle pour"
            className="inline-flex items-center gap-1.5 border border-[var(--rule-dark)] bg-[var(--bg-obsidian)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-light)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Repour</span>
          </button>
        </div>
      </div>

      {/* Interactive Flood Canvas */}
      <div className="relative h-[74svh] w-full overflow-hidden bg-[var(--bg-obsidian)] sm:h-[84svh]">
        {/* Headline behind the pouring GetOpus badges */}
        <div className="pointer-events-none absolute inset-x-0 top-[14svh] z-0 flex flex-col items-center px-6 text-center sm:top-[18svh]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]/85">
            Craft Meets Play
          </p>
          <h2 className="mt-4 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-bold leading-[0.98] tracking-tight text-[var(--text-light)]/90 sm:text-6xl lg:text-7xl">
            <WordReveal
              text="Creative ideas, poured with care."
              highlightWords={["poured", "with", "care."]}
              highlightClassName="font-semibold italic text-[var(--accent-gold)]"
            />
          </h2>
          <p className="mt-4 max-w-md text-xs text-[var(--text-light-muted)] sm:text-sm">
            Swipe through the pool or press &amp; hold anywhere inside the frame
            to stream fresh GetOpus badges.
          </p>
        </div>

        <StickerFlood
          key={`${look}-${pourKey}`}
          look={look}
          fill={look === "logos" ? 0.28 : 0.26}
          size={0.08}
          color="#ff6240"
          className="relative z-10 !h-full"
        />
      </div>
    </section>
  );
}
