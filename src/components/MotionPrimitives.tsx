"use client";

import React, { useEffect, useRef, useState } from "react";

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  highlightWords?: string[];
  highlightClassName?: string;
}

export function WordReveal({
  text,
  className = "",
  delay = 0,
  highlightWords = [],
  highlightClassName = "italic text-[var(--accent-gold)]",
}: WordRevealProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");
  const normalizedHighlights = new Set(
    highlightWords.map((w) => w.toLowerCase())
  );

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {words.map((word, index) => {
        const clean = word.replace(/[^a-zA-Z0-9'-]/g, "").toLowerCase();
        const isHighlighted = normalizedHighlights.has(clean);
        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.26em] last:mr-0"
          >
            <span
              style={{ transitionDelay: `${delay + index * 48}ms` }}
              className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-[115%] opacity-0"
              } ${isHighlighted ? highlightClassName : ""}`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </span>
  );
}

interface DrawRuleProps {
  className?: string;
  tone?: "dark" | "light";
  delay?: number;
}

export function DrawRule({
  className = "",
  tone = "dark",
  delay = 0,
}: DrawRuleProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setDrawn(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative h-px w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        style={{ transitionDelay: `${delay}ms` }}
        className={`h-full w-full origin-left transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          drawn ? "scale-x-100" : "scale-x-0"
        } ${
          tone === "light" ? "bg-[var(--rule-light)]" : "bg-[var(--rule-dark)]"
        }`}
      />
    </div>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({
  children,
  className = "",
  strength = 0.24,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
