"use client";

import Image from "next/image";
import { useState } from "react";

import ImageLightbox, { type LightboxItem } from "@/components/ui/ImageLightbox";
import { useLanguage } from "@/context/LanguageContext";
import {
  GALLERY_WORK,
  type GalleryWorkCategory,
} from "@/lib/galleryWork";

type GalleryFilter = "all" | GalleryWorkCategory;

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

  const works =
    filter === "all"
      ? GALLERY_WORK
      : GALLERY_WORK.filter((work) => work.category === filter);

  // The lightbox includes both halves of a before/after pair.
  const items: LightboxItem[] = [];
  const afterIndexes: number[] = [];

  for (const work of works) {
    if (work.before) {
      items.push({
        src: work.before,
        alt:
          work.beforeAlt?.[language] ??
          `${t.gallery.before} — ${work.title[language]}`,
        title: `${t.gallery.before} — ${work.title[language]}`,
        kind: "image",
      });
    }

    afterIndexes.push(items.length);
    items.push({
      src: work.src,
      alt: work.alt[language],
      title: work.title[language],
      kind: "image",
    });
  }

  if (GALLERY_WORK.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-white px-6 py-14 text-center sm:px-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-white text-gold">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="8.5" cy="10" r="1.5" />
            <path d="m21 15-5-5L5 19" />
          </svg>
        </span>
        <h3 className="mt-6 type-card-title text-ink">
          {t.gallery.emptyTitle}
        </h3>
        <p className="mx-auto mt-4 max-w-xl type-body text-muted">
          {t.gallery.emptyBody}
        </p>
      </div>
    );
  }

  const filters: { value: GalleryFilter; label: string }[] = [
    { value: "all", label: t.gallery.filterAll },
    { value: "home", label: t.gallery.filterHome },
    { value: "pro", label: t.gallery.filterPro },
  ];

  return (
    <>
      <div className="flex flex-wrap gap-3">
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
              className={`rounded-full border px-4 py-2 font-heading text-sm font-semibold transition-colors ${
                active
                  ? "border-green-900 bg-green-900 text-white"
                  : "border-line bg-white text-ink hover:border-gold"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {works.length === 0 ? (
        <p className="mt-8 rounded-lg bg-bone px-4 py-3 text-center type-body text-muted">
          {t.gallery.empty}
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((work, index) => {
          const category =
            work.category === "home"
              ? t.gallery.filterHome
              : t.gallery.filterPro;

          return (
            <button
              key={work.src}
              type="button"
              onClick={() => setActiveIndex(afterIndexes[index])}
              aria-label={
                language === "fr"
                  ? `Agrandir l’image : ${work.title.fr}`
                  : `Enlarge image: ${work.title.en}`
              }
              className="group cursor-zoom-in overflow-hidden rounded-lg bg-white text-left"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-green-light">
                {work.before ? (
                  <span className="grid h-full grid-cols-2 gap-px bg-white">
                    <span className="relative block overflow-hidden">
                      <Image
                        src={work.before}
                        alt={
                          work.beforeAlt?.[language] ??
                          `${t.gallery.before} — ${work.title[language]}`
                        }
                        fill
                        quality={90}
                        sizes="(min-width: 1024px) 16vw, (min-width: 640px) 25vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2 left-2 rounded-full bg-green-deep/80 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-white">
                        {t.gallery.before}
                      </span>
                    </span>
                    <span className="relative block overflow-hidden">
                      <Image
                        src={work.src}
                        alt={work.alt[language]}
                        fill
                        quality={90}
                        sizes="(min-width: 1024px) 16vw, (min-width: 640px) 25vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2 right-2 rounded-full bg-gold px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-green-900">
                        {t.gallery.after}
                      </span>
                    </span>
                  </span>
                ) : (
                  <Image
                    src={work.src}
                    alt={work.alt[language]}
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}

                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-main/40 via-transparent to-transparent" />
              </span>

              <span className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block truncate font-heading text-sm font-semibold text-ink">
                    {work.title[language]}
                  </span>
                  <span className="block text-xs uppercase tracking-[0.12em] text-muted">
                    {category}
                  </span>
                </span>
                <span aria-hidden="true" className="text-sm text-gold">
                  +
                </span>
              </span>
            </button>
          );
        })}
        </div>
      )}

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
