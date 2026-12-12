"use client";

import PageHero from "@/components/ui/PageHero";
import { useLanguage } from "@/context/LanguageContext";

const HERO_IMAGE = "/images/gallery.jpeg";

/**
 * Gallery hero built on the shared PageHero treatment used by the other
 * pages: the full-bleed photo stays visible under the standard green overlay,
 * with the copy sitting directly on top of it.
 */
export default function GalleryHero() {
  const { t } = useLanguage();
  const gallery = t.gallery;

  return (
    <PageHero
      image={HERO_IMAGE}
      imageClassName="object-[85%_50%] md:object-[50%_40%]"
      eyebrow={gallery.heroEyebrow}
      title={gallery.title}
      intro={gallery.intro}
      primary={{ label: gallery.cta, href: "/contact#quote" }}
      copyScrim
    />
  );
}
