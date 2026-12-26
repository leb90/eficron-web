import type { Metadata, Viewport } from "next";
import { Albert_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { type Idioma, TEXTOS } from "@/content";
import { Apariciones } from "./Apariciones";
import { Encabezado } from "./Encabezado";

const albert = Albert_Sans({ subsets: ["latin"], variable: "--font-albert", display: "swap" });

export const vista: Viewport = { themeColor: "#0A0B0E", width: "device-width", initialScale: 1 };
export const comunes: Metadata = {
  metadataBase: new URL("https://eficron.com"),
  applicationName: "Eficron",
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }, { url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-touch-icon.png",
  },
};

export function Armazon({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    <html lang={idioma} className={albert.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#contenido" className="saltar">{TEXTOS[idioma].saltar}</a>
        <Encabezado idioma={idioma} />
        {children}
        <Apariciones />
      </body>
    </html>
  );
}
