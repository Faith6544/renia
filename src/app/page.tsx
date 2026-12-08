"use client";

import Link from "next/link";

import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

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
  const { t } = useLanguage();

  const areas = [
    {
      title: t.HomeTitle,
      audience: t.individualLabel,
      service: t.individualService,
      text: t.homeAreaText,
      href: "/renia-home",
      discover: t.HomeButton,
      quoteHref: "/contact?for=home#quote",
      icon: <HomeIcon className="h-7 w-7" />,
    },
    {
      title: t.ProTitle,
      audience: t.professionalLabel,
      service: t.professionalService,
      text: t.proAreaText,
      href: "/renia-pro",
      discover: t.ProButton,
      quoteHref: "/contact?for=pro#quote",
      icon: <BuildingIcon className="h-7 w-7" />,
    },
  ];

  return (
    <main>
      <PageHero
        image="/images/hero.jpg.png"
        imageClassName="object-[35%_45%]"
        eyebrow="RENIA SERVICES"
        title={t.HeroTitle}
        intro={t.HeroText}
        primary={{ label: t.HeroButtonPrimary, href: "/contact#quote" }}
        secondary={{ label: t.HeroButtonSecondary, href: "#services" }}
        variant="home"
      />

      {/* You are */}
      <Section id="services" tone="cream" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{t.YouAre}</p>
          <p className="mx-auto mt-5 max-w-xl type-lead text-muted">
            {t.AreasSubtitle}
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-10 md:grid-cols-2 md:gap-0">
          {areas.map((area, index) => (
            <div
              key={area.title}
              className={
                index === 0
                  ? "md:border-r md:border-line md:pr-10 lg:pr-16"
                  : "md:pl-10 lg:pl-16"
              }
            >
              <span className={`flex h-16 w-16 items-center justify-center rounded-full ${index === 0 ? "bg-gold/15 text-gold-600" : "bg-green-main/10 text-green-900"}`}>
                {area.icon}
              </span>

              <p className="mt-6 type-label text-green-700">
                {area.audience} · {area.service}
              </p>
              <h3 className="mt-3 font-heading text-4xl font-bold leading-none tracking-[-0.02em] text-ink sm:text-5xl">
                {area.title}
              </h3>
              <p className="mt-5 max-w-md type-body text-muted">
                {area.text}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href={area.quoteHref}
                  className="btn btn-primary"
                >
                  {t.QuoteCard}
                </Link>
                <Link
                  href={area.href}
                  className="group inline-flex min-h-[2.75rem] items-center gap-2 font-heading text-base font-semibold text-ink transition-colors hover:text-green-700"
                >
                  <span className="relative">
                    {area.discover}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-ink/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>
{/* Why choose RENIA */}
      <Section id="why" tone="cream" className="scroll-mt-24">
        <SectionHeading
          eyebrow={t.whyEyebrow}
          title={t.whyTitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.whyPillars.map((pillar) => (
            <div key={pillar.title} className="flex h-full flex-col border-t border-gold/40 pt-5">
              <span aria-hidden="true" className="h-1.5 w-10 rounded-full bg-gold" />
              <h3 className="mt-5 type-card-title text-ink">{pillar.title}</h3>
              <p className="mt-3 type-body text-muted">{pillar.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="green">
        <h2 className="mx-auto max-w-3xl text-center text-balance type-section-title text-ink">
          {t.homeHow.title}
        </h2>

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
          {t.testimonials.items.map((item) => (
            <figure key={item.context} className="flex flex-col border-t border-gold/40 pt-6">
              <div className="flex gap-1 text-gold" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292Z" /></svg>
                ))}
              </div>
              <blockquote className="mt-5 flex-1 type-body leading-relaxed text-muted">“{item.quote}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-main text-lg font-bold text-white">
                  {item.name.charAt(0)}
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

      {/* Final CTA */}
      <Section tone="cream">
        <div className="flex flex-col gap-10 rounded-lg bg-green-main p-8 text-white sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:p-16">
          <div className="max-w-3xl">
            <p className="type-label text-gold">RENIA SERVICES</p>
            <h2 className="mt-6 max-w-2xl text-balance type-section-title text-white">
              {t.slogan}
            </h2>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-4 lg:items-end">
            <Link href="/contact#quote" className="btn btn-gold">
              {t.mainQuote}
            </Link>
            <Link href="/contact" className="pill-link-dark">
              {t.menuContact}
            </Link>
          </div>
        </div>
      </Section>
    </main>
  );
}
