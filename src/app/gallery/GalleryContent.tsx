"use client";

import Link from "next/link";

import GalleryGrid from "@/components/gallery/GalleryGrid";
import GalleryHero from "@/components/gallery/GalleryHero";
import Section from "@/components/ui/Section";
import { useLanguage } from "@/context/LanguageContext";

export default function GalleryContent() {
  const { t } = useLanguage();
  const gallery = t.gallery;

  return (
    <main>
      <GalleryHero />

      <Section
        id="collection"
        tone="cream"
        spacing="none"
        className="scroll-mt-24 pb-0 pt-14 lg:pt-16"
      >
        <GalleryGrid />

        <div className="mt-14 lg:mt-16">
          <div className="flex flex-col gap-6 rounded-2xl bg-green-main bg-[linear-gradient(100deg,#0e3b22_0%,#2b7453_100%)] px-6 py-7 text-white sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div className="max-w-2xl">
              <h2 className="text-balance font-heading text-xl font-semibold leading-snug sm:text-[1.875rem]">
                {gallery.bandTitle}
              </h2>
              <p className="mt-2 text-sm text-white/80 sm:text-base">
                {gallery.bandText}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/contact#quote" className="btn btn-gold btn-sm">
                {gallery.bandPrimary}
              </Link>
              <Link href="/contact" className="pill-link-dark">
                {gallery.bandSecondary}
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
