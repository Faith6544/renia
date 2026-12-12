"use client";

import Container from "@/components/ui/Container";
import {
  HERO_CONTENT_CLASSES,
  HERO_CONTENT_HOME_CLASSES,
  HERO_SECTION_CLASSES,
  HERO_SECTION_HOME_CLASSES,
  HERO_SECTION_INNER_CLASSES,
  HERO_TITLE_CLASSES,
  HERO_TITLE_HOME_CLASSES,
} from "@/components/ui/heroStyles";
import { useImageAlt } from "@/hooks/useImageAlt";
import Image from "next/image";
import Link from "next/link";

type HeroLink = {
  label: string;
  href: string;
};

type PageHeroProps = {
  image: string;
  eyebrow?: string;
  title: string;
  intro: string;
  primary?: HeroLink;
  secondary?: HeroLink;
  variant?: "inner" | "home";
  imageClassName?: string; // per-image focal point (object-position)
  /**
   * Optional green scrim over the copy side. Off by default so the standard
   * heroes are unchanged; use it for unusually bright photos that still need
   * white copy to read clearly.
   */
  copyScrim?: boolean;
};

export default function PageHero({
  image,
  eyebrow,
  title,
  intro,
  primary,
  secondary,
  variant = "inner",
  imageClassName = "object-center",
  copyScrim = false,
}: PageHeroProps) {
  const isHome = variant === "home";
  const imageAlt = useImageAlt(image);

  return (
    <section
      className={`${HERO_SECTION_CLASSES} flex items-start ${
        isHome ? HERO_SECTION_HOME_CLASSES : HERO_SECTION_INNER_CLASSES
      }`}
    >
      {/* Hero photo: change the `image` prop passed by each page. */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        unoptimized
        sizes="100vw"
        className={`object-cover ${imageClassName}`} // focal point per image
      />
      <div className="pointer-events-none absolute inset-0 bg-green-main/30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-dark/40 via-green-main/22 to-green-main/5" />
      {copyScrim ? (
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,77,53,0.32)_0%,rgba(6,77,53,0.38)_100%)] md:bg-[linear-gradient(90deg,rgba(6,77,53,0.42)_0%,rgba(6,77,53,0.24)_42%,rgba(6,77,53,0.08)_62%,rgba(6,77,53,0)_100%)]" />
      ) : null}

      <Container
        className={isHome ? HERO_CONTENT_HOME_CLASSES : HERO_CONTENT_CLASSES}
      >
        {eyebrow ? (
          <p className="type-label text-gold">
            {eyebrow}
          </p>
        ) : null}

        <h1 className={isHome ? HERO_TITLE_HOME_CLASSES : HERO_TITLE_CLASSES}>
          {title}
        </h1>

        <p className="mt-5 max-w-3xl type-lead text-white">
          {intro}
        </p>

        {primary || secondary ? (
          <div className="hero-cta-row mt-5 sm:mt-6">
            {primary ? (
              <Link href={primary.href} className="btn btn-gold">
                {primary.label}
              </Link>
            ) : null}

            {secondary ? (
              <Link href={secondary.href} className="btn btn-outline">
                {secondary.label}
              </Link>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
