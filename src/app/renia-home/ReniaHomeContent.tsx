"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import Accordion from "@/components/ui/Accordion";
import CtaBand from "@/components/ui/CtaBand";
import type { LightboxItem } from "@/components/ui/ImageLightbox";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceImage from "@/components/ui/ServiceImage";
import ServiceImageLightbox from "@/components/ui/ServiceImageLightbox";
import ServiceName from "@/components/ui/ServiceName";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

type IconProps = {
  className?: string;
};

function KitchenIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M4 12h16" />
      <path d="M9 16h6" />
    </svg>
  );
}

function BathroomIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z" />
      <path d="M6 12V6a3 3 0 0 1 6 0" />
      <path d="M7 20l-1 2M17 20l1 2" />
    </svg>
  );
}

function BedroomIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 19v-9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9" />
      <path d="M3 16h18M7 8V6h10v2" />
    </svg>
  );
}

function LivingIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
      <path d="M3 13a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4H3v-4Z" />
      <path d="M5 17v2M19 17v2" />
    </svg>
  );
}

function EntranceIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17" />
      <path d="M3 21h18" />
      <path d="M13 12h.01" />
    </svg>
  );
}

function BinsIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M9 7V5h6v2" />
      <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

function DeepCleanIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z" />
      <path d="m18.5 14 .8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8.8-1.9Z" />
      <path d="m5 16 .7 1.6 1.6.7-1.6.7L5 20.6l-.7-1.6-1.6-.7 1.6-.7L5 16Z" />
    </svg>
  );
}

function IroningIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 15h14l-1.5 5h-11L5 15Z" />
      <path d="M6 15V9a3 3 0 0 1 3-3h7" />
      <path d="M8 11h8" />
    </svg>
  );
}

function ShieldIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3 5 6v5c0 4.5 3 7.6 7 9 4-1.4 7-4.5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function LeafIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 4C12 4 6 8 6 14a4 4 0 0 0 4 4c6 0 10-6 10-14Z" />
      <path d="M4 21c2-5 6-8 11-10" />
    </svg>
  );
}

function CalendarIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </svg>
  );
}

function LocalIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <path d="M12 7.5a2.5 2.5 0 0 0-4 2c0 1.7 2 3.5 4 5 2-1.5 4-3.3 4-5a2.5 2.5 0 0 0-4-2Z" />
    </svg>
  );
}


function ServiceIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "kitchen":
      return <KitchenIcon className={className} />;
    case "bathroom":
      return <BathroomIcon className={className} />;
    case "bedroom":
      return <BedroomIcon className={className} />;
    case "living":
      return <LivingIcon className={className} />;
    case "entrance":
      return <EntranceIcon className={className} />;
    case "bins":
      return <BinsIcon className={className} />;
    case "deep":
      return <DeepCleanIcon className={className} />;
    default:
      return <IroningIcon className={className} />;
  }
}

function BenefitIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "products":
      return <LeafIcon className={className} />;
    case "flexible":
      return <CalendarIcon className={className} />;
    case "local":
      return <LocalIcon className={className} />;
    default:
      return <ShieldIcon className={className} />;
  }
}

export default function ReniaHomeContent() {
  const { t, language } = useLanguage();
  const home = t.reniaHome;
  const heroImage = "/images/include-living.png";
  const [openImage, setOpenImage] = useState<number | null>(null);

  const serviceItems: LightboxItem[] = home.services.map((item) => ({
    src: item.image,
    alt: getImageAlt(item.image, language),
    title: item.title,
    kind: "image",
  }));

  return (
    <main>
      {/*
        Full-bleed hero: same visual treatment as the other main page heroes.
        Green tint overlay for readability; image flipped horizontally so the
        sofa appears on the right and the woman on the left.
      */}
      <section className="relative isolate overflow-hidden bg-[#DCEBDD]">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt={getImageAlt(heroImage, language)}
            fill
            preload
            quality={90}
            sizes="100vw"
            className="-scale-x-100 object-cover object-[74%_50%] sm:object-[68%_50%] lg:object-[60%_35%]"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-green-main/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-dark/40 via-green-main/22 to-green-main/5" />

        <div className="relative z-10 mx-auto flex min-h-[30rem] w-full max-w-[80rem] items-start px-5 pb-10 pt-16 sm:min-h-[32rem] sm:items-center sm:px-7 sm:py-14 lg:min-h-[34rem] lg:px-10 lg:py-20">
          <div className="max-w-[18rem] min-[420px]:max-w-[21rem] sm:max-w-[24rem] lg:max-w-[30rem]">
            <h1 className="text-balance type-page-title">
              <ServiceName
                name={home.title}
                leadingClassName="hero-service-forest"
                trailingClassName="hero-service-forest"
              />
            </h1>
            <p className="hero-overlay-text mt-5 type-lead">{home.intro}</p>

            <div className="hero-cta-row mt-8">
              <Link href="/contact?for=home#quote" className="btn btn-gold">
                {home.heroPrimary}
              </Link>
              <Link href="/renia-home#services" className="btn btn-outline">
                {home.heroSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Eight documented home services. */}
      <Section id="services" tone="white" className="scroll-mt-24">
        <SectionHeading
          eyebrow={home.eyebrow}
          title={home.servicesTitle}
          intro={home.servicesIntro}
        />

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {home.services.map((item, index) => (
            <article key={item.title} className="flex h-full flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-renia-mint">
                <ServiceImage
                  src={item.image}
                  alt={getImageAlt(item.image, language)}
                  title={item.title}
                  index={index}
                  onOpen={setOpenImage}
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                  className="absolute inset-0 h-full w-full"
                  imageClassName="object-cover"
                />
              </div>
              <div className="relative flex flex-1 flex-col px-5 pb-5 pt-9">
                <span className="absolute -top-7 left-5 flex h-14 w-14 items-center justify-center rounded-full bg-renia-green text-white ring-4 ring-white">
                  <ServiceIcon name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="type-card-title text-renia-ink">{item.title}</h3>
                <p className="mt-2.5 type-body text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center type-body text-muted">
          {home.extrasNote}
        </p>
      </Section>

      {/* Why choose RENIA HOME */}
      <Section tone="green" spacing="compact">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2.15fr)] lg:items-center lg:gap-12">
          <h2 className="max-w-md text-balance type-section-title text-renia-green">
            {home.benefitsTitle}
          </h2>

          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {home.benefits.map((item) => (
              <li key={item.label} className="flex flex-col gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-renia-green-soft">
                  <BenefitIcon name={item.icon} className="h-6 w-6" />
                </span>
                <p className="type-body font-semibold leading-snug text-renia-green">
                  {item.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      {/* Home assessment */}
      <Section tone="white" className="scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">{home.assessmentEyebrow}</p>
            <h2 className="mt-4 text-balance type-section-title text-renia-green">
              {home.assessmentTitle}
            </h2>
            <p className="mt-4 type-lead text-renia-ink">{home.assessmentIntro}</p>
            <p className="mt-5 type-body text-muted">{home.assessmentBody}</p>
            <p className="mt-8 type-body text-renia-green">
              <span className="font-semibold">{home.assessmentCommitmentLabel}</span>{" "}
              {home.assessmentCommitment}
            </p>
            <Link href="/contact?for=home#quote" className="btn btn-primary mt-8">
              {home.assessmentCta}
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-renia-mint p-7 sm:p-9">
              <ul className="space-y-5">
                {home.assessmentBullets.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-gold">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    </span>
                    <span className="type-body text-renia-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
{/* RENIA HOME FAQ */}
      <Section id="faq" tone="cream" className="scroll-mt-24">
        <SectionHeading eyebrow={home.faqEyebrow} title={home.faqTitle} />

        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion items={home.faqs} />
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-lg bg-white p-6 text-center sm:p-8">
          <p className="type-card-title">{t.faqPage.stillTitle}</p>
          <p className="mt-3 type-body text-muted">{t.faqPage.stillText}</p>
          <Link href="/contact?for=home#quote" className="btn btn-primary mt-6">
            {t.faqPage.stillCta}
          </Link>
        </div>
      </Section>

      <CtaBand
        eyebrow={home.ctaEyebrow}
        title={home.ctaTitle}
        text={home.ctaText}
        primaryLabel={home.cta}
        primaryHref="/contact?for=home#quote"
      />

      <ServiceImageLightbox
        items={serviceItems}
        index={openImage}
        onClose={() => setOpenImage(null)}
        onIndexChange={setOpenImage}
      />
    </main>
  );
}
