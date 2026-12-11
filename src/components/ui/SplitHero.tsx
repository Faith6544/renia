"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import Container from "@/components/ui/Container";
import { useImageAlt } from "@/hooks/useImageAlt";

type HeroLink = {
  label: string;
  href: string;
};

type SplitHeroProps = {
  image: string;
  eyebrow?: string;
  title: ReactNode;
  intro: string;
  intro2?: string;
  primary?: HeroLink;
  secondary?: HeroLink;
  imageClassName?: string;
  mobileImageAspect?: string;
};

/**
 * Editorial hero: copy on the left, photo on the right, inside a soft card.
 * Mirrors the reference layout while keeping RENIA's cream/green/gold palette.
 * On small screens the copy stacks above the image so the headline stays first.
 */
export default function SplitHero({
  image,
  eyebrow,
  title,
  intro,
  intro2,
  primary,
  secondary,
  imageClassName = "object-center",
  mobileImageAspect = "aspect-[4/3]",
}: SplitHeroProps) {
  const imageAlt = useImageAlt(image);

  return (
    <section className="relative isolate overflow-hidden bg-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-32 h-96 w-96 rounded-full bg-renia-mint blur-3xl" />
        <div className="absolute -right-32 top-16 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <Container className="relative pb-10 pt-6 sm:pb-12 sm:pt-8 lg:pb-14 lg:pt-10">
        <div className="overflow-hidden rounded-[1.75rem] border border-line/70 bg-[#fbf8f1] shadow-[0_30px_80px_-48px_rgba(14,59,34,0.45)] sm:rounded-[2rem]">
          <div className="grid md:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
            <div className="relative z-10 flex min-w-0 flex-col justify-center px-6 pb-9 pt-10 sm:px-10 sm:pb-10 sm:pt-12 md:px-8 md:py-12 lg:px-12 lg:py-14 xl:px-16">
              {eyebrow ? (
                <p className="flex items-center gap-3 type-label text-green-700">
                  <span aria-hidden="true" className="h-px w-8 bg-gold" />
                  {eyebrow}
                </p>
              ) : null}

              <h1
                className={`${
                  eyebrow ? "mt-5" : ""
                } max-w-xl text-balance font-heading text-[clamp(2rem,4.2vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-green-main`}
              >
                {title}
              </h1>

              <p className="mt-5 max-w-lg type-lead text-muted">{intro}</p>
              {intro2 ? (
                <p className="mt-2 max-w-lg type-lead text-muted">{intro2}</p>
              ) : null}

              {primary || secondary ? (
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                  {primary ? (
                    <Link href={primary.href} className="btn btn-primary">
                      {primary.label}
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}

                  {secondary ? (
                    <Link
                      href={secondary.href}
                      className="group inline-flex min-h-[2.75rem] items-center gap-2 font-heading text-base font-semibold text-green-main transition-colors hover:text-green-700"
                    >
                      <span className="relative">
                        {secondary.label}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-green-main/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold"
                      >
                        →
                      </span>
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div
              className={`relative min-w-0 ${mobileImageAspect} md:aspect-auto md:min-h-[26rem] lg:min-h-[30rem]`}
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                preload
                quality={90}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className={`object-cover ${imageClassName}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#fbf8f1] to-transparent md:hidden"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-[#fbf8f1] to-transparent md:block"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
