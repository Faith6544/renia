"use client";

import Link from "next/link";
import { useState } from "react";

import AirbnbForm from "@/components/forms/AirbnbForm";
import CtaBand from "@/components/ui/CtaBand";
import type { LightboxItem } from "@/components/ui/ImageLightbox";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceImage from "@/components/ui/ServiceImage";
import ServiceImageLightbox from "@/components/ui/ServiceImageLightbox";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

export default function AirbnbContent() {
  const { t, language } = useLanguage();
  const page = t.reniaPro.airbnbPage;
  const [openImage, setOpenImage] = useState<number | null>(null);

  const hostItems: LightboxItem[] = page.hostItems.map((item) => ({
    src: item.image,
    alt: getImageAlt(item.image, language),
    title: item.title,
    kind: "image",
  }));

  return (
    <main>
      <PageHero
        image="/images/airtop.jpeg"
        imageClassName="object-[50%_25%]"
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        primary={{
          label: page.primary,
          href: "#airbnb-quote",
        }}
        secondary={{ label: page.secondary, href: "/renia-pro" }}
      />

      {/* What matters to a host */}
      <Section tone="white">
        <SectionHeading eyebrow={page.hostEyebrow} title={page.hostTitle} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {page.hostItems.map((item, index) => (
            <article
              key={item.title}
              className="card-soft card-lift overflow-hidden"
            >
              <div className="relative aspect-[4/3] bg-renia-mint">
                <ServiceImage
                  src={item.image}
                  alt={getImageAlt(item.image, language)}
                  title={item.title}
                  index={index}
                  onOpen={setOpenImage}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="absolute inset-0 h-full w-full"
                  imageClassName="object-cover"
                />
              </div>
              <div className="p-7">
                <h3 className="type-card-title">{item.title}</h3>
                <p className="mt-3 type-body text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Services and how it works */}
      <Section tone="green">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="type-section-title text-ink">
              {page.servicesTitle}
            </h2>
            <ul className="mt-7 space-y-4">
              {page.services.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-3 type-body text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold"
                  />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="type-section-title text-ink">{page.howTitle}</h2>
            <ol className="mt-7 space-y-4">
              {page.howSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-4 type-body text-muted"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-main text-xs font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-10">
          <Link href="#airbnb-quote" className="btn btn-dark">
            {page.primary}
          </Link>
        </div>
      </Section>

      {/* Airbnb mini-form, as specified in the website content document. */}
      <Section id="airbnb-quote" tone="cream" className="scroll-mt-28">
        <SectionHeading
          eyebrow={page.formEyebrow}
          title={page.formTitle}
          intro={page.formIntro}
        />

        <div className="mx-auto mt-10 max-w-3xl rounded-lg bg-white p-7 sm:p-10">
          <AirbnbForm />
        </div>
      </Section>

      <CtaBand
        eyebrow={page.ctaEyebrow}
        title={page.ctaTitle}
        text={page.ctaText}
        primaryLabel={page.cta}
        primaryHref="#airbnb-quote"
        secondaryLabel={page.secondary}
        secondaryHref="/renia-pro"
      />

      <ServiceImageLightbox
        items={hostItems}
        index={openImage}
        onClose={() => setOpenImage(null)}
        onIndexChange={setOpenImage}
      />
    </main>
  );
}
