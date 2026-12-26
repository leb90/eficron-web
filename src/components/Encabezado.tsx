"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { APP, type Idioma, TEXTOS } from "@/content";
import s from "./Encabezado.module.css";
import { Logo } from "./Logo";

export function Encabezado({ idioma }: { idioma: Idioma }) {
  const t = TEXTOS[idioma];
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const limpia = idioma === "en" ? ruta.replace(/^\/en/, "") : ruta;
  const otra = `${t.otro.base}${limpia === "/" ? "" : limpia}` || "/";
  const lang = idioma === "es" ? "en" : "es";

  useEffect(() => setAbierto(false), [ruta]);
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [abierto]);

  const enlaces = [
    [`${t.base}/#product`, t.nav.producto],
    [`${t.base}/#how-it-works`, t.nav.como],
    [`${t.base}/pricing`, t.nav.precios],
    [`${t.base}/#partners`, t.nav.partners],
  ] as const;

  return (
    <header className={`noche ${s.barra}`}>
      <div className={`caja ${s.fila}`}>
        <Link href={t.base || "/"} className={s.logo} aria-label="Eficron">
          <Logo />
        </Link>
        <nav className={s.nav} aria-label={t.nav.principal}>
          {enlaces.map(([h, n]) => (
            <Link key={h} href={h} aria-current={h.endsWith("/pricing") && limpia === "/pricing" ? "page" : undefined}>{n}</Link>
          ))}
        </nav>
        <div className={s.lado}>
          <Link href={otra} hrefLang={lang} lang={lang} className={s.idioma} aria-label={t.otro.nombre}>{t.otro.corto}</Link>
          <a href={`${APP}/login`} className={s.ingresar}>{t.nav.ingresar}</a>
          <a href={APP} className={`boton ${s.app}`}>{t.nav.app}</a>
          <button type="button" className={s.menu} aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)}>
            {abierto ? t.nav.cerrar : t.nav.menu}
          </button>
        </div>
      </div>
      <div id="menu" className={s.panel} hidden={!abierto}>
        <nav aria-label={t.nav.menu} className="caja">
          {enlaces.map(([h, n]) => (
            <Link key={h} href={h} onClick={() => setAbierto(false)}>{n}</Link>
          ))}
          <a href={`${APP}/login`}>{t.nav.ingresar}</a>
          <Link href={otra} hrefLang={lang} lang={lang}>{t.otro.nombre}</Link>
        </nav>
      </div>
    </header>
  );
}
