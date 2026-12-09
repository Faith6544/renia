"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import CtaBand from "@/components/ui/CtaBand";
import ImageLightbox, { type LightboxItem } from "@/components/ui/ImageLightbox";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceName from "@/components/ui/ServiceName";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17" />
      <path d="M15 9h4a1 1 0 0 1 1 1v11" />
      <path d="M2 21h20" />
      <path d="M8 7h3M8 11h3M8 15h3M18 13h.01M18 17h.01" />
    </svg>
  );
}

export default function ReniaProContent() {
  const { t, language } = useLanguage();
  const page = t.reniaPro;
  const isFr = language === "fr";

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const imageSectors = page.sectors.filter((sector) => sector.image);
  const items: LightboxItem[] = imageSectors.map((sector) => ({
    src: sector.image,
    alt: getImageAlt(sector.image, language),
    title: sector.title,
  }));

  const labels = {
    close: isFr ? "Fermer" : "Close",
    previous: isFr ? "Image précédente" : "Previous image",
    next: isFr ? "Image suivante" : "Next image",
    counter: (current: number, total: number) => `${current} / ${total}`,
  };

  function openLabel(title: string) {
    return isFr ? `Agrandir l'image : ${title}` : `Enlarge image: ${title}`;
  }

  return (
    <main>
      {/* Full-bleed hero: same text arrangement as RENIA HOME, with the copy
          directly over the photo and the quote CTA readable on top. */}
      <section className="relative isolate overflow-hidden rounded-b-2xl bg-[#DCEBDD]">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-pro.png"
            alt={getImageAlt("/images/hero-pro.png", language)}
            fill
            preload
            quality={90}
            sizes="100vw"
            className="object-cover object-[35%_50%] lg:object-[35%_10%]"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-green-main/35" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-dark/45 via-green-main/25 to-green-main/5" />

        <div className="relative z-10 mx-auto flex min-h-[30rem] w-full max-w-[80rem] items-start px-5 pt-16 pb-10 sm:min-h-[32rem] sm:items-center sm:px-7 sm:py-14 lg:min-h-[34rem] lg:px-10 lg:py-20">
          <div className="max-w-[18rem] min-[420px]:max-w-[21rem] sm:max-w-[24rem] lg:max-w-[30rem]">
            <h1 className="text-balance type-page-title">
              <ServiceName
                name={page.title}
                leadingClassName="hero-service-gold"
                trailingClassName="hero-service-green"
              />
            </h1>
            <p className="hero-overlay-text mt-5 type-lead">{page.intro}</p>
            <p className="hero-overlay-text mt-2 type-lead">
              {page.heroIntro2}
            </p>

            <div className="hero-cta-row mt-8">
              <Link
                href="/contact?for=pro#quote"
                className="btn btn-gold"
              >
                {page.heroPrimary}
              </Link>
              <Link href="#sectors" className="btn btn-outline">
                {page.heroSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors. Only accurate photos are shown; text-only sectors keep a
          neutral panel so the grid stays balanced. */}
      <Section id="sectors" tone="white" className="scroll-mt-28">
        <SectionHeading
          eyebrow={page.sectorsEyebrow}
          title={page.sectorsTitle}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {page.sectors.map((sector) => {
            const imageIndex = sector.image
              ? imageSectors.findIndex((item) => item.title === sector.title)
              : -1;

            return (
              <article
                key={sector.title}
                className="card-soft card-lift flex h-full flex-col overflow-hidden"
              >
                {sector.image ? (
                  <button
                    type="button"
                    className="photo-frame aspect-[16/10] block w-full cursor-zoom-in"
                    onClick={() => setOpenIndex(imageIndex)}
                    aria-label={openLabel(sector.title)}
                  >
                    <Image
                      src={sector.image}
                      alt={getImageAlt(sector.image, language)}
                      fill
                      quality={90}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </button>
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-renia-mint text-renia-green/55">
                    <BuildingIcon className="h-14 w-14" />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="type-card-title">
                    {"href" in sector && sector.href ? (
                      <Link
                        href={sector.href}
                        className="inline-flex items-center gap-2 transition-colors hover:text-green-main"
                      >
                        {sector.title}
                        <span aria-hidden="true">→</span>
                      </Link>
                    ) : (
                      sector.title
                    )}
                  </h3>
                  <p className="mt-3 type-body text-muted">{sector.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Tailor-made solution: text only, single occurrence. */}
      <Section tone="green">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">{page.tailorEyebrow}</p>
          <h2 className="mt-4 text-balance type-section-title text-ink">
            {page.tailorTitle}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl type-lead text-muted">
            {page.tailorBody}
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          {page.tailorBullets.map((bullet) => (
            <li
              key={bullet}
              className="card-soft flex items-start gap-4 p-6 sm:p-7"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-main text-white">
                <CheckIcon className="h-4 w-4" />
              </span>
              <p className="type-body text-muted">{bullet}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link href="/contact?for=pro#quote" className="btn btn-dark">
            {page.heroPrimary}
          </Link>
        </div>
      </Section>

      {/* Method: the four documented steps, text only. */}
      <Section tone="white">
        <SectionHeading eyebrow={page.methodEyebrow} title={page.methodTitle} />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.methodSteps.map((step, index) => (
            <li
              key={step.title}
              className="card-soft flex h-full flex-col p-7"
            >
              <span className="font-heading text-2xl font-bold leading-none text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 type-card-title">{step.title}</h3>
              <p className="mt-2 type-body text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        eyebrow={page.ctaEyebrow}
        title={page.ctaTitle}
        text={page.ctaText}
        primaryLabel={page.cta}
        primaryHref="/contact?for=pro#quote"
      />

      {openIndex !== null ? (
        <ImageLightbox
          items={items}
          index={openIndex}
          labels={labels}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      ) : null}
    </main>
  );
}
