import React from "react";

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * GetOpus Brand Mark:
 * Inspired by a jeweller's magnifying loupe inspecting the facets of a diamond —
 * symbolizing precision, attention to detail, and the craft of every piece of work.
 */
export function BrandLogo({
  className = "",
  showWordmark = true,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#786BFF]/35 bg-[#191747]/85 shadow-[0_0_24px_rgba(81,70,229,0.3)]">
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Magnifying glass / loupe ring */}
          <circle
            cx="10.75"
            cy="10.75"
            r="7.25"
            stroke="url(#opus-loupe-grad)"
            strokeWidth="1.75"
          />
          {/* Loupe handle */}
          <path
            d="M16.1 16.1L20.5 20.5"
            stroke="url(#opus-loupe-grad)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Diamond facet inspected inside the lens */}
          <path
            d="M10.75 6.4L14.3 10.75L10.75 15.1L7.2 10.75L10.75 6.4Z"
            stroke="#F7F7FF"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 10.75H14"
            stroke="#786BFF"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="opus-loupe-grad"
              x1="3"
              y1="3"
              x2="21"
              y2="21"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#786BFF" />
              <stop offset="1" stopColor="#5146E5" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      {showWordmark && (
        <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[#F7F7FF]">
          Get<span className="text-[#786BFF]">Opus</span>
        </span>
      )}
    </span>
  );
}
