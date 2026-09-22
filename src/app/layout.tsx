import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsappButton } from "@/components/whatsapp-button";
import { getSiteSettings } from "@/sanity/queries";

// Fedra Sans / Fedra Sans Condensed (Typotheque) — los archivos que pegó
// el usuario en la raíz del proyecto (Fedra-Sans/, Fedra-Condensed/).
// Nota de licencia: son OTF/TTF de escritorio, no un webfont license de
// Typotheque. Confirmar con la diseñadora/Typotheque que la licencia
// cubre uso web antes de publicar el sitio.
const fedraSans = localFont({
  variable: "--font-heading",
  display: "swap",
  src: [
    { path: "../fonts/fedra-sans/FedraSansStd-Book.otf", weight: "400", style: "normal" },
    { path: "../fonts/fedra-sans/FedraSansStd-BookItalic.otf", weight: "400", style: "italic" },
    { path: "../fonts/fedra-sans/FedraSansStd-Medium.otf", weight: "500", style: "normal" },
    { path: "../fonts/fedra-sans/FedraSansStd-Bold.otf", weight: "700", style: "normal" },
  ],
});

const fedraCondensed = localFont({
  variable: "--font-mono", // reutiliza el token ya cableado en las clases font-mono (nav, labels, captions)
  display: "swap",
  src: [
    { path: "../fonts/fedra-sans-condensed/FeSaCondStd-Book.ttf", weight: "400", style: "normal" },
    { path: "../fonts/fedra-sans-condensed/FeSaCondStd-Medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/fedra-sans-condensed/FeSaCondStd-Demi.ttf", weight: "600", style: "normal" },
  ],
});

// Prueba: Fedra Serif en los títulos grandes (h1 de hero + h2 de sección),
// para ver el contraste editorial serif/sans. Nada del comp original la
// pedía — es exploratorio, fácil de revertir si no convence.
const fedraSerif = localFont({
  variable: "--font-serif",
  display: "swap",
  src: [
    { path: "../fonts/fedra-serif/FedraSerifAPro-Book.woff2", weight: "400", style: "normal" },
    { path: "../fonts/fedra-serif/FedraSerifAPro-BookItalic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/fedra-serif/FedraSerifAPro-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/fedra-serif/FedraSerifAPro-Bold.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Grupo Ark — Arquitectura y sistemas que construyen valor",
  description:
    "Integramos arquitectura, ingeniería y comunicación visual para desarrollar proyectos en construcción en seco coherentes, funcionales y duraderos.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const siteSettings = await getSiteSettings();

  return (
    <html
      lang="es"
      className={`${fedraSans.variable} ${fedraCondensed.variable} ${fedraSerif.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <SiteHeader logo={siteSettings?.logo} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsappButton />
      </body>
    </html>
  );
}
