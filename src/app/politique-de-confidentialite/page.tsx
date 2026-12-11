import type { Metadata } from "next";

import LegalPage, { type LegalContent } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Renia Services",
  description:
    "Comment Renia Services collecte, utilise et protège vos données personnelles, et comment exercer vos droits.",
};

const content: Record<"en" | "fr", LegalContent> = {
  fr: {
    eyebrow: "Vos données",
    title: "Politique de confidentialité",
    intro:
      "Nous collectons le strict nécessaire pour répondre à vos demandes et organiser nos prestations. Voici comment vos données sont utilisées et protégées.",
    updated: "Dernière mise à jour : décembre 2026",
    sections: [
      {
        title: "Données collectées",
        paragraphs: [
          "Lorsque vous utilisez un formulaire du site, nous pouvons collecter votre nom, votre adresse email, votre numéro de téléphone, le nom de votre entreprise, la surface de vos locaux, le type de prestation souhaité et le contenu de votre message.",
          "Nous ne collectons aucune donnée sensible et ne demandons aucune information bancaire via le site.",
        ],
      },
      {
        title: "Finalités du traitement",
        paragraphs: [
          "Vos données sont utilisées pour répondre à vos demandes de devis ou d'information, organiser et suivre les prestations, vous contacter au sujet de votre demande et assurer le suivi de la relation client.",
          "Elles ne sont jamais vendues ni utilisées à des fins de prospection non sollicitée.",
        ],
      },
      {
        title: "Base légale",
        paragraphs: [
          "Le traitement repose sur votre consentement lorsque vous envoyez volontairement un formulaire, et sur l'exécution d'un contrat ou de mesures précontractuelles lorsque vous demandez un devis ou réservez une prestation.",
          "Il peut également reposer sur l'intérêt légitime de RENIA SERVICES à assurer le suivi de ses prestations et la sécurité de son site.",
        ],
      },
      {
        title: "Durée de conservation",
        paragraphs: [
          "Les demandes de contact et de devis sont conservées le temps nécessaire au traitement de la demande, puis pendant la durée de la relation commerciale.",
          "Les documents liés à une prestation sont conservés pendant la durée légale applicable, notamment en matière comptable et fiscale.",
        ],
      },
      {
        title: "Destinataires des données",
        paragraphs: [
          "Vos données sont accessibles aux personnes habilitées de RENIA SERVICES et, le cas échéant, à nos prestataires techniques (hébergement et messagerie électronique) agissant pour notre compte et présentant des garanties de sécurité.",
          "Aucune donnée n'est transmise à des tiers à des fins commerciales.",
        ],
      },
      {
        title: "Vos droits",
        paragraphs: [
          "Conformément à la réglementation applicable, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données.",
          "Pour exercer ces droits, écrivez à contact@reniaservices.fr. Une réponse vous sera apportée dans les délais légaux.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies et stockage de session",
        paragraphs: [
          "Le site n'utilise pas de cookies publicitaires. Un stockage de session est utilisé uniquement pour mémoriser votre choix de langue (anglais ou français) pendant votre visite ; il est effacé à la fermeture de l'onglet.",
          "Vous pouvez également supprimer ce stockage à tout moment via les paramètres de votre navigateur.",
        ],
      },
      {
        title: "Sécurité et contact",
        paragraphs: [
          "Nous mettons en œuvre des mesures techniques et organisationnelles raisonnables pour protéger vos données contre toute perte, altération ou accès non autorisé.",
          "Pour toute question relative à cette politique, contactez-nous à contact@reniaservices.fr.",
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
    eyebrow: "Your data",
    title: "Privacy policy",
    intro:
      "We collect only what is necessary to respond to your requests and organise our services. Here is how your data is used and protected.",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "Data collected",
        paragraphs: [
          "When you use a form on the site, we may collect your name, email address, telephone number, company name, the floor area of your premises, the type of service requested and the content of your message.",
          "We do not collect any sensitive data and do not ask for any bank information through the site.",
        ],
      },
      {
        title: "Purposes of processing",
        paragraphs: [
          "Your data is used to respond to your requests for quotes or information, to organise and monitor services, to contact you about your request and to manage the customer relationship.",
          "It is never sold or used for unsolicited marketing.",
        ],
      },
      {
        title: "Legal basis",
        paragraphs: [
          "Processing is based on your consent when you voluntarily submit a form, and on the performance of a contract or pre-contractual measures when you request a quote or book a service.",
          "It may also be based on RENIA SERVICES' legitimate interest in monitoring its services and securing its website.",
        ],
      },
      {
        title: "Retention period",
        paragraphs: [
          "Contact and quote requests are kept for as long as necessary to process the request, then for the duration of the business relationship.",
          "Documents relating to a service are kept for the applicable legal period, in particular for accounting and tax purposes.",
        ],
      },
      {
        title: "Recipients of the data",
        paragraphs: [
          "Your data is accessible to authorised RENIA SERVICES staff and, where applicable, to our technical providers (hosting and email) acting on our behalf and offering security guarantees.",
          "No data is transferred to third parties for commercial purposes.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "In accordance with applicable regulations, you have the right to access, rectify, erase, restrict, object to and port your data.",
          "To exercise these rights, write to contact@reniaservices.fr. A response will be provided within the legal time limits.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies and session storage",
        paragraphs: [
          "The site does not use advertising cookies. Session storage is used only to remember your language choice (English or French) during your visit; it is cleared when the tab is closed.",
          "You can also delete this storage at any time through your browser settings.",
        ],
      },
      {
        title: "Security and contact",
        paragraphs: [
          "We implement reasonable technical and organisational measures to protect your data against loss, alteration or unauthorised access.",
          "For any questions about this policy, contact us at contact@reniaservices.fr.",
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

export default function PolitiqueDeConfidentialitePage() {
  return <LegalPage content={content} />;
}
