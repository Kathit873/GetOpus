"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Pause,
  Play,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/config/site";
import { Reveal } from "@/components/Reveal";

const CATEGORIES: PortfolioCategory[] = [
  "All",
  "YouTube editing",
  "Reels",
  "Carousel posts",
  "Stories",
  "Static posts",
];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(24);

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter(
          (item) => item.serviceCategory === activeCategory
        );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
        setIsPlaying(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedItem || !isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 120);
    return () => window.clearInterval(timer);
  }, [selectedItem, isPlaying]);

  const openPreview = (item: PortfolioItem) => {
    setSelectedItem(item);
    setProgress(18);
    setIsPlaying(true);
  };

  const closePreview = () => {
    setSelectedItem(null);
    setIsPlaying(false);
  };

  const activeBeatIndex = selectedItem
    ? Math.min(
        selectedItem.timelineBeats.length - 1,
        Math.floor((progress / 100) * selectedItem.timelineBeats.length)
      )
    : 0;

  return (
    <section
      id="our-work"
      className="relative border-t border-[#786BFF]/12 bg-[#11102B] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-[#5146E5]/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                Our Work • Sample Showcase
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F7F7FF] sm:text-4xl lg:text-5xl">
                Built to earn{" "}
                <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                  second looks.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A6A5C4] sm:text-base">
              Curated studio and self-initiated samples grouped by service—each
              clearly labeled to demonstrate real craft, pacing, and visual
              standards.
            </p>
          </div>
        </Reveal>

        {/* Service Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter sample work by service category"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isSelected
                    ? "border-[#786BFF] bg-[#5146E5] text-[#F7F7FF] shadow-[0_0_24px_rgba(81,70,229,0.4)]"
                    : "border-[#786BFF]/20 bg-[#0B0A1F]/80 text-[#A6A5C4] hover:border-[#786BFF]/50 hover:text-[#F7F7FF]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Sample Work Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 65}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#786BFF]/18 bg-[#0B0A1F] transition-all duration-500 hover:border-[#786BFF]/55 hover:shadow-[0_24px_80px_rgba(81,70,229,0.2)]">
                <button
                  type="button"
                  data-cursor="preview"
                  data-cursor-label="INSPECT"
                  onClick={() => openPreview(item)}
                  aria-label={`Preview ${item.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden text-left focus-visible:outline-none"
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.serviceCategory}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A1F] via-[#0B0A1F]/25 to-transparent" />

                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#F7F7FF]/20 bg-[#0B0A1F]/75 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#F7F7FF] backdrop-blur-md">
                      {item.sampleBadge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#786BFF]/30 bg-[#191747]/80 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] text-[#A6A5C4] backdrop-blur-md">
                      <Clock className="h-3 w-3 text-[#786BFF]" />
                      {item.duration}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F7F7FF]/30 bg-[#5146E5]/85 text-[#F7F7FF] shadow-[0_0_28px_rgba(81,70,229,0.6)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#786BFF]">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#786BFF]">
                        {item.serviceCategory}
                      </p>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#A6A5C4]/80">
                        {item.formatLabel}
                      </span>
                    </div>

                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F7FF]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A6A5C4]">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#786BFF]/12 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.deliverables.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#191747]/70 px-2.5 py-1 text-[11px] font-medium text-[#A6A5C4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openPreview(item)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F7FF] transition-colors hover:text-[#786BFF]"
                    >
                      <span>View Sample Breakdown</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Sample Breakdown Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050414]/85 p-4 backdrop-blur-xl sm:p-6"
          onClick={closePreview}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#786BFF]/30 bg-[#11102B] shadow-[0_32px_100px_rgba(4,3,18,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#786BFF]/15 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#786BFF]" />
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A6A5C4]">
                  {selectedItem.sampleBadge} • {selectedItem.formatLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={closePreview}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#786BFF]/25 bg-[#0B0A1F] text-[#A6A5C4] transition-colors hover:border-[#786BFF] hover:text-[#F7F7FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#786BFF]/20 bg-[#0B0A1F]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 850px"
                  className={`object-cover transition-transform duration-1000 ${
                    isPlaying ? "scale-[1.03]" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A1F]/90 via-[#0B0A1F]/20 to-transparent" />

                <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="rounded-xl border border-[#786BFF]/30 bg-[#0B0A1F]/80 px-4 py-2.5 backdrop-blur-md">
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#786BFF]">
                      Sequence Beat •{" "}
                      {selectedItem.timelineBeats[activeBeatIndex]?.time}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F7F7FF]">
                      {selectedItem.timelineBeats[activeBeatIndex]?.label}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-[#5146E5] px-4 py-2 text-xs font-semibold text-[#F7F7FF] shadow-[0_0_24px_rgba(81,70,229,0.5)] transition-colors hover:bg-[#786BFF]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause Preview</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Play Sequence</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#786BFF]/15 bg-[#0B0A1F]/80 p-4">
                <div className="flex items-center justify-between text-xs text-[#A6A5C4]">
                  <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px]">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#786BFF]" />
                    Interactive Sample Breakdown
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#786BFF]">
                    {progress}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  aria-label="Scrub sample sequence"
                  onChange={(e) => {
                    setProgress(Number(e.target.value));
                    setIsPlaying(false);
                  }}
                  className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#191747] accent-[#786BFF]"
                />
                <div className="mt-3 grid gap-2 sm:grid-cols-4">
                  {selectedItem.timelineBeats.map((beat, i) => (
                    <button
                      key={beat.time}
                      type="button"
                      onClick={() => {
                        setProgress(
                          Math.round(
                            ((i + 0.2) / selectedItem.timelineBeats.length) *
                              100
                          )
                        );
                        setIsPlaying(false);
                      }}
                      className={`rounded-xl border p-2.5 text-left transition-all ${
                        activeBeatIndex === i
                          ? "border-[#786BFF]/60 bg-[#191747]"
                          : "border-[#786BFF]/12 bg-[#11102B] hover:border-[#786BFF]/35"
                      }`}
                    >
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#786BFF]">
                        {beat.time}
                      </span>
                      <p className="mt-1 text-xs font-medium text-[#F7F7FF]">
                        {beat.label}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#786BFF]">
                    {selectedItem.serviceCategory} • {selectedItem.sampleBadge}
                  </p>
                  <h3
                    id="portfolio-modal-title"
                    className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F7F7FF]"
                  >
                    {selectedItem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6A5C4]">
                    {selectedItem.creativeApproach}
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#786BFF]/15 bg-[#0B0A1F]/70 p-4 sm:col-span-4">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#A6A5C4]">
                      Deliverables Demonstrated
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {selectedItem.deliverables.map((tag) => (
                        <li
                          key={tag}
                          className="text-xs font-medium text-[#F7F7FF]"
                        >
                          • {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?service=${encodeURIComponent(selectedItem.serviceCategory)}`}
                    onClick={closePreview}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5146E5] px-4 py-2.5 text-xs font-semibold text-[#F7F7FF] transition-colors hover:bg-[#786BFF]"
                  >
                    <span>Get a Quote for Similar</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
