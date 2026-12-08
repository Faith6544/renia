"use client";

import Image from "next/image";
import { useState } from "react";

import ImageLightbox, { type LightboxItem } from "@/components/ui/ImageLightbox";
import { useLanguage } from "@/context/LanguageContext";
import { useGalleryMedia } from "@/hooks/useGalleryMedia";
import { getImageAlt } from "@/lib/imageAlts";

export default function GalleryGrid() {
  const { t, language } = useLanguage();
  const { media, loading, error } = useGalleryMedia(60);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isFr = language === "fr";
  const labels = {
    close: t.gallery.close,
    previous: t.gallery.previous,
    next: t.gallery.next,
    counter: (current: number, total: number) => `${current} / ${total}`,
  };

  // Items for the lightbox.
  const items: LightboxItem[] = media.map((item) => ({
    src: item.url,
    alt: getImageAlt(item.url, language, item.name),
    title: item.name,
    kind: item.kind,
  }));

  return (
    <>
      <div
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        aria-busy={loading}
      >
        {media.map((item, index) => (
          <button
            key={item.path}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={
              isFr
                ? `Agrandir l'image : ${item.name}`
                : `Enlarge image: ${item.name}`
            }
            className="group cursor-zoom-in overflow-hidden rounded-lg bg-white text-left"
          >
            <span className="relative block aspect-[4/3] overflow-hidden bg-green-light">
              {item.kind === "video" ? (
                <video
                  src={item.url}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : (
                /* Replace the files in /public/images/ to change these photos. */
                <Image
                  src={item.url}
                  alt={getImageAlt(item.url, language, item.name)}
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              )}

              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-main/45 via-transparent to-transparent" />

              {item.kind === "video" ? (
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-main text-white">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="ml-1 h-5 w-5 fill-current"
                    >
                      <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                    </svg>
                  </span>
                </span>
              ) : null}
            </span>

            <span className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="font-heading truncate text-sm uppercase tracking-[0.18em] font-semibold text-ink">
                {item.kind === "video"
                  ? t.gallery.videoLabel
                  : t.gallery.imageLabel}
              </span>
              <span aria-hidden="true" className="text-sm text-gold">
                +
              </span>
            </span>
          </button>
        ))}
      </div>

      {error ? (
        <p className="mt-8 rounded-lg bg-bone px-4 py-3 type-body text-muted">
          {t.gallery.setup}
        </p>
      ) : null}

      {activeIndex !== null ? (
        <ImageLightbox
          items={items}
          index={activeIndex}
          labels={labels}
          onClose={() => setActiveIndex(null)}
          onIndexChange={setActiveIndex}
        />
      ) : null}
    </>
  );
}

