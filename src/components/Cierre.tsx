import Link from "next/link";
import { APP, CORREO, type Textos } from "@/content";
import s from "./Cierre.module.css";
import { Logo } from "./Logo";

export function Cierre({ t, breve }: { t: Textos; breve?: boolean }) {
  const p = t.pie;
  return (
    <footer className={`noche ${s.cierre}`}>
      <div className="caja">
        {!breve && (
          <div className={s.final}>
            <h2 data-r>{t.cierre.titulo[0]} <br />{t.cierre.titulo[1]}</h2>
            <div data-r style={{ ["--i" as string]: 1 }}>
              <p className="guia">{t.cierre.texto}</p>
              <p className={s.acciones}>
                <a href={APP} className="boton">{t.nav.app}</a>
                <Link href={`${t.base}/pricing`} className="enlace">{t.hero.precios}</Link>
              </p>
            </div>
          </div>
        )}
        <div className={s.columnas}>
          <p className={s.empresa}>{p.empresa}</p>
          <nav aria-label={p.producto}>
            <h2>{p.producto}</h2>
            <Link href={`${t.base}/#how-it-works`}>{t.nav.como}</Link>
            <Link href={`${t.base}/pricing`}>{t.nav.precios}</Link>
            <Link href={`${t.base}/#partners`}>{t.nav.partners}</Link>
          </nav>
          <nav aria-label={p.legales}>
            <h2>{p.legales}</h2>
            <Link href={`${t.base}/terms`}>{p.terminos}</Link>
            <Link href={`${t.base}/privacy`}>{p.privacidad}</Link>
            <Link href={`${t.base}/refunds`}>{p.reembolsos}</Link>
          </nav>
          <div>
            <h2>{p.soporte}</h2>
            <a href={`mailto:${CORREO}`}>{CORREO}</a>
            <a href={`${APP}/login`}>{t.nav.ingresar}</a>
            <Link href={t.otro.base || "/"} hrefLang={t.idioma === "es" ? "en" : "es"} lang={t.idioma === "es" ? "en" : "es"}>{t.otro.nombre}</Link>
          </div>
        </div>
        <Logo className={s.gigante} />
        <div className={s.fin}>
          <p>{p.derechos}</p>
          <p>
            {p.creditos[0]}<a href="https://github.com/intel-iot-devkit/sample-videos" rel="noopener">{p.creditos[1]}</a>{p.creditos[2]}
            <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener license">{p.creditos[3]}</a>{p.creditos[4]}
          </p>
        </div>
      </div>
    </footer>
  );
}
