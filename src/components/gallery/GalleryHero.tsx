"use client";

import Image from "next/image";
import Link from "next/link";

import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

const HERO_IMAGE = "/images/gallery.jpeg";

/**
 * Gallery hero built around the supplied gallery.jpeg artwork.
 *
 * The artwork carries its own French headline on the left. A deep green wash
 * covers that side so the translated page heading stays readable in both
 * languages, while the right side of the collage remains visible.
 */
export default function GalleryHero() {
  const { t, language } = useLanguage();
  const gallery = t.gallery;

  return (
    <section className="relative isolate overflow-hidden rounded-b-2xl bg-green-dark text-white">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt={getImageAlt(HERO_IMAGE, language)}
          fill
          preload
          quality={90}
          sizes="100vw"
          className="object-cover object-[64%_50%] md:object-center lg:object-[58%_50%]"
        />
      </div>

      {/* Readability wash: the artwork's left half is fully covered so its
          baked-in French headline never competes with the translated copy.
          The wash fades across the middle to keep the collage visible. */}
      <div className="gallery-hero-wash pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-dark/55 via-transparent to-green-dark/15" />

      <div className="relative z-10 mx-auto flex min-h-[30rem] w-full max-w-[80rem] flex-col justify-end px-5 pb-12 pt-28 sm:min-h-[34rem] sm:px-7 sm:pb-14 sm:pt-32 lg:min-h-[38rem] lg:px-10 lg:pb-20">
        <div className="max-w-[34rem]">
          <p className="type-label text-gold">{gallery.heroEyebrow}</p>
          <h1 className="mt-4 text-balance type-page-title">{gallery.title}</h1>
          <p className="mt-5 max-w-xl type-lead text-white/90">
            {gallery.intro}
          </p>

          <div className="hero-cta-row mt-7">
            <Link href="/contact#quote" className="btn btn-gold">
              {gallery.cta}
            </Link>
            <a href="#collection" className="btn btn-outline">
              {gallery.viewAll}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
