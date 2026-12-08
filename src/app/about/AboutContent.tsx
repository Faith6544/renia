"use client";

import Link from "next/link";

import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutContent() {
  const { t } = useLanguage();
  const about = t.about;

  return (
    <main>
      <PageHero
        image="/images/about-hero.jpg"
        imageClassName="object-[50%_40%]"
        title={about.title}
        intro={about.intro}
        primary={{ label: about.cta, href: "/contact#quote" }}
        secondary={{
          label: t.nav.commitments,
          href: "/#why",
        }}
      />

      {/* Mission */}
      <Section tone="cream">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">{about.missionEyebrow}</p>
          <p className="mx-auto mt-6 max-w-3xl text-balance font-heading text-[length:var(--text-h2)] font-bold leading-[1.25] tracking-[-0.01em] text-ink">
            {about.mission}
          </p>
        </div>
      </Section>

      {/* Vision */}
      <Section tone="cream" spacing="compact">
        <div className="overflow-hidden rounded-lg bg-green-main p-8 text-white sm:p-12 lg:p-16">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold sm:text-sm">
            {about.visionEyebrow}
          </p>
          <p className="mt-6 max-w-4xl text-balance font-heading text-[length:var(--text-h3)] font-semibold leading-relaxed text-white sm:text-xl">
            {about.visionBody}
          </p>
        </div>
      </Section>

      {/* Values */}
      <Section id="values" tone="white" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance type-section-title text-ink">
            {about.valuesTitle}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.map((value, index) => (
            <article
              key={value.title}
              className="flex flex-col rounded-lg bg-cream p-7 sm:p-8"
            >
              <span className="font-heading text-2xl font-bold leading-none text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 type-card-title tracking-[-0.01em]">
                {value.title}
              </h3>
              <p className="mt-4 type-body text-muted">{value.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* One brand, two areas of expertise */}
      <Section tone="cream">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow">{about.brandEyebrow}</p>
          <h2 className="mt-5 max-w-2xl text-balance type-section-title text-ink">
            {about.brandTitle}
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <article className="rounded-lg bg-white p-7 sm:p-8">
              <h3 className="type-card-title text-ink">{about.brandHomeTitle}</h3>
              <p className="mt-4 type-body text-muted">{about.brandHomeBody}</p>
              <Link
                href="/renia-home"
                className="mt-6 inline-flex items-center gap-2 font-heading text-base font-semibold text-green-main transition-colors hover:text-green-700"
              >
                {t.menuReniaHome}
                <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className="rounded-lg bg-white p-7 sm:p-8">
              <h3 className="type-card-title text-ink">{about.brandProTitle}</h3>
              <p className="mt-4 type-body text-muted">{about.brandProBody}</p>
              <Link
                href="/renia-pro"
                className="mt-6 inline-flex items-center gap-2 font-heading text-base font-semibold text-green-main transition-colors hover:text-green-700"
              >
                {t.menuReniaPro}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow={about.ctaEyebrow}
        title={about.ctaTitle}
        text={about.ctaText}
        primaryLabel={about.cta}
        primaryHref="/contact#quote"
      />
    </main>
  );
}
