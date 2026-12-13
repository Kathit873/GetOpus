"use client";

import React, { useEffect, useState } from "react";
import { Palette, X } from "lucide-react";

interface StudioTheme {
  id: string;
  name: string;
  vars: {
    "--bg-obsidian": string;
    "--bg-obsidian-soft": string;
    "--bg-cream": string;
    "--bg-cream-deep": string;
    "--ink-dark": string;
    "--ink-muted": string;
    "--text-light": string;
    "--text-light-muted": string;
    "--accent-gold": string;
    "--accent-terracotta": string;
  };
  swatches: [string, string, string];
}

const STUDIO_THEMES: StudioTheme[] = [
  {
    id: "getopus",
    name: "GetOpus",
    vars: {
      "--bg-obsidian": "#0f0a3a",
      "--bg-obsidian-soft": "#181154",
      "--bg-cream": "#d8d2c7",
      "--bg-cream-deep": "#ccc4b7",
      "--ink-dark": "#0f0a3a",
      "--ink-muted": "#39345e",
      "--text-light": "#d8d2c7",
      "--text-light-muted": "#b5aec4",
      "--accent-gold": "#ff6240",
      "--accent-terracotta": "#ff6240",
    },
    swatches: ["#0f0a3a", "#ff6240", "#d8d2c7"],
  },
  {
    id: "atelier",
    name: "Atelier Brass",
    vars: {
      "--bg-obsidian": "#0d0c14",
      "--bg-obsidian-soft": "#15141f",
      "--bg-cream": "#efe5d6",
      "--bg-cream-deep": "#e4d7c3",
      "--ink-dark": "#171715",
      "--ink-muted": "#5c574f",
      "--text-light": "#f5f1e8",
      "--text-light-muted": "#a8a399",
      "--accent-gold": "#e2b842",
      "--accent-terracotta": "#ad4a3b",
    },
    swatches: ["#0d0c14", "#efe5d6", "#e2b842"],
  },
  {
    id: "saffron",
    name: "Saffron Press",
    vars: {
      "--bg-obsidian": "#12100e",
      "--bg-obsidian-soft": "#1c1815",
      "--bg-cream": "#f4ead5",
      "--bg-cream-deep": "#e8d7b8",
      "--ink-dark": "#1c1611",
      "--ink-muted": "#66594c",
      "--text-light": "#f7f1e6",
      "--text-light-muted": "#b3a799",
      "--accent-gold": "#e59a38",
      "--accent-terracotta": "#b84b2c",
    },
    swatches: ["#12100e", "#f4ead5", "#e59a38"],
  },
  {
    id: "botanical",
    name: "Botanical Ink",
    vars: {
      "--bg-obsidian": "#0b1311",
      "--bg-obsidian-soft": "#13201c",
      "--bg-cream": "#ece9df",
      "--bg-cream-deep": "#ded9ca",
      "--ink-dark": "#141a17",
      "--ink-muted": "#515c56",
      "--text-light": "#f2f0e9",
      "--text-light-muted": "#9ea8a2",
      "--accent-gold": "#b6c978",
      "--accent-terracotta": "#2f6b55",
    },
    swatches: ["#0b1311", "#ece9df", "#2f6b55"],
  },
];

export function StudioThemeDock() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("getopus");

  useEffect(() => {
    const theme = STUDIO_THEMES.find((t) => t.id === activeId);
    if (!theme) return;
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [activeId]);

  const activeTheme =
    STUDIO_THEMES.find((t) => t.id === activeId) ?? STUDIO_THEMES[0];

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="border border-[var(--ink-dark)]/25 bg-[var(--bg-cream)] p-4 text-[var(--ink-dark)] shadow-[8px_8px_0px_rgba(15,10,58,0.45)] transition-all duration-200">
          <div className="flex items-center justify-between gap-6 border-b border-[var(--rule-light)] pb-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Studio Palette
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close palette switcher"
              className="text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-dark)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 grid gap-1.5">
            {STUDIO_THEMES.map((theme) => {
              const selected = theme.id === activeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setActiveId(theme.id)}
                  className={`flex items-center justify-between gap-5 px-3 py-2 text-left text-xs font-medium transition-all ${
                    selected
                      ? "bg-[var(--ink-dark)] text-[var(--bg-cream)]"
                      : "hover:bg-[var(--bg-cream-deep)] text-[var(--ink-dark)]"
                  }`}
                >
                  <span>{theme.name}</span>
                  <span className="flex items-center gap-1">
                    {theme.swatches.map((color, i) => (
                      <span
                        key={i}
                        style={{ backgroundColor: color }}
                        className="h-2.5 w-2.5 border border-black/20"
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Switch studio palette"
          className="group flex items-center gap-2.5 border border-[var(--ink-dark)]/25 bg-[var(--bg-cream)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] shadow-[5px_5px_0px_rgba(15,10,58,0.45)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_var(--accent-gold)]"
        >
          <Palette className="h-3.5 w-3.5 text-[var(--accent-terracotta)] transition-transform duration-300 group-hover:rotate-12" />
          <span className="hidden sm:inline">{activeTheme.name}</span>
          <span className="flex items-center gap-1">
            {activeTheme.swatches.map((c, i) => (
              <span
                key={i}
                style={{ backgroundColor: c }}
                className="h-2 w-2 border border-black/20"
              />
            ))}
          </span>
        </button>
      )}
    </div>
  );
}
