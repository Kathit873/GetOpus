"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { Magnetic } from "./MotionPrimitives";
import { SITE_CONFIG } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[var(--rule-dark)] bg-[var(--bg-obsidian)]/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[var(--bg-obsidian)]/80 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none"
          aria-label="GetOpus Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav Links with sliding editorial underline */}
        <div className="hidden items-center gap-7 lg:flex">
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive =
              !item.href.includes("#") && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`editorial-link text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--accent-gold)]"
                    : "text-[var(--text-light-muted)] hover:text-[var(--text-light)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Magnetic CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Magnetic className="hidden sm:inline-block" strength={0.18}>
            <Link
              href="/contact"
              className="cta-wipe inline-flex items-center justify-center rounded-[2px] bg-[var(--accent-gold)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors duration-300 [--cta-wipe-bg:var(--text-light)]"
            >
              Get a Quote
            </Link>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[var(--text-light)]/20 bg-[var(--bg-obsidian)]/90 text-[var(--text-light)] transition-colors hover:border-[var(--accent-gold)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian)]/98 px-6 pb-8 pt-6 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[var(--rule-dark)]">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive =
                !item.href.includes("#") && pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-4 text-base font-medium transition-colors ${
                    isActive
                      ? "text-[var(--accent-gold)]"
                      : "text-[var(--text-light-muted)] hover:text-[var(--text-light)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs uppercase tracking-[0.16em]">
                    {isActive ? "Active" : "→"}
                  </span>
                </Link>
              );
            })}
          </div>

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-6 inline-flex w-full items-center justify-center rounded-[2px] bg-[var(--accent-gold)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-dark)]"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
