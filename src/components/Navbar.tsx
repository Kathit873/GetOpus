"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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
          ? "border-b border-[#F5F1E8]/12 bg-[#0D0C14]/90 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#0D0C14]/75 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="focus-visible:outline-none"
          aria-label="GetOpus Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-7 lg:flex">
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive =
              !item.href.includes("#") && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 ${
                  isActive
                    ? "text-[#E2B842]"
                    : "text-[#A8A399] hover:text-[#F5F1E8]"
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
            className="cta-wipe hidden items-center justify-center rounded-[2px] bg-[#E2B842] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171715] transition-colors duration-300 [--cta-wipe-bg:#F5F1E8] sm:inline-flex"
          >
            Get a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#F5F1E8]/20 bg-[#0D0C14]/90 text-[#F5F1E8] transition-colors hover:border-[#E2B842] lg:hidden"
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
          className="border-t border-[#F5F1E8]/12 bg-[#0D0C14]/98 px-6 pb-8 pt-6 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#F5F1E8]/10">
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
                      ? "text-[#E2B842]"
                      : "text-[#A8A399] hover:text-[#F5F1E8]"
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
            className="mt-6 inline-flex w-full items-center justify-center rounded-[2px] bg-[#E2B842] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715]"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
