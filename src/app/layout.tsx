import type { Metadata } from "next";
import { Lato, Montserrat } from "next/font/google";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from "@/lib/language";

import "./globals.css";

// Headings + UI: Montserrat. Body copy: Lato. Two families, loaded once.
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["600", "700", "800"],
});

const lato = Lato({
  subsets: ["latin", "latin-ext"],
  variable: "--font-lato",
  display: "swap",
  // Lato ships 400/700; 600 labels render with the 700 cut.
  weight: ["400", "700"],
});

// Runs in <head> before the first paint. Only the explicit saved choice under
// the current key is accepted; old keys and the browser language are ignored.
const languageBootstrapScript = `(function(){try{var s=window.localStorage.getItem(${JSON.stringify(
  LANGUAGE_STORAGE_KEY,
)});var l=s==="fr"||s==="en"?s:${JSON.stringify(
  DEFAULT_LANGUAGE,
)};document.documentElement.lang=l;document.documentElement.setAttribute("data-language",l);if(l==="en"){document.documentElement.setAttribute("data-language-pending","en");window.setTimeout(function(){document.documentElement.removeAttribute("data-language-pending")},5000)}}catch(e){document.documentElement.lang=${JSON.stringify(
  DEFAULT_LANGUAGE,
)};document.documentElement.setAttribute("data-language",${JSON.stringify(
  DEFAULT_LANGUAGE,
)})}})();`;

export const metadata: Metadata = {
  title: "Renia Services — Nettoyage résidentiel et professionnel",
  description:
    "Renia Home et Renia Pro : nettoyage résidentiel, remises en état Airbnb et entretien de locaux professionnels. Devis gratuit.",
  openGraph: {
    title: "Renia Services — Nettoyage résidentiel et professionnel",
    description:
      "Des prestations de nettoyage professionnelles, adaptées à vos besoins, pour les particuliers comme pour les professionnels.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      data-language="fr"
      suppressHydrationWarning
      className={`${montserrat.variable} ${lato.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageBootstrapScript }} />
      </head>
      <body className="min-h-svh bg-cream font-sans text-ink antialiased">
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
