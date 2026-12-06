"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import Container from "@/components/ui/Container";
import ImageLightbox, { type LightboxItem } from "@/components/ui/ImageLightbox";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import {
  reniaHomeCopy,
  type BenefitIcon,
  type ServiceIcon,
} from "@/data/reniaHome";
import { getImageAlt } from "@/lib/imageAlts";

type IconProps = {
  className?: string;
};

function CleaningIcon({ className }: IconProps) {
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
      <path d="M9 3h5l1 4H8l1-4Z" />
      <path d="M7 7h9v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7Z" />
      <path d="M16 10h2a2 2 0 0 1 2 2v2" />
      <path d="M8 11h7" />
      <path d="M8 15h7" />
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
      <path d="M18 6h1" />
    </svg>
  );
}

function SupportIcon({ className }: IconProps) {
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
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.7 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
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

function HomeIcon({ className }: IconProps) {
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
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />
    </svg>
  );
}

function CheckIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function ServiceIconSvg({ name, className }: { name: ServiceIcon; className?: string }) {
  switch (name) {
    case "ironing":
      return <IroningIcon className={className} />;
    case "support":
      return <SupportIcon className={className} />;
    case "deep":
      return <DeepCleanIcon className={className} />;
    default:
      return <CleaningIcon className={className} />;
  }
}

function BenefitIconSvg({ name, className }: { name: BenefitIcon; className?: string }) {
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
  const { language, t } = useLanguage();
  const page = reniaHomeCopy[language];
  const home = t.reniaHome;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Mirrored so the employee sits in the soft left fade and the sofa keeps the
  // right side of the composition, matching the client reference.
  const heroImage = "/images/include-living.webp";
  const extras: LightboxItem[] = [
    { src: home.deepImage, alt: getImageAlt(home.deepImage, language), title: home.deepTitle },
    { src: home.ironImage, alt: getImageAlt(home.ironImage, language), title: home.ironTitle },
  ];
  const lightboxLabels = {
    close: language === "fr" ? "Fermer" : "Close",
    previous: language === "fr" ? "Image prÃ©cÃ©dente" : "Previous image",
    next: language === "fr" ? "Image suivante" : "Next image",
    counter: (current: number, total: number) => `${current} / ${total}`,
  };

  return (
    <main>
      {/*
        Full-bleed hero: one continuous living-room photograph behind the copy.
        A white-to-transparent wash keeps the left side readable while the sofa
        stays visible on the right at every screen size (no separate image band).
      */}
      <section className="relative isolate overflow-hidden bg-[#DCEBDD]">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt={getImageAlt(heroImage, language)}
            fill
            preload
            sizes="100vw"
            className="brightness-110 -scale-x-100 object-cover object-[74%_58%] sm:object-[68%_62%] lg:object-[60%_80%]"
          />
        </div>

        {/* Smooth white wash: fades the left side for text, keeps the right side clear. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#DCEBDD_0%,rgba(220,235,221,0.96)_28%,rgba(220,235,221,0.88)_42%,rgba(220,235,221,0.68)_54%,rgba(220,235,221,0.38)_66%,rgba(220,235,221,0.12)_78%,rgba(220,235,221,0)_88%)] sm:bg-[linear-gradient(90deg,#DCEBDD_0%,rgba(220,235,221,0.97)_20%,rgba(220,235,221,0.90)_34%,rgba(220,235,221,0.72)_46%,rgba(220,235,221,0.42)_58%,rgba(220,235,221,0.14)_68%,rgba(220,235,221,0)_76%)] lg:bg-[linear-gradient(90deg,#DCEBDD_0%,#DCEBDD_14%,rgba(220,235,221,0.97)_22%,rgba(220,235,221,0.92)_30%,rgba(220,235,221,0.85)_36%,rgba(220,235,221,0.75)_42%,rgba(220,235,221,0.60)_48%,rgba(220,235,221,0.40)_54%,rgba(220,235,221,0.18)_60%,rgba(220,235,221,0.04)_65%,rgba(220,235,221,0)_69%)]"
        />
        {/* Soft top/bottom blend so the photo feels integrated on smaller screens. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(220,235,221,0.72)_0%,rgba(220,235,221,0.28)_18%,rgba(220,235,221,0.08)_30%,rgba(220,235,221,0)_42%,rgba(220,235,221,0)_72%,rgba(220,235,221,0.18)_100%)] sm:bg-[linear-gradient(180deg,rgba(220,235,221,0.45)_0%,rgba(220,235,221,0.12)_16%,rgba(220,235,221,0)_30%,rgba(220,235,221,0)_78%,rgba(220,235,221,0.12)_100%)] lg:hidden"
        />

        <Container className="relative z-10 flex min-h-[33rem] w-full items-start py-10 sm:min-h-[34rem] sm:items-center sm:py-14 lg:min-h-[37rem] lg:py-20">
          <div className="max-w-[18rem] min-[420px]:max-w-[21rem] sm:max-w-[24rem] lg:max-w-[28rem]">
            <h1 className="text-balance type-page-title text-renia-green">
              {page.hero.titleLead}{" "}
              <span className="text-renia-gold">{page.hero.titleAccent}</span>
            </h1>
            <p className="mt-4 type-lead text-renia-ink sm:mt-5">
              {page.hero.description}
            </p>
            <p className="mt-3 type-body text-muted">{page.hero.support}</p>

            <div className="mt-6 sm:mt-7">
              <Link href="/contact?for=home#quote" className="btn btn-primary">
                {page.hero.primary}
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2 sm:mt-7">
              {page.hero.badges.map((badge) => (
                <li
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full bg-renia-mint/95 px-3 py-1.5 font-heading text-xs font-semibold text-renia-green shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  <CheckIcon className="h-3.5 w-3.5 text-renia-green-soft" />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Four home services. */}
      <Section id="services" tone="white" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance type-section-title text-renia-green">
            {page.services.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {page.services.items.map((item) => (
            <article key={item.title} className="flex h-full flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-renia-mint">
                <Image
                  src={item.image}
                  alt={getImageAlt(item.image, language)}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative flex flex-1 flex-col px-5 pb-5 pt-9">
                <span className="absolute -top-7 left-5 flex h-14 w-14 items-center justify-center rounded-full bg-renia-green text-white ring-4 ring-white">
                  <ServiceIconSvg name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="type-card-title text-renia-ink">{item.title}</h3>
                <p className="mt-2.5 type-body text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* What our home cleaning includes */}
      <Section tone="cream">
        <SectionHeading
          eyebrow={language === "fr" ? "Nos prestations" : "Our services"}
          title={language === "fr" ? "Ce que comprend notre ménage à domicile" : "What our home cleaning includes"}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { src: "/images/include-kitchen.webp", fr: "Cuisine", en: "Kitchen", frDesc: "Plans de travail, évier et surfaces nettoyés.", enDesc: "Worktops, sink and surfaces cleaned." },
            { src: "/images/include-bathroom.jpg", fr: "Salle de bain et WC", en: "Bathroom and toilet", frDesc: "Sanitaires désinfectés et surfaces brillantes.", enDesc: "Sanitary ware disinfected and surfaces left sparkling." },
            { src: "/images/include-bedroom.webp", fr: "Chambres", en: "Bedrooms", frDesc: "Dépoussiérage, lits faits et espace rangé.", enDesc: "Dusting, beds made and space tidied." },
            { src: "/images/include-living.webp", fr: "Salon", en: "Living room", frDesc: "Surfaces dépoussiérées et espace accueillant.", enDesc: "Surfaces dusted and a welcoming space." },
            { src: "/images/include-floors.jpg", fr: "Entrée et couloirs", en: "Entrance and corridors", frDesc: "Sols aspirés et lavés pour un passage soigné.", enDesc: "Floors vacuumed and mopped for a neat welcome." },
            { src: "/images/bin.jpg", fr: "Poubelles", en: "Bins", frDesc: "Poubelles vidées et sacs remplacés.", enDesc: "Bins emptied and bags replaced." },
          ].map((item) => (
            <article key={item.en} className="overflow-hidden rounded-md">
              <div className="img-blend relative aspect-[4/3] bg-transparent">
                <Image src={item.src} alt={language === "fr" ? item.fr : item.en} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="px-1 pt-4 pb-1">
                <h3 className="type-card-title text-renia-ink">{language === "fr" ? item.fr : item.en}</h3>
                <p className="mt-2 type-body text-muted">{language === "fr" ? item.frDesc : item.enDesc}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Commitments band. */}
      <Section
        tone="none"
        spacing="compact"
        className="bg-renia-mint"
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2.15fr)] lg:items-center lg:gap-12">
          <div>
            <h2 className="max-w-md text-balance type-section-title text-renia-green">
              {page.benefits.title}
            </h2>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {page.benefits.items.map((item) => (
              <li key={item.label} className="flex flex-col gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-renia-green-soft">
                  <BenefitIconSvg name={item.icon} className="h-6 w-6" />
                </span>
                <p className="type-body font-semibold leading-snug text-renia-green">
                  {item.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>


      {/* Deep clean & ironing (restored). */}
      <Section tone="green">
        <SectionHeading eyebrow={home.extrasEyebrow} title={home.extrasTitle} />
        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          <article className="card-soft card-lift overflow-hidden">
            <button
              type="button"
              className="photo-frame aspect-[16/9] block w-full cursor-zoom-in"
              onClick={() => setOpenIndex(0)}
              aria-label={(language === "fr" ? "Agrandir l'image : " : "Enlarge image: ") + home.deepTitle}
            >
              <Image
                src={home.deepImage}
                alt={getImageAlt(home.deepImage, language)}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </button>
            <div className="p-8 sm:p-10">
              <span className="tag">{home.extrasTitle}</span>
              <h3 className="mt-5 type-card-title">{home.deepTitle}</h3>
              <p className="mt-4 type-body text-muted">{home.deepBody}</p>
              <Link href="/contact?for=home#quote" className="btn btn-dark mt-7">{home.heroPrimary}</Link>
            </div>
          </article>

          <article className="card-soft card-lift overflow-hidden">
            <button
              type="button"
              className="photo-frame aspect-[16/9] block w-full cursor-zoom-in"
              onClick={() => setOpenIndex(1)}
              aria-label={(language === "fr" ? "Agrandir l'image : " : "Enlarge image: ") + home.ironTitle}
            >
              <Image
                src={home.ironImage}
                alt={getImageAlt(home.ironImage, language)}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </button>
            <div className="p-8 sm:p-10">
              <span className="tag">{home.extrasTitleAddition}</span>
              <h3 className="mt-5 type-card-title">{home.ironTitle}</h3>
              <p className="mt-4 type-body text-muted">{home.ironBody}</p>
              <p className="mt-5 type-body text-muted">{home.extrasBody}</p>
            </div>
          </article>
        </div>
      </Section>
      {/* Final green call to action. The footer follows it in the root layout. */}
      <Section tone="white" spacing="compact">
        <div className="relative overflow-hidden rounded-2xl bg-renia-green px-6 py-9 text-white sm:px-10 sm:py-11 lg:px-14">
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            fill="none"
            className="pointer-events-none absolute -right-12 top-1/2 hidden h-[150%] w-64 -translate-y-1/2 text-renia-gold opacity-25 sm:block"
          >
            <path
              d="M15 210C15 125 80 45 205 25"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M55 210C55 140 110 80 205 65"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/25">
              <HomeIcon className="h-7 w-7" />
            </span>

            <div className="max-w-2xl">
              <h2 className="text-balance type-section-title text-white">
                {page.cta.title}
              </h2>
              <p className="mt-2 type-body text-white/85">{page.cta.text}</p>
            </div>

            <Link
              href="/contact?for=home#quote"
              className="btn bg-renia-gold text-renia-green hover:bg-[#d4a431] lg:ml-auto"
            >
              {page.cta.button}
            </Link>
          </div>
        </div>
      </Section>

      {openIndex !== null ? (
        <ImageLightbox
          items={extras}
          index={openIndex}
          labels={lightboxLabels}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      ) : null}
    </main>
  );
}





