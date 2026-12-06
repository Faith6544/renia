"use client";

import Image from "next/image";
import Link from "next/link";

import { IMG } from "@/lib/images";

import Accordion from "@/components/ui/Accordion";
import Section from "@/components/ui/Section";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Stars from "@/components/ui/Stars";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_EMAIL, GOOGLE_REVIEWS_URL } from "@/lib/site";

export default function HomePage() {
  const { t, language } = useLanguage();
  const showcase = t.showcase;
  const faqPreview = t.faqPage.items.slice(0, 3);

  return (
    <main>
      {/* Hero â€” original file restored from Git, unchanged. */}
      <PageHero
        image="/images/hero.jpg.png"
        imageClassName="object-[35%_45%]"
        eyebrow="RENIA SERVICES"
        title={t.HeroTitle}
        intro={t.HeroText}
        primary={{ label: t.HeroButtonPrimary, href: "/contact#quote" }}
        variant="home"
      />

      {/* You are */}
      <Section tone="cream">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">RENIA SERVICES</p>
          <h2 className="mt-4 text-balance type-section-title text-ink">
            {t.YouAre}
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-10 md:grid-cols-2 md:gap-0">
          {[
            {
              title: t.Individual,
              href: "/renia-home",
              discover: t.HomeButton,
              number: "01",
              quoteHref: "/contact?for=home#quote",
            },
            {
              title: t.Professional,
              href: "/renia-pro",
              discover: t.ProButton,
              number: "02",
              quoteHref: "/contact?for=pro#quote",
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
                    ? "md:border-r md:border-line md:pr-10 lg:pr-16"
                    : "md:pl-10 lg:pl-16"
                }
              >
                <p className="font-heading text-4xl font-semibold leading-none text-green-700 sm:text-5xl">
                  {item.number}
                </p>
                <h3 className="mt-5 type-card-title text-ink">
                  {heading}
                </h3>
                <p className="mt-3 max-w-md type-lead text-muted">
                  {description}
                </p>
                <div className="mt-8 flex flex-row items-stretch gap-3">
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[48px] min-w-0 flex-1 items-center justify-center rounded-md border-[1.5px] border-green-900 bg-transparent px-3 py-2 text-center text-[0.875rem] font-semibold leading-tight text-green-900 transition-colors hover:bg-green-50 sm:text-base"
                  >
                    {item.discover}
                  </Link>
                  <Link
                    href={item.quoteHref}
                    className="inline-flex min-h-[48px] min-w-0 flex-1 items-center justify-center rounded-md bg-green-900 px-3 py-2 text-center text-[0.875rem] font-semibold leading-tight text-white transition-colors hover:bg-green-700 sm:text-base"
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
              aria-label={`${showcase.homeCta} â€” ${showcase.homeTitle}`}
              className="group block cursor-pointer"
            >
              <div className="photo-frame aspect-[4/3]">
                {/* /public/images/home-card.png */}
                <Image
                  src={IMG.homeCard}
                  alt={showcase.homeImageAlt}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-[center_25%] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8 pb-0 sm:p-10 sm:pb-0">
                <p className="eyebrow">{showcase.homeSubtitle}</p>
                <h3 className="mt-3 type-card-title">{showcase.homeTitle}</h3>
                <p className="mt-4 type-body text-muted">
                  {t.HomeText}
                </p>
                <p className="mt-7 type-label text-green-main">
                  {showcase.homeServicesTitle}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {showcase.homeServices.map((service) => (
                    <li key={service} className="flex items-start gap-3 type-body text-ink">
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
              <Link href="/contact?for=home#quote" className="btn btn-primary">
                {t.QuoteCard}
              </Link>
            </div>
          </article>

          <article className="card-soft card-lift overflow-hidden">
            <Link
              href="/renia-pro"
              aria-label={`${showcase.proCta} â€” ${showcase.proTitle}`}
              className="group block cursor-pointer"
            >
              <div className="photo-frame aspect-[4/3]">
                {/* /public/images/pro-card.jpg */}
                <Image
                  src={IMG.proCard}
                  alt={`${showcase.proTitle} â€” ${showcase.proImageAlt}`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8 pb-0 sm:p-10 sm:pb-0">
                <p className="eyebrow">{showcase.proSubtitle}</p>
                <h3 className="mt-3 type-card-title">{showcase.proTitle}</h3>
                <p className="mt-4 type-body text-muted">
                  {t.ProText}
                </p>
                <p className="mt-7 type-label text-green-main">
                  {showcase.proSectorsTitle}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {showcase.proSectors.map((sector) => (
                    <li key={sector} className="flex items-start gap-3 type-body text-ink">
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
              <Link href="/contact?for=pro#quote" className="btn btn-primary">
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

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="photo-frame relative aspect-[3/2] overflow-hidden rounded-md bg-cream-50 lg:aspect-[4/5]">
              <Image
                src={IMG.whyTeam}
                alt={language === "fr" ? "Ã‰quipe Renia, nettoyage professionnel" : "Renia team, professional cleaning"}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {t.whyPillars.map((pillar, index) => (
              <div key={pillar.title} className="card-soft card-lift p-7">
                <span className="tag">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 type-card-title">{pillar.title}</h3>
                <p className="mt-2 type-body text-muted">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section tone="green">
        <SectionHeading
          eyebrow={t.homeHow.eyebrow}
          title={t.homeHow.title}
          intro={t.homeHow.intro}
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.homeHow.steps.map((step, index) => {
            const imgs = [IMG.how1, IMG.how2, IMG.how3, IMG.how4];
            const altsFr = ["Demande de devis","Proposition personnalisÃ©e","Confirmation du service","RÃ©sultat du nettoyage"];
            const altsEn = ["Quote request","Tailored proposal","Service confirmation","Cleaning result"];
            return (
            <li key={step.title} className="card-soft card-lift overflow-hidden">
              <div className="relative aspect-[4/3] bg-cream-50">
                <Image
                  src={imgs[index] || IMG.how1}
                  alt={language === "fr" ? altsFr[index] : altsEn[index]}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-main text-base font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 type-card-title">{step.title}</h3>
                <p className="mt-3 type-body text-muted">
                  {step.body}
                </p>
              </div>
            </li>
            );
          })}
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
            <span aria-hidden="true" className="text-gold">â˜…</span>
            {t.reviews.googleLabel} Â· {t.reviews.googleValue}
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.reviews.items.map((review) => (
            <figure key={review.name} className="card-soft card-lift flex flex-col p-8">
              <Stars />
              <blockquote className="mt-6 flex-1 type-body text-muted">
                â€œ{review.quote}â€
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-main text-lg font-bold text-white">
                  {review.name.charAt(0)}
                </span>
                <span className="min-w-0">
                  <span className="block type-body font-semibold leading-tight">{review.name}</span>
                  <span className="mt-1 block type-label text-green-main">
                    {review.meta}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center type-small text-muted">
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
            <p className="type-label text-gold">
              RENIA SERVICES
            </p>
            <h2 className="mt-6 max-w-2xl text-balance type-section-title text-white">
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
