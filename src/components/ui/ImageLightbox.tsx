"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type LightboxItem = {
  src: string;
  alt: string;
  title: string;
  kind?: "image" | "video";
};

type Labels = {
  close: string;
  previous: string;
  next: string;
  counter: (current: number, total: number) => string;
};

type Props = {
  items: LightboxItem[];
  index: number;
  labels: Labels;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

// Full-screen image viewer. No external library.
export default function ImageLightbox({
  items,
  index,
  labels,
  onClose,
  onIndexChange,
}: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [shown, setShown] = useState(false);

  const total = items.length;
  const item = items[index];

  // Read reduced-motion preference.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  // Quick fade on open (150ms). Skipped when reduced motion is preferred.
  useEffect(() => {
    if (reduceMotion) return;
    const id = window.requestAnimationFrame(() => setShown(true));
    return () => window.cancelAnimationFrame(id);
  }, [reduceMotion]);

  // Lock page scroll while open.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Move focus into the viewer on open, restore to trigger on close.
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      trigger?.focus?.();
    };
  }, []);

  // Keep focus inside the dialog.
  function trapFocus(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const root = dialogRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
    );
    if (nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function goPrev() {
    onIndexChange((index - 1 + total) % total);
  }

  function goNext() {
    onIndexChange((index + 1) % total);
  }

  // Keyboard controls.
  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    trapFocus(event);
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowLeft" && total > 1) {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight" && total > 1) {
      event.preventDefault();
      goNext();
    }
  }

  // Touch swipe (left/right).
  function onTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null || total < 2) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  }

  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Backdrop: click outside image closes. */}
      <button
        type="button"
        aria-label={labels.close}
        className="absolute inset-0 bg-black/85"
        onClick={onClose}
        tabIndex={-1}
      />

      {/* Content panel. */}
      <div
        className={`relative z-10 flex w-full max-w-[96vw] flex-col items-center px-4 ${
          reduceMotion ? "" : "transition-opacity duration-150 ease-out"
        } ${reduceMotion || shown ? "opacity-100" : "opacity-0"}`}
        style={{ paddingTop: "max(1rem, env(safe-area-inset-top))", paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        {/* Top bar: counter + close. */}
        <div className="mb-3 flex w-full max-w-[95vw] items-center justify-between gap-4">
          <p className="type-small text-white">
            {total > 1 ? labels.counter(index + 1, total) : ""}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/40 text-white hover:border-white"
          >
            {/* X icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Image + side arrows. */}
        <div className="flex w-full items-center justify-center gap-3">
          {total > 1 ? (
            <button
              type="button"
              onClick={goPrev}
              aria-label={labels.previous}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-white/40 text-white hover:border-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : null}

          <figure className="flex min-w-0 flex-1 flex-col items-center">
            <div className="relative h-[72svh] w-full max-w-[95vw] sm:h-[80svh]">
              {item.kind === "video" ? (
                <video
                  key={item.src}
                  src={item.src}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="95vw"
                  quality={85}
                  className="object-contain"
                  priority
                />
              )}
            </div>
            <figcaption className="mt-3 max-w-[95vw] text-center type-small text-white">
              {item.title}
            </figcaption>
          </figure>

          {total > 1 ? (
            <button
              type="button"
              onClick={goNext}
              aria-label={labels.next}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-white/40 text-white hover:border-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
