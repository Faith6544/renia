"use client";

import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

export default function AboutContent() {
  const { t, language } = useLanguage();
  const about = t.about;

  return (
    <main>
      {/* Hero — /public/images/hero-home.jpg. */}
      <PageHero
        image="/images/hero-home.jpg"
        imageClassName="object-[45%_45%]"
        eyebrow={about.eyebrow}
        title={about.title}
        intro={about.intro}
        primary={{ label: about.cta, href: "/contact#quote" }}
        secondary={{
          label: t.nav.whyRenia,
          href: "/#why",
        }}
      />

      {/* Mission */}
      <Section tone="cream">
        <div className="text-center">
          <p className="eyebrow">{about.missionEyebrow}</p>
          <div className="mx-auto mt-4 h-px w-16 bg-gold" aria-hidden="true" />
          <p className="mt-8 text-balance font-heading text-[length:var(--text-h2)] font-bold leading-[1.2] tracking-[-0.01em] text-ink">
            {about.mission}
          </p>
          <p className="mt-6 type-body text-muted">
            {about.intro}
          </p>
        </div>
      </Section>

      {/* Vision — dark green background with bold, full-opacity white text. */}
      <Section tone="cream" spacing="compact">
        <div className="relative overflow-hidden rounded-lg bg-green-main p-8 text-white sm:p-12 lg:p-16">
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold sm:text-sm">
                {about.visionEyebrow}
              </p>
              <h2 className="mt-5 max-w-md text-balance font-heading text-[length:var(--text-h2)] font-bold leading-[1.2] tracking-[-0.01em] text-white">
                {about.visionTitle}
              </h2>
            </div>
            <p className="max-w-3xl text-base font-bold leading-relaxed text-white sm:text-lg lg:col-span-7">
              {about.visionBody}
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section tone="white">
        <SectionHeading
          eyebrow={about.valuesEyebrow}
          title={about.valuesTitle}
          intro={about.valuesIntro}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.map((value, index) => (
            <article
              key={value.title}
              className="flex flex-col rounded-lg bg-cream p-7 sm:p-8"
            >
              <span className="font-heading text-2xl font-bold leading-none text-green-main">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 type-card-title tracking-[-0.01em]">
                {value.title}
              </h3>
              <p className="mt-4 type-body text-muted">
                {value.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Our story */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">{about.storyEyebrow}</p>
            <h2 className="mt-5 max-w-md text-balance font-heading text-[length:var(--text-h2)] font-bold leading-[1.2] tracking-[-0.01em]">
              {about.storyTitle}
            </h2>

            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-lg bg-green-light">
              {/* No new image was supplied for the story photo yet. */}
              <Image
                src="/images/about.png"
                alt={getImageAlt("/images/about.png", language)}
                fill
                unoptimized
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex h-full w-full flex-col justify-between rounded-lg bg-bone p-8 sm:p-12">
              <div>
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-green-main">
                  {about.storyNote}
                </p>
                <p className="mt-8 max-w-2xl whitespace-pre-line type-body text-muted sm:text-lg">
                  {about.storyBody}
                </p>
              </div>

              <Link href="/contact#quote" className="pill-link mt-12 self-start">
                {about.cta} →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow={about.ctaEyebrow}
        title={about.ctaTitle}
        text={about.ctaText}
        primaryLabel={about.cta}
        primaryHref="/contact#quote"
        secondaryLabel={t.nav.whyRenia}
        secondaryHref="/#why"
      />
    </main>
  );
}