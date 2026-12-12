"use client";

import Image from "next/image";
import Link from "next/link";

import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

const HERO_IMAGE = "/images/gallery.jpeg";

/**
 * Gallery hero built around the supplied gallery.jpeg artwork.
 *
 * The photo fills the whole hero at full quality. The copy sits in a solid
 * cream panel on top of the artwork's left-hand text area, so the original
 * collage stays bright and unobscured on the right. No gradient or fade is
 * applied to the image.
 */
export default function GalleryHero() {
  const { t, language } = useLanguage();
  const gallery = t.gallery;

  return (
    <section className="relative isolate overflow-hidden rounded-b-2xl bg-cream">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt={getImageAlt(HERO_IMAGE, language)}
          fill
          preload
          quality={100}
          sizes="(min-width: 1024px) 100vw, (min-width: 640px) 180vw, 260vw"
          className="object-cover object-[85%_50%] md:object-[50%_40%]"
        />
      </div>

      <div className="relative z-10 flex min-h-[35rem] w-full flex-col items-start justify-end px-5 pb-8 pt-24 sm:min-h-[37rem] sm:px-7 sm:pb-10 md:justify-center md:py-14 lg:min-h-[38rem] lg:px-10 lg:py-16">
        <div className="w-full rounded-2xl bg-cream p-6 shadow-[0_30px_80px_-30px_rgba(8,42,23,0.55)] sm:w-[76%] sm:p-8 md:w-[54%] lg:w-1/2 lg:p-9">
          <div className="mx-auto w-full max-w-[34rem]">
            <p className="eyebrow">{gallery.heroEyebrow}</p>
            <h1 className="mt-3 text-balance type-page-title text-green-dark">
              {gallery.title}
            </h1>
            <p className="mt-4 max-w-xl type-lead text-muted">
              {gallery.intro}
            </p>

            <Link href="/contact#quote" className="btn btn-gold mt-6">
              {gallery.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
