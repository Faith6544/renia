import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_SESSION_KEY,
  OLD_LANGUAGE_KEYS,
} from "@/lib/language";

import "./globals.css";

// One family for all text (headings, body, UI, forms).
const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

// Runs before first paint: clear old saved language keys, then apply only the
// current session choice (FR/EN). No localStorage, no browser language.
const languageBootstrapScript = `(function(){try{var old=${JSON.stringify(
  OLD_LANGUAGE_KEYS,
)};for(var i=0;i<old.length;i++){try{window.localStorage.removeItem(old[i]);}catch(e){}}var s=null;try{s=window.sessionStorage.getItem(${JSON.stringify(
  LANGUAGE_SESSION_KEY,
)});}catch(e){}var l=(s==="fr"||s==="en")?s:${JSON.stringify(
  DEFAULT_LANGUAGE,
)};document.documentElement.lang=l;document.documentElement.setAttribute("data-lang",l);}catch(e){document.documentElement.lang="fr";document.documentElement.setAttribute("data-lang","fr");}})();`;

export const metadata: Metadata = {
  title: "Renia Services - Nettoyage résidentiel et professionnel",
  description:
    "Renia Home et Renia Pro : nettoyage résidentiel, remises en état Airbnb et entretien de locaux professionnels. Devis gratuit.",
  openGraph: {
    title: "Renia Services - Nettoyage résidentiel et professionnel",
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
      data-lang="fr"
      suppressHydrationWarning
      className={manrope.variable}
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
