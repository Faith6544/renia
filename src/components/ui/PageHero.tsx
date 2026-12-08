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
      <div className="pointer-events-none absolute inset-0 bg-green-main/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-dark/45 via-green-main/25 to-green-main/5" />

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
          <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-5">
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
