import type { Metadata } from "next";

import LegalPage, { type LegalContent } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Conditions générales de vente — Renia Services",
  description:
    "Conditions générales de vente des prestations de nettoyage Renia Home et Renia Pro.",
};

const content: Record<"en" | "fr", LegalContent> = {
  fr: {
    eyebrow: "Cadre contractuel",
    title: "Conditions générales de vente",
    intro:
      "Les conditions applicables aux prestations de nettoyage proposées par RENIA SERVICES aux particuliers et aux professionnels.",
    updated: "Dernière mise à jour : décembre 2026",
    sections: [
      {
        title: "Objet et champ d'application",
        paragraphs: [
          "Les présentes conditions générales de vente régissent les prestations de nettoyage et services associés proposés par RENIA SERVICES, sous les marques RENIA HOME et RENIA PRO.",
          "Elles s'appliquent à toute commande de prestation, que le client soit un particulier ou un professionnel, sauf conditions particulières convenues par écrit.",
        ],
      },
      {
        title: "Devis et commande",
        paragraphs: [
          "Toute prestation fait l'objet d'un devis préalable précisant le périmètre, la fréquence, la durée et le tarif. Le devis est gratuit et sans engagement.",
          "La commande devient ferme après acceptation du devis par le client et confirmation de la disponibilité par RENIA SERVICES.",
        ],
      },
      {
        title: "Prestations",
        paragraphs: [
          "Les prestations sont réalisées selon une checklist convenue avec le client. Le client s'engage à fournir un accès raisonnable aux locaux et, le cas échéant, l'eau et l'électricité nécessaires.",
          "Toute demande supplémentaire non prévue au devis peut faire l'objet d'un complément tarifaire accepté au préalable.",
        ],
      },
      {
        title: "Tarifs et paiement",
        paragraphs: [
          "Les tarifs sont indiqués en euros, toutes taxes comprises, et peuvent évoluer selon la surface, la fréquence et les contraintes particulières du site.",
          "Les modalités et échéances de paiement sont précisées sur la facture. Tout retard de paiement peut entraîner des pénalités conformément à la réglementation applicable.",
        ],
      },
      {
        title: "Annulation et report",
        paragraphs: [
          "Toute annulation ou demande de report doit être signalée dans les meilleurs délais afin de permettre la réorganisation du planning.",
          "Les conditions d'annulation applicables, notamment en cas d'annulation tardive, sont précisées dans le devis ou la confirmation de réservation.",
        ],
      },
      {
        title: "Obligations et responsabilité",
        paragraphs: [
          "RENIA SERVICES s'engage à réaliser ses prestations avec soin et professionnalisme, dans le respect des règles d'hygiène et de sécurité applicables.",
          "La responsabilité de RENIA SERVICES ne saurait être engagée en cas de dommage résultant d'un défaut d'information sur les locaux, les matériaux ou les objets présents sur place.",
        ],
      },
      {
        title: "Réclamations",
        paragraphs: [
          "Toute réclamation doit être adressée dans les meilleurs délais à contact@reniaservices.fr, en précisant la prestation concernée et les éléments permettant d'en apprécier le bien-fondé.",
          "Nous nous engageons à examiner chaque réclamation et à rechercher une solution amiable.",
        ],
      },
      {
        title: "Droit applicable et litiges",
        paragraphs: [
          "Les présentes conditions sont soumises au droit français. En cas de litige, les parties rechercheront une solution amiable avant toute action judiciaire.",
          "À défaut d'accord, les juridictions françaises compétentes seront saisies.",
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
    eyebrow: "Contractual framework",
    title: "Terms and conditions of sale",
    intro:
      "The conditions applicable to the cleaning services offered by RENIA SERVICES to individuals and professionals.",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "Purpose and scope",
        paragraphs: [
          "These general terms and conditions of sale govern the cleaning services and related services offered by RENIA SERVICES under the RENIA HOME and RENIA PRO brands.",
          "They apply to any service order, whether the customer is an individual or a professional, unless special conditions are agreed in writing.",
        ],
      },
      {
        title: "Quote and order",
        paragraphs: [
          "Every service is preceded by a quote specifying the scope, frequency, duration and price. The quote is free and without obligation.",
          "The order becomes firm once the client accepts the quote and RENIA SERVICES confirms availability.",
        ],
      },
      {
        title: "Services",
        paragraphs: [
          "Services are carried out according to a checklist agreed with the client. The client undertakes to provide reasonable access to the premises and, where applicable, the water and electricity required.",
          "Any additional request not included in the quote may be subject to an additional charge accepted in advance.",
        ],
      },
      {
        title: "Prices and payment",
        paragraphs: [
          "Prices are stated in euros, including all taxes, and may vary according to the surface area, frequency and particular constraints of the site.",
          "Payment terms and due dates are specified on the invoice. Any late payment may result in penalties in accordance with applicable regulations.",
        ],
      },
      {
        title: "Cancellation and postponement",
        paragraphs: [
          "Any cancellation or request to postpone must be reported as soon as possible so that the schedule can be reorganised.",
          "The applicable cancellation conditions, in particular in the event of late cancellation, are specified in the quote or booking confirmation.",
        ],
      },
      {
        title: "Obligations and liability",
        paragraphs: [
          "RENIA SERVICES undertakes to carry out its services with care and professionalism, in compliance with applicable health and safety rules.",
          "RENIA SERVICES cannot be held liable for damage resulting from a lack of information about the premises, materials or objects present on site.",
        ],
      },
      {
        title: "Complaints",
        paragraphs: [
          "Any complaint must be sent as soon as possible to contact@reniaservices.fr, specifying the service concerned and the information needed to assess its merits.",
          "We undertake to examine every complaint and to seek an amicable solution.",
        ],
      },
      {
        title: "Governing law and disputes",
        paragraphs: [
          "These terms are governed by French law. In the event of a dispute, the parties will seek an amicable solution before any legal action.",
          "Failing agreement, the competent French courts will have jurisdiction.",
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

export default function CgvPage() {
  return <LegalPage content={content} />;
}
