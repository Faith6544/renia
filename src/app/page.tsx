"use client";

import Link from "next/link";
import { useState } from "react";

import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceImage from "@/components/ui/ServiceImage";
import ServiceImageLightbox from "@/components/ui/ServiceImageLightbox";
import ServiceName from "@/components/ui/ServiceName";
import type { LightboxItem } from "@/components/ui/ImageLightbox";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />
    </svg>
  );
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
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


export default function HomePage() {
  const { t, language } = useLanguage();
  const [openImage, setOpenImage] = useState<number | null>(null);

  const areas = [
    {
      title: t.HomeTitle,
      audience: t.individualLabel,
      service: t.individualService,
      text: t.homeAreaText,
      href: "/renia-home",
      discover: t.HomeButton,
      quoteHref: "/contact?for=home#quote",
      image: "/images/home-card.png",
      tone: "home" as const,
      icon: <HomeIcon className="h-6 w-6 sm:h-7 sm:w-7" />,
    },
    {
      title: t.ProTitle,
      audience: t.professionalLabel,
      service: t.professionalService,
      text: t.proAreaText,
      href: "/renia-pro",
      discover: t.ProButton,
      quoteHref: "/contact?for=pro#quote",
      image: "/images/pro.jpg",
      tone: "pro" as const,
      icon: <BuildingIcon className="h-6 w-6 sm:h-7 sm:w-7" />,
    },
  ];

  const lightboxItems: LightboxItem[] = areas.map((area) => ({
    src: area.image,
    alt: getImageAlt(area.image, language),
    title: area.title,
    kind: "image",
  }));

  return (
    <main>
      <PageHero
        image="/images/home.png"
        imageClassName="object-[58%_50%] sm:object-[62%_48%] lg:object-[62%_45%]"
        eyebrow="RENIA SERVICES"
        title={t.HeroTitle}
        intro={t.HeroText}
        primary={{ label: t.HeroButtonPrimary, href: "/contact#quote" }}
        secondary={{ label: t.HeroButtonSecondary, href: "#services" }}
        variant="home"
      />

      {/* You are */}
      <Section
        id="services"
        tone="cream"
        spacing="compact"
        className="scroll-mt-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{t.YouAre}</p>
          <p className="mx-auto mt-4 max-w-xl type-lead text-muted">
            {t.AreasSubtitle}
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-7xl gap-14 lg:mt-12 xl:grid-cols-2 xl:gap-x-10 2xl:gap-x-14">
          {areas.map((area, index) => {
            return (
              <div
                key={area.title}
                data-service-card={area.tone}
                className="grid items-center gap-7 sm:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] sm:gap-5 lg:gap-6 xl:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] xl:gap-5 2xl:gap-6"
              >
                <div className="flex flex-col">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-cream text-gold sm:h-16 sm:w-16">
                    {area.icon}
                  </span>

                  <p className="mt-5 type-label text-green-700">
                    {area.audience} · {area.service}
                  </p>
                  <h3 className="mt-3 font-heading text-[2rem] font-bold leading-[1.02] tracking-[-0.025em] sm:text-[2.35rem] lg:text-[2.5rem]">
                    <ServiceName
                      name={area.title}
                      leadingClassName="text-gold-600"
                      trailingClassName="text-renia-green"
                    />
                  </h3>
                  <p className="mt-4 max-w-[24rem] text-base leading-[1.75] text-muted sm:text-[1.0625rem]">
                    {area.text}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link href={area.quoteHref} className="btn btn-primary">
                      {t.QuoteCard}
                    </Link>
                    <Link
                      href={area.href}
                      className="group/link inline-flex min-h-[2.75rem] items-center gap-2 font-heading text-base font-semibold text-ink transition-colors hover:text-green-700"
                    >
                      <span className="relative">
                        {area.discover}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover/link:scale-x-100"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-ink/60 transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:text-gold"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[3/2] lg:aspect-[4/3] xl:min-h-[16rem]">
                  <ServiceImage
                    src={area.image}
                    alt={getImageAlt(area.image, language)}
                    title={area.title}
                    index={index}
                    onOpen={setOpenImage}
                    sizes="(min-width: 1280px) 27vw, (min-width: 640px) 55vw, 100vw"
                    className="absolute inset-0 h-full w-full"
                    imageClassName="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-[16%] bg-gradient-to-r from-cream/90 via-cream/35 to-transparent sm:block"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-cream/25 to-transparent sm:hidden"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Section>
{/* Why choose RENIA */}
      <Section id="why" tone="cream" className="scroll-mt-24">
        <SectionHeading
          eyebrow={t.whyEyebrow}
          title={t.whyTitle}
          intro={t.whyIntro}
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {t.whyPillars.map((pillar, index) => {
            const icons = [
              "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418",
              "M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.745 3.745 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z",
              "M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z",
              "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
              "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z",
            ];
            return (
              <div key={pillar.title} className="flex h-full flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-gold ring-1 ring-gold/20">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                    <path d={icons[index] ?? icons[0]} />
                  </svg>
                </span>
                <h3 className="mt-5 type-card-title text-ink">{pillar.title}</h3>
                <p className="mt-3 type-body text-muted">{pillar.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="green">
        <h2 className="mx-auto max-w-3xl text-center text-balance type-section-title text-ink">
          {t.homeHow.title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-center type-lead text-muted">
          {t.homeHow.intro}
        </p>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.homeHow.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex h-full flex-col rounded-lg bg-white p-7"
            >
              <span className="font-heading text-2xl font-bold leading-none text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 type-card-title text-ink">{step.title}</h3>
              <p className="mt-2 type-body text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Customer reviews (sample placeholders until verified reviews are supplied) */}
      <Section tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{t.testimonials.eyebrow}</p>
          <h2 className="mt-4 text-balance type-section-title text-ink">{t.testimonials.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl type-body text-muted">{t.testimonials.note}</p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {t.testimonials.items.map((item, index) => (
            <figure key={item.name} className="flex flex-col border-t border-gold/40 pt-6">
              <div className="flex gap-1 text-gold" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292Z" /></svg>
                ))}
              </div>
              <blockquote className="mt-5 flex-1 type-body leading-relaxed text-muted">“{item.quote}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${index === 0 ? "bg-green-main text-gold" : index === 1 ? "bg-gold/20 text-green-main" : "bg-green-50 text-green-900 ring-1 ring-green-main/15"}`}>
                  {index === 0 ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z"/></svg>
                  ) : index === 1 ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"/></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0"/></svg>
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block type-body font-semibold leading-tight text-ink">{item.name}</span>
                  <span className="mt-1 block type-label text-green-main">{item.context}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Final CTA (pre-footer section) */}
      <Section tone="cream">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h2 className="max-w-3xl text-balance type-section-title text-ink">
            {t.preFooterCta.title}
          </h2>
          <p className="mt-6 max-w-2xl type-lead text-muted">
            {t.preFooterCta.text}
          </p>
          <Link href="/contact#quote" className="btn btn-primary mt-10 uppercase tracking-[0.08em]">
            {t.preFooterCta.button}
          </Link>
        </div>
      </Section>

      <ServiceImageLightbox
        items={lightboxItems}
        index={openImage}
        onClose={() => setOpenImage(null)}
        onIndexChange={setOpenImage}
      />
    </main>
  );
}
