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
import Image from "next/image";
import Link from "next/link";

type HeroLink = {
  label: string;
  href: string;
};

type PageHeroProps = {
  image: string;
  imageAlt?: string;
  eyebrow: string;
  title: string;
  intro: string;
  primary?: HeroLink;
  secondary?: HeroLink;
  variant?: "inner" | "home";
};

export default function PageHero({
  image,
  imageAlt = "Espace propre et lumineux entretenu par Renia Services",
  eyebrow,
  title,
  intro,
  primary,
  secondary,
  variant = "inner",
}: PageHeroProps) {
  const isHome = variant === "home";

  return (
    <section
      className={`${HERO_SECTION_CLASSES} flex items-start ${
        isHome ? HERO_SECTION_HOME_CLASSES : HERO_SECTION_INNER_CLASSES
      }`}
    >
      {/* Replace /public/images/<image> to change this hero photo (keep the same path in code). */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-green-main/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-dark/45 via-green-main/25 to-green-main/5" />

      <Container
        className={isHome ? HERO_CONTENT_HOME_CLASSES : HERO_CONTENT_CLASSES}
      >
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold sm:text-sm">
          {eyebrow}
        </p>

        <h1 className={isHome ? HERO_TITLE_HOME_CLASSES : HERO_TITLE_CLASSES}>
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-base font-bold leading-relaxed text-white sm:mt-5 sm:text-lg">
          {intro}
        </p>

        {primary || secondary ? (
          <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-5">
            {primary ? (
              <Link
                href={primary.href}
                className="btn btn-gold max-sm:min-h-11 max-sm:px-5 max-sm:py-2.5 max-sm:text-[11px]"
              >
                {primary.label}
              </Link>
            ) : null}

            {secondary ? (
              <Link
                href={secondary.href}
                className="btn btn-outline max-sm:min-h-11 max-sm:px-5 max-sm:py-2.5 max-sm:text-[11px]"
              >
                {secondary.label}
              </Link>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
