"use client";

import React, { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "text" | "interactive" | "preview" | "input";

export function StudioCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [previewLabel, setPreviewLabel] = useState("VIEW");

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const evaluate = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.documentElement.classList.add("opus-custom-cursor");
      } else {
        document.documentElement.classList.remove("opus-custom-cursor");
      }
    };

    evaluate();
    finePointer.addEventListener("change", evaluate);
    reducedMotion.addEventListener("change", evaluate);

    return () => {
      document.documentElement.classList.remove("opus-custom-cursor");
      finePointer.removeEventListener("change", evaluate);
      reducedMotion.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const resolveTargetMode = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode("default");
        return;
      }

      const previewEl = target.closest("[data-cursor='preview']");
      if (previewEl) {
        const customLabel = previewEl.getAttribute("data-cursor-label");
        setPreviewLabel(customLabel || "VIEW");
        setMode("preview");
        return;
      }

      if (
        target.closest(
          "input:not([type='range']):not([type='radio']):not([type='checkbox']), textarea, select"
        )
      ) {
        setMode("input");
        return;
      }

      if (
        target.closest(
          "a, button, [role='button'], [role='radio'], input[type='range'], label[for]"
        )
      ) {
        setMode("interactive");
        return;
      }

      if (target.closest("h1, h2, h3, h4, p, li, blockquote, dt, dd, span")) {
        setMode("text");
        return;
      }

      setMode("default");
    };

    const onMouseMove = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      if (!visibleRef.current) {
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        visibleRef.current = true;
        setVisible(true);
      }

      resolveTargetMode(e.target);
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const onMouseEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    const tick = () => {
      const lerp = 0.2;
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * lerp;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * lerp;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isPreview = mode === "preview";
  const isInteractive = mode === "interactive";
  const isText = mode === "text";
  const isInput = mode === "input";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trailing Minimalist Editorial Ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center transition-all duration-200 ease-out ${
            isPreview
              ? "h-8 w-20 rounded-full border border-[#F7F7FF]/25 bg-[#F7F7FF] text-[#0B0A1F] shadow-lg"
              : isInteractive
              ? "h-11 w-11 rounded-full border border-[#786BFF]/60 bg-[#5146E5]/10 backdrop-blur-[2px]"
              : isText
              ? "h-9 w-9 rounded-full border border-[#F7F7FF]/25 bg-[#F7F7FF]/[0.03]"
              : isInput
              ? "h-6 w-6 rounded-full border border-[#F7F7FF]/20 bg-transparent"
              : "h-8 w-8 rounded-full border border-[#F7F7FF]/25 bg-transparent"
          } ${pressed ? "scale-85" : "scale-100"}`}
        >
          {isPreview && (
            <span className="text-[10px] font-semibold tracking-[0.14em] text-[#0B0A1F]">
              {previewLabel}
            </span>
          )}
        </div>
      </div>

      {/* Crisp Center Dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`transition-all duration-150 ${
            isPreview
              ? "h-0 w-0 opacity-0"
              : isInput
              ? "h-4 w-[1.5px] rounded-full bg-[#F7F7FF]"
              : isInteractive
              ? "h-1.5 w-1.5 rounded-full bg-[#F7F7FF]"
              : isText
              ? "h-1.5 w-1.5 rounded-full bg-[#786BFF]"
              : "h-1.5 w-1.5 rounded-full bg-[#F7F7FF]"
          } ${pressed ? "scale-125" : "scale-100"}`}
        />
      </div>
    </div>
  );
}
