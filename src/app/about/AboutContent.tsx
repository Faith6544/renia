"use client";

import Link from "next/link";

import CtaBand from "@/components/ui/CtaBand";
import CountUp from "@/components/ui/CountUp";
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

      {/* Mission & Vision */}
      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
          <div className="hidden lg:block" aria-hidden="true" />

          <div>
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold-600">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8" aria-hidden="true">
                <path d="M12 21s-7-4.35-7-10.2a4.2 4.2 0 0 1 7-2.9 4.2 4.2 0 0 1 7 2.9C19 16.65 12 21 12 21Z" />
              </svg>
            </span>
            <p className="eyebrow mt-6">{about.missionEyebrow}</p>
            <p className="mt-5 max-w-xl font-heading text-[1.0625rem] font-normal leading-[1.8] text-ink sm:text-[1.125rem]">
              {about.mission}
            </p>
          </div>

          <div>
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-main/10 text-green-main">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8" aria-hidden="true">
                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
                <circle cx="12" cy="12" r="2.7" />
              </svg>
            </span>
            <p className="eyebrow mt-6">{about.visionEyebrow}</p>
            <p className="mt-5 max-w-xl font-heading text-[1.0625rem] font-normal leading-[1.8] text-ink sm:text-[1.125rem]">
              {about.visionBody}
            </p>
          </div>

          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </Section>

      {/* Values */}
      <Section id="values" tone="white" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mx-auto mb-5 block h-1 w-12 rounded-full bg-gold" aria-hidden="true" />
          <h2 className="text-balance type-section-title text-ink">
            {about.valuesTitle}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {about.values.map((value, index) => {
            const icons = [
              "M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z",
              "M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z",
              "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z",
              "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z",
              "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418",
            ];
            return (
              <article key={value.title} className="flex flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-main/10 text-gold">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                    <path d={icons[index] ?? icons[0]} />
                  </svg>
                </span>
                <h3 className="mt-6 type-card-title tracking-[-0.01em] text-ink">
                  {value.title}
                </h3>
                <p className="mt-3 type-body text-muted">{value.body}</p>
              </article>
            );
          })}
        </div>

        {/* Commitments in numbers */}
        <div data-stats className="mt-14 border-t border-line pt-10 sm:mt-16 sm:pt-12">
          <p className="eyebrow text-center">{about.statsTitle}</p>
          <div className="mx-auto mt-8 grid max-w-4xl gap-8 text-center sm:grid-cols-3 sm:gap-6">
            {about.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <p className="font-heading text-[2.75rem] font-bold leading-none tracking-[-0.02em] text-gold-600 sm:text-5xl">
                  <CountUp value={stat.value} suffix="+" />
                </p>
                <p className="mt-3 type-label text-green-main">{stat.label}</p>
              </div>
            ))}
          </div>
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
