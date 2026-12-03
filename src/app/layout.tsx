import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from "@/lib/language";

import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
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
      className={`${dmSans.variable} ${cormorant.variable}`}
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
