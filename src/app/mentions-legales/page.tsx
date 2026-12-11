import type { Metadata } from "next";

import LegalPage, { type LegalContent } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales — Renia Services",
  description:
    "Mentions légales du site Renia Services : éditeur, hébergement, propriété intellectuelle et responsabilité.",
};

const content: Record<"en" | "fr", LegalContent> = {
  fr: {
    eyebrow: "Informations légales",
    title: "Mentions légales",
    intro:
      "Les informations relatives à l'édition et à l'exploitation du site Renia Services.",
    updated: "Dernière mise à jour : décembre 2026",
    sections: [
      {
        title: "Éditeur du site",
        paragraphs: [
          "Le site reniaservices.fr est édité par RENIA SERVICES, entreprise de nettoyage résidentiel et professionnel.",
          "Contact : +33 6 14 38 36 56 — contact@reniaservices.fr.",
        ],
      },
      {
        title: "Responsable de la publication",
        paragraphs: [
          "Le responsable de la publication est le représentant légal de RENIA SERVICES.",
          "Toute demande relative au contenu du site peut être adressée à contact@reniaservices.fr.",
        ],
      },
      {
        title: "Hébergement",
        paragraphs: [
          "Le site est hébergé par un prestataire technique. Les coordonnées complètes de l'hébergeur peuvent être obtenues sur simple demande à contact@reniaservices.fr.",
        ],
      },
      {
        title: "Propriété intellectuelle",
        paragraphs: [
          "L'ensemble des éléments composant ce site (textes, visuels, logo, mise en page, éléments graphiques) est protégé par le droit de la propriété intellectuelle et demeure la propriété exclusive de RENIA SERVICES, sauf mention contraire.",
          "Toute reproduction, représentation, modification ou exploitation, totale ou partielle, sans autorisation écrite préalable est interdite.",
        ],
      },
      {
        title: "Responsabilité",
        paragraphs: [
          "RENIA SERVICES s'efforce de fournir des informations exactes et à jour. Les informations présentées sur le site sont données à titre indicatif et ne constituent pas un engagement contractuel.",
          "RENIA SERVICES ne saurait être tenue responsable des erreurs, omissions ou indisponibilités temporaires du site, ni de l'utilisation qui pourrait être faite des informations qui y figurent.",
        ],
      },
      {
        title: "Données personnelles",
        paragraphs: [
          "Le traitement des données personnelles collectées via les formulaires du site est décrit dans notre politique de confidentialité.",
          "Pour exercer vos droits ou poser une question, écrivez à contact@reniaservices.fr.",
        ],
      },
      {
        title: "Droit applicable",
        paragraphs: [
          "Le présent site et ses mentions légales sont soumis au droit français. Tout litige relève des juridictions françaises compétentes.",
        ],
      },
    ],
    contact: {
      promptBefore: "Une question sur ce document ? Écrivez-nous à",
      promptAfter: ".",
      cta: "Demander un devis →",
    },
  },
  en: {
    eyebrow: "Legal information",
    title: "Legal notice",
    intro:
      "Information about the publication and operation of the Renia Services website.",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "Website publisher",
        paragraphs: [
          "The website reniaservices.fr is published by RENIA SERVICES, a residential and professional cleaning company.",
          "Contact: +33 6 14 38 36 56 — contact@reniaservices.fr.",
        ],
      },
      {
        title: "Publication manager",
        paragraphs: [
          "The publication manager is the legal representative of RENIA SERVICES.",
          "Any request relating to the content of the site may be sent to contact@reniaservices.fr.",
        ],
      },
      {
        title: "Hosting",
        paragraphs: [
          "The site is hosted by a technical provider. The host's full contact details are available on request at contact@reniaservices.fr.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "All the elements that make up this site (texts, visuals, logo, layout and graphic elements) are protected by intellectual property law and remain the exclusive property of RENIA SERVICES, unless otherwise stated.",
          "Any reproduction, representation, modification or exploitation, in whole or in part, without prior written authorisation is prohibited.",
        ],
      },
      {
        title: "Liability",
        paragraphs: [
          "RENIA SERVICES endeavours to provide accurate and up-to-date information. The information on the site is provided for guidance only and does not constitute a contractual commitment.",
          "RENIA SERVICES cannot be held liable for errors, omissions or temporary unavailability of the site, nor for any use that may be made of the information it contains.",
        ],
      },
      {
        title: "Personal data",
        paragraphs: [
          "The processing of personal data collected through the site's forms is described in our privacy policy.",
          "To exercise your rights or ask a question, write to contact@reniaservices.fr.",
        ],
      },
      {
        title: "Governing law",
        paragraphs: [
          "This site and its legal notice are governed by French law. Any dispute falls under the jurisdiction of the competent French courts.",
        ],
      },
    ],
    contact: {
      promptBefore: "A question about this document? Write to us at",
      promptAfter: ".",
      cta: "Request a quote →",
    },
  },
};

export default function MentionsLegalesPage() {
  return <LegalPage content={content} />;
}
