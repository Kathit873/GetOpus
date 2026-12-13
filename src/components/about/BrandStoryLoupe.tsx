"use client";

import React, { useRef, useState } from "react";
import { Search } from "lucide-react";

interface BrandStoryLoupeProps {
  story: string;
}

export function BrandStoryLoupe({ story }: BrandStoryLoupeProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <article
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      data-cursor="preview"
      data-cursor-label="LOUPE"
      className="relative overflow-hidden border border-[var(--ink-dark)]/20 bg-[var(--bg-cream-deep)]/75 p-8 transition-shadow duration-300 hover:shadow-[8px_8px_0px_var(--ink-dark)] sm:p-10"
    >
      <div className="airmail-stripe absolute inset-x-0 top-0 h-1.5" />

      <div className="grid items-center gap-8 pt-2 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 border border-[var(--ink-dark)]/20 px-3 py-1">
            <Search className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Brand Story — Hover to Inspect with Loupe
            </span>
          </div>
          <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ink-dark)] sm:text-3xl">
            Craft inspected at diamond-level{" "}
            <span className="font-semibold italic text-[var(--accent-terracotta)]">
              precision.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {story}
          </p>
        </div>

        <div className="flex justify-start lg:col-span-4 lg:justify-end">
          <div className="border border-[var(--ink-dark)]/20 bg-[var(--bg-cream)] p-6 text-left transition-transform duration-300 hover:-rotate-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
              Latin Root
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-4xl font-bold italic text-[var(--ink-dark)]">
              Opus
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
              &ldquo;A work or piece of art&rdquo; — evaluated through detail,
              care, and lasting craft.
            </p>
          </div>
        </div>
      </div>

      {pos.active && (
        <div
          aria-hidden="true"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          className="pointer-events-none absolute z-20 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[var(--ink-dark)] bg-[var(--bg-cream)]/90 p-2 text-center shadow-xl backdrop-blur-sm md:flex"
        >
          <Search className="h-4 w-4 text-[var(--accent-terracotta)]" />
          <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--ink-dark)]">
            Detail First
          </span>
        </div>
      )}
    </article>
  );
}
