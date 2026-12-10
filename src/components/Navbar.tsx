"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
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
          ? "border-b border-[#786BFF]/15 bg-[#0B0A1F]/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(5,4,18,0.65)]"
          : "border-b border-transparent bg-gradient-to-b from-[#0B0A1F]/70 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg focus-visible:outline-none"
          aria-label="GetOpus Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 rounded-full border border-[#786BFF]/15 bg-[#11102B]/70 px-2 py-1.5 backdrop-blur-md lg:flex">
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive =
              !item.href.includes("#") && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#191747] text-[#F7F7FF] shadow-[inset_0_0_0_1px_rgba(120,107,255,0.35)]"
                    : "text-[#A6A5C4] hover:text-[#F7F7FF]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full bg-[#5146E5] px-5 py-2.5 text-sm font-semibold text-[#F7F7FF] shadow-[0_0_25px_rgba(81,70,229,0.4)] transition-all duration-300 hover:bg-[#786BFF] hover:shadow-[0_0_32px_rgba(120,107,255,0.55)] sm:inline-flex"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#786BFF]/25 bg-[#11102B]/90 text-[#F7F7FF] transition-colors hover:border-[#786BFF]/50 lg:hidden"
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
          className="border-t border-[#786BFF]/15 bg-[#0B0A1F]/98 px-6 pb-8 pt-6 backdrop-blur-2xl lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive =
                !item.href.includes("#") && pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? "border-[#786BFF]/40 bg-[#191747]/70 text-[#F7F7FF]"
                      : "border-transparent bg-[#11102B]/50 text-[#A6A5C4] hover:border-[#786BFF]/20 hover:text-[#F7F7FF]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#786BFF]">
                    {isActive ? "ACTIVE" : "→"}
                  </span>
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5146E5] px-6 py-3.5 text-base font-semibold text-[#F7F7FF] shadow-[0_0_28px_rgba(81,70,229,0.45)] transition-colors hover:bg-[#786BFF]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
