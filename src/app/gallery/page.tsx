import type { Metadata } from "next";

import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
  title: "Notre galerie — Renia",
  description:
    "Des images illustrant les prestations de nettoyage à domicile et en locaux professionnels de Renia.",
};

export default function GalleryPage() {
  return <GalleryContent />;
}
