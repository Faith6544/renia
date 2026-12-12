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

  if (GALLERY_WORK.length === 0) {
    return (
      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="grid md:grid-cols-[1.15fr_0.85fr]">
          <div className="p-8 sm:p-10 lg:p-12">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-white text-gold">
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
            <p className="mt-4 max-w-xl type-body text-muted">
              {t.gallery.emptyBody}
            </p>
            <p className="mt-5 max-w-xl type-body font-medium text-green-main">
              {t.gallery.galleryComing}
            </p>
          </div>

          <div className="relative flex min-h-[15rem] items-center justify-center overflow-hidden bg-renia-mint p-8">
            <div className="relative h-40 w-52" aria-hidden="true">
              <span className="absolute inset-0 -rotate-6 rounded-xl border border-green-main/20 bg-white/60" />
              <span className="absolute inset-0 rotate-3 rounded-xl border border-green-main/20 bg-white/80" />
              <span className="relative flex h-full w-full items-center justify-center gap-3 rounded-xl border border-green-main/25 bg-white text-green-main shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-10 w-10"
                >
                  <rect x="3" y="6" width="18" height="13" rx="2" />
                  <path d="M8 6l1.5-2h5L16 6" />
                  <circle cx="12" cy="12.5" r="3" />
                </svg>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-main text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="ml-0.5 h-4 w-4 fill-current"
                  >
                    <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                  </svg>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const works =
    filter === "all"
      ? GALLERY_WORK
      : GALLERY_WORK.filter((work) => work.category === filter);

  // The lightbox includes both halves of a before/after pair.
  const items: LightboxItem[] = [];
  const workIndexes: number[] = [];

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

    workIndexes.push(items.length);
    items.push({
      src: work.src,
      alt: work.alt[language],
      title: work.title[language],
      kind: work.kind ?? "image",
    });
  }

  const filters: { value: GalleryFilter; label: string }[] = [
    { value: "all", label: t.gallery.filterAll },
    { value: "home", label: t.gallery.filterHome },
    { value: "pro", label: t.gallery.filterPro },
  ];

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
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
            const kind = work.kind ?? "image";
            const title = work.title[language];
            const action =
              kind === "video"
                ? `${t.gallery.playVideo} — ${title}`
                : language === "fr"
                  ? `Agrandir l’image : ${title}`
                  : `Enlarge image: ${title}`;

            return (
              <button
                key={work.src}
                type="button"
                onClick={() => setActiveIndex(workIndexes[index])}
                aria-label={action}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <span className="relative block aspect-[4/3] overflow-hidden bg-green-light">
                  {work.before ? (
                    <span className="grid h-full grid-cols-2 gap-px bg-white">
                      <span className="relative block overflow-hidden">
                        <Image
                          src={work.before}
                          alt={
                            work.beforeAlt?.[language] ??
                            `${t.gallery.before} — ${title}`
                          }
                          fill
                          quality={90}
                          sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-2 left-2 rounded-full bg-green-deep/85 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-white">
                          {t.gallery.before}
                        </span>
                      </span>
                      <span className="relative block overflow-hidden">
                        <Image
                          src={work.src}
                          alt={work.alt[language]}
                          fill
                          quality={90}
                          sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-2 right-2 rounded-full bg-gold px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-green-900">
                          {t.gallery.after}
                        </span>
                      </span>
                    </span>
                  ) : kind === "video" ? (
                    <>
                      {work.poster ? (
                        <Image
                          src={work.poster}
                          alt={work.alt[language]}
                          fill
                          quality={90}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <video
                          src={work.src}
                          muted
                          playsInline
                          preload="metadata"
                          aria-hidden="true"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-main/90 text-white shadow-md">
                          <svg
                            viewBox="0 0 24 24"
                            className="ml-1 h-6 w-6 fill-current"
                            aria-hidden="true"
                          >
                            <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                          </svg>
                        </span>
                      </span>
                    </>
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

                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-dark/80 via-green-dark/10 to-transparent" />

                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-green-900">
                    {category}
                  </span>

                  <span className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
                    <span className="font-heading text-sm font-semibold leading-snug text-white drop-shadow-sm">
                      {title}
                    </span>
                    <span className="shrink-0 rounded-full bg-white/90 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-green-900">
                      {kind === "video"
                        ? t.gallery.videoLabel
                        : t.gallery.imageLabel}
                    </span>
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
