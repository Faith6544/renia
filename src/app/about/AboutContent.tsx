"use client";

import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { IMG } from "@/lib/images";

export default function AboutContent() {
  const { t, language } = useLanguage();
  const about = t.about;
  const isFr = language === "fr";

  return (
    <main>
      {/* Hero */}
      <PageHero
        image={IMG.aboutHero}
        imageClassName="object-[50%_40%]"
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
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="photo-frame relative aspect-[3/2] overflow-hidden rounded-md bg-cream-50">
              <Image
                src={IMG.aboutMission}
                alt={isFr ? "Mission de nettoyage soigné Renia Services" : "Renia Services' careful cleaning mission"}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_50%]"
              />
            </div>
          </div>
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="eyebrow">{about.missionEyebrow}</p>
            <div className="mx-auto mt-4 h-px w-16 bg-gold lg:mx-0" aria-hidden="true" />
            <p className="mt-8 text-balance font-heading text-[length:var(--text-h2)] font-bold leading-[1.2] tracking-[-0.01em] text-ink">
              {about.mission}
            </p>
            <p className="mt-6 type-body text-muted">
              {about.intro}
            </p>
          </div>
        </div>
      </Section>

      {/* Vision */}
      <Section tone="cream" spacing="compact">
        <div className="relative overflow-hidden rounded-lg bg-green-main p-8 text-white sm:p-12 lg:p-16">
          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold sm:text-sm">
                {about.visionEyebrow}
              </p>
              <h2 className="mt-5 max-w-md text-balance font-heading text-[length:var(--text-h2)] font-bold leading-[1.2] tracking-[-0.01em] text-white">
                {about.visionTitle}
              </h2>
              <p className="mt-6 max-w-3xl text-base font-bold leading-relaxed text-white sm:text-lg">
                {about.visionBody}
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="img-blend relative aspect-[3/2] overflow-hidden rounded-md bg-transparent">
                <Image
                  src={IMG.aboutVision}
                  alt={isFr ? "Vision de Renia Services : un intérieur serein" : "Renia Services' vision: a serene interior"}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover object-[50%_50%]"
                />
              </div>
            </div>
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

            <div className="img-blend relative mt-10 aspect-[4/3] overflow-hidden rounded-lg bg-transparent">
              <Image
                src={IMG.aboutStory}
                alt={isFr ? "L'histoire de Renia Services" : "The story of Renia Services"}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_45%]"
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
                {about.cta} →'
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Photo strip */}
      <Section tone="white" spacing="compact">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { src: IMG.homeCard, label: isFr ? "Maison" : "Home", alt: isFr ? "Service à domicile Renia" : "Renia home service" },
            { src: IMG.proCard, label: isFr ? "Entreprise" : "Business", alt: isFr ? "Service professionnel Renia" : "Renia business service" },
            { src: IMG.airbnbHostSpotless, label: isFr ? "Locations" : "Rentals", alt: isFr ? "Service locations courte durée Renia" : "Renia short-term rental service" },
          ].map((item) => (
            <figure key={item.label} className="overflow-hidden rounded-md bg-cream-50">
              <div className="img-blend relative aspect-[4/3] bg-transparent">
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="px-4 py-3 text-center font-heading text-sm font-semibold uppercase tracking-[0.18em] text-green-main">
                {item.label}
              </figcaption>
            </figure>
          ))}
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

