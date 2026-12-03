"use client";

import Image from "next/image";
import Link from "next/link";

import Accordion from "@/components/ui/Accordion";
import Section from "@/components/ui/Section";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Stars from "@/components/ui/Stars";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_EMAIL, GOOGLE_REVIEWS_URL } from "@/lib/site";

export default function HomePage() {
  const { t } = useLanguage();
  const showcase = t.showcase;
  const faqPreview = t.faqPage.items.slice(0, 3);

  return (
    <main>
      {/* Hero — original file restored from Git, unchanged. */}
      <PageHero
        image="/images/hero.jpg.png"
        eyebrow="RENIA SERVICES"
        title={t.HeroTitle}
        intro={t.HeroText}
        primary={{ label: t.HeroButtonPrimary, href: "/contact#quote" }}
        variant="home"
      />

      {/* You are */}
      <Section tone="cream">
        <div className="text-center">
          <p className="eyebrow">RENIA SERVICES</p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
            {t.YouAre}
          </h2>
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0">
          {[
            {
              title: t.Individual,
              href: "/renia-home",
              discover: t.HomeButton,
              number: "01",
            },
            {
              title: t.Professional,
              href: "/renia-pro",
              discover: t.ProButton,
              number: "02",
            },
          ].map((item, index) => {
            const colonIndex = item.title.indexOf(":");
            const heading =
              colonIndex >= 0 ? item.title.slice(0, colonIndex + 1) : item.title;
            const description =
              colonIndex >= 0 ? item.title.slice(colonIndex + 1).trim() : "";

            return (
              <div
                key={item.number}
                className={
                  index === 0
                    ? "md:border-r md:border-line md:pr-10 lg:pr-14"
                    : "md:pl-10 lg:pl-14"
                }
              >
                <span className="block text-3xl font-extrabold leading-none text-green-main sm:text-4xl">
                  {item.number}
                </span>
                <h3 className="mt-5 text-2xl font-extrabold leading-tight text-ink sm:text-3xl lg:text-4xl">
                  {heading}
                </h3>
                <p className="mt-3 text-base font-semibold leading-relaxed text-ink sm:text-lg">
                  {description}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link
                    href={item.href}
                    className="text-sm font-extrabold text-green-main underline decoration-2 underline-offset-4 transition-colors hover:text-green-dark"
                  >
                    {item.discover}
                  </Link>
                  <Link
                    href="/contact#quote"
                    className="inline-flex min-h-[3.5rem] items-center justify-center rounded-md bg-green-main px-6 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white transition-colors hover:bg-green-dark"
                  >
                    {t.QuoteCard}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Two services, one standard */}
      <Section id="showcase" tone="green" className="scroll-mt-28">
        <SectionHeading
          eyebrow={showcase.eyebrow}
          title={showcase.title}
          intro={showcase.intro}
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          <article className="card-soft card-lift overflow-hidden">
            <Link
              href="/renia-home"
              aria-label={`${showcase.homeCta} — ${showcase.homeTitle}`}
              className="group block cursor-pointer"
            >
              <div className="photo-frame aspect-[4/3]">
                {/* /public/images/home-card.jpg */}
                <Image
                  src="/images/home-card.jpg"
                  alt={`${showcase.homeTitle} — ${showcase.homeImageAlt}`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8 pb-0 sm:p-10 sm:pb-0">
                <p className="eyebrow">{showcase.homeSubtitle}</p>
                <h3 className="mt-3 text-3xl font-extrabold">{showcase.homeTitle}</h3>
                <p className="mt-4 text-base font-semibold leading-relaxed text-ink">
                  {t.HomeText}
                </p>
                <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.18em] text-green-main">
                  {showcase.homeServicesTitle}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {showcase.homeServices.map((service) => (
                    <li key={service} className="flex items-start gap-3 text-base font-semibold text-ink">
                      <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
            <div className="mt-8 flex flex-wrap gap-3 px-8 pb-8 sm:px-10 sm:pb-10">
              <Link href="/renia-home" className="btn btn-dark">
                {showcase.homeCta}
              </Link>
              <Link href="/contact#quote" className="btn btn-primary">
                {t.QuoteCard}
              </Link>
            </div>
          </article>

          <article className="card-soft card-lift overflow-hidden">
            <Link
              href="/renia-pro"
              aria-label={`${showcase.proCta} — ${showcase.proTitle}`}
              className="group block cursor-pointer"
            >
              <div className="photo-frame aspect-[4/3]">
                {/* /public/images/pro-card.jpg */}
                <Image
                  src="/images/pro-card.jpg"
                  alt={`${showcase.proTitle} — ${showcase.proImageAlt}`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8 pb-0 sm:p-10 sm:pb-0">
                <p className="eyebrow">{showcase.proSubtitle}</p>
                <h3 className="mt-3 text-3xl font-extrabold">{showcase.proTitle}</h3>
                <p className="mt-4 text-base font-semibold leading-relaxed text-ink">
                  {t.ProText}
                </p>
                <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.18em] text-green-main">
                  {showcase.proSectorsTitle}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {showcase.proSectors.map((sector) => (
                    <li key={sector} className="flex items-start gap-3 text-base font-semibold text-ink">
                      <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green-main" />
                      {sector}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
            <div className="mt-8 flex flex-wrap gap-3 px-8 pb-8 sm:px-10 sm:pb-10">
              <Link href="/renia-pro" className="btn btn-dark">
                {showcase.proCta}
              </Link>
              <Link href="/contact#quote" className="btn btn-primary">
                {t.QuoteCard}
              </Link>
            </div>
          </article>
        </div>
      </Section>

      {/* Why Renia */}
      <Section id="why" tone="white" className="scroll-mt-24">
        <SectionHeading
          eyebrow={showcase.centerEyebrow}
          title={showcase.centerTitle}
          intro={showcase.centerText}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {t.whyPillars.map((pillar, index) => (
            <div key={pillar.title} className="card-soft card-lift p-7">
              <span className="tag">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-xl font-extrabold">{pillar.title}</h3>
              <p className="mt-2 text-base font-semibold leading-relaxed text-ink">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="green">
        <SectionHeading
          eyebrow={t.homeHow.eyebrow}
          title={t.homeHow.title}
          intro={t.homeHow.intro}
        />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.homeHow.steps.map((step, index) => (
            <li key={step.title} className="card-soft card-lift p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-main text-lg font-extrabold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-xl font-extrabold">{step.title}</h3>
              <p className="mt-3 text-base font-semibold leading-relaxed text-ink">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Reviews */}
      <Section tone="white">
        <SectionHeading
          eyebrow={t.reviews.eyebrow}
          title={t.reviews.title}
          intro={t.reviews.intro}
        />

        <div className="mt-8 flex justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <span aria-hidden="true" className="text-gold">★</span>
            {t.reviews.googleLabel} · {t.reviews.googleValue}
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.reviews.items.map((review) => (
            <figure key={review.name} className="card-soft card-lift flex flex-col p-8">
              <Stars />
              <blockquote className="mt-6 flex-1 text-lg font-semibold leading-relaxed text-ink">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-main text-lg font-extrabold text-white">
                  {review.name.charAt(0)}
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-bold leading-tight">{review.name}</span>
                  <span className="mt-1 block text-xs font-extrabold uppercase tracking-[0.16em] text-green-main">
                    {review.meta}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-semibold leading-relaxed text-ink">
          {t.reviews.googleNote}
        </p>
      </Section>

      {/* FAQ preview */}
      <Section tone="green">
        <SectionHeading
          eyebrow={t.faqPage.eyebrow}
          title={t.faqPage.title}
          intro={t.faqPage.intro}
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion items={faqPreview} />
        </div>

        <div className="mt-8 flex justify-center">
          <Link href="/faq" className="btn btn-dark">
            {t.faqPage.seeAll}
          </Link>
        </div>
      </Section>

      {/* Final CTA */}
      <Section tone="white">
        <div className="flex flex-col gap-10 rounded-lg bg-green-main p-8 text-white sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:p-16">
          <div className="max-w-3xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-gold">
              RENIA SERVICES
            </p>
            <h2 className="mt-6 max-w-2xl text-balance text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {t.slogan}
            </h2>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-5 lg:items-end">
            <Link href="/contact#quote" className="btn btn-gold">
              {t.nav.quote}
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="pill-link-dark">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}