"use client";

import Image from "next/image";
import { useState } from "react";

import ImageLightbox, { type LightboxItem } from "@/components/ui/ImageLightbox";
import { useLanguage } from "@/context/LanguageContext";
import {
  GALLERY_SHOWCASE,
  type GalleryShowcaseCategory,
} from "@/lib/galleryShowcase";

type GalleryFilter = "all" | "video" | GalleryShowcaseCategory;

export default function GalleryGrid() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const labels = {
    close: t.gallery.close,
    previous: t.gallery.previous,
    next: t.gallery.next,
    counter: (current: number, total: number) => `${current} / ${total}`,
  };

  const filters: { value: GalleryFilter; label: string }[] = [
    { value: "all", label: t.gallery.filterAll },
    { value: "home", label: t.gallery.filterHome },
    { value: "pro", label: t.gallery.filterPro },
    { value: "shops", label: t.gallery.filterShops },
    { value: "windows", label: t.gallery.filterWindows },
    { value: "video", label: t.gallery.filterVideos },
  ];

  const works = GALLERY_SHOWCASE.filter((work) => {
    if (filter === "all") return true;
    if (filter === "video") return Boolean(work.video);
    return work.category === filter;
  });

  const lightboxItems: LightboxItem[] = works.map((work) => ({
    src: work.src,
    alt: work.alt[language],
    title: work.title[language],
    kind: "image",
  }));

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {filters.map((item) => {
          const active = filter === item.value;

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => {
                setFilter(item.value);
                setActiveIndex(null);
              }}
              aria-pressed={active}
              className={`min-h-10 rounded-full border px-4 py-2 font-heading text-sm font-semibold transition-colors ${
                active
                  ? "border-[#2b7453] bg-[#2b7453] text-white"
                  : "border-line bg-white text-ink hover:border-[#2b7453]/50 hover:text-[#2b7453]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((work, index) => {
          const title = work.title[language];

          return (
            <figure
              key={work.src}
              className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(8,42,23,0.06)] ring-1 ring-black/[0.04]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${
                  work.video ? t.gallery.videoLabel : t.gallery.imageLabel
                } - ${title}`}
                className="relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-green-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
              >
                <Image
                  src={work.src}
                  alt={work.alt[language]}
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {work.video ? (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-green-900 shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 h-5 w-5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                      </svg>
                    </span>
                  </span>
                ) : null}
              </button>

              <figcaption className="px-4 py-4">
                <p className="type-small font-semibold text-muted">
                  {work.label[language]}
                </p>
                <h3 className="mt-2 type-card-title text-ink">{title}</h3>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {activeIndex !== null ? (
        <ImageLightbox
          items={lightboxItems}
          index={activeIndex}
          labels={labels}
          onClose={() => setActiveIndex(null)}
          onIndexChange={setActiveIndex}
        />
      ) : null}
    </>
  );
}
