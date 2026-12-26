import type { Metadata } from "next";
import { type Idioma, TEXTOS } from "@/content";
import legal from "@/content/legal.json";
import { Busca } from "./Busca";
import { Cierre } from "./Cierre";
import { Datos } from "./Datos";
import { Extras } from "./Extras";
import { Historia } from "./Historia";
import { type Documento, Legal } from "./Legal";
import { Partners } from "./Partners";
import { Planes } from "./Planes";
import { Portada } from "./Portada";
import { Regla } from "./Regla";
import s from "./Paginas.module.css";
import { Resumen } from "./Resumen";
import { Rubros } from "./Rubros";

type P = { idioma: Idioma };
const SITIO = "https://eficron.com";

export function Inicio({ idioma }: P) {
  const t = TEXTOS[idioma];
  const datos = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${SITIO}/#org`, name: "Eficron", url: SITIO, logo: `${SITIO}/icon-512.png`, email: "support@eficron.com" },
      {
        "@type": "SoftwareApplication", name: "Eficron", url: `${SITIO}${t.base}`, applicationCategory: "SecurityApplication", operatingSystem: "Web", inLanguage: idioma,
        description: t.meta.inicio.desc, publisher: { "@id": `${SITIO}/#org` },
        offers: t.planes.planes.map((p) => ({ "@type": "Offer", name: p.nombre, price: p.mes, priceCurrency: "USD", url: `${SITIO}${t.base}/pricing` })),
      },
    ],
  };
  return (
    <>
      <main id="contenido">
        <Portada t={t} />
        <Historia t={t} />
        <section className={`noche ${s.editor}`}>
          <div className="caja">
            <div className={s.cabeza}>
              <h2 className="titulo" data-r>{t.regla.titulo}</h2>
              <p className="guia" data-r style={{ ["--i" as string]: 1 }}>{t.regla.bajada}</p>
            </div>
            <Regla t={t.regla} tipo={t.visor.tipo.persona} />
          </div>
        </section>
        <Rubros t={t.rubros} />
        <Busca t={t.busca} />
        <Resumen t={t.resumen} />
        <Datos t={t.datos} base={t.base} />
        <Planes t={t.planes} idioma={idioma} base={t.base} />
        <Partners t={t.partners} />
      </main>
      <Cierre t={t} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
    </>
  );
}

export function Precios({ idioma }: P) {
  const t = TEXTOS[idioma];
  return (
    <>
      <main id="contenido">
        <Planes t={t.planes} idioma={idioma} base={t.base} pagina />
        <Extras t={t} />
      </main>
      <Cierre t={t} />
    </>
  );
}

export function PaginaLegal({ idioma, doc }: P & { doc: Documento }) {
  return (
    <>
      <main id="contenido"><Legal doc={doc} idioma={idioma} /></main>
      <Cierre t={TEXTOS[idioma]} breve />
    </>
  );
}

export function Perdida({ idioma }: P) {
  const t = TEXTOS[idioma];
  return (
    <>
      <main id="contenido" className={`caja ${s.perdida}`}>
        <h1>{t.noEncontrada.titulo}</h1>
        <p className="guia">{t.noEncontrada.texto}</p>
        <p><a href={t.base || "/"} className="boton oscuro">{t.noEncontrada.volver}</a></p>
      </main>
      <Cierre t={t} breve />
    </>
  );
}

/** Metadatos de cada página, con su par en el otro idioma. */
export function metadatos(idioma: Idioma, cual: "inicio" | "precios" | Documento): Metadata {
  const t = TEXTOS[idioma];
  const ruta = { inicio: "", precios: "/pricing", terms: "/terms", privacy: "/privacy", refunds: "/refunds" }[cual];
  const m = cual === "inicio" || cual === "precios" ? t.meta[cual] : { titulo: legal[idioma][cual].titulo, desc: legal[idioma][cual].previos.at(-1)! };
  const url = `${t.base}${ruta}` || "/";
  const titulo = cual === "inicio" ? m.titulo : `${m.titulo} | Eficron`;
  return {
    title: titulo,
    description: m.desc,
    alternates: { canonical: url, languages: { es: ruta || "/", en: `/en${ruta}`, "x-default": ruta || "/" } },
    openGraph: { title: titulo, description: m.desc, url, siteName: "Eficron", type: "website", locale: idioma === "es" ? "es_AR" : "en_US", images: [{ url: `/og-${idioma}.jpg`, width: 1200, height: 630, alt: `${t.hero.titulo.join(" ")}` }] },
    twitter: { card: "summary_large_image", title: titulo, description: m.desc, images: [`/og-${idioma}.jpg`] },
  };
}
