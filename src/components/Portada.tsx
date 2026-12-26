import Link from "next/link";
import { APP, type Textos } from "@/content";
import s from "./Portada.module.css";
import { Visor } from "./Visor";

export function Portada({ t }: { t: Textos }) {
  return (
    <section className={`noche ${s.portada}`} id="product">
      <div className="caja">
        <div className={s.frente}>
          <h1>{t.hero.titulo[0]} <br />{t.hero.titulo[1]}</h1>
          <div className={s.lado}>
            <p>{t.hero.bajada}</p>
            <div className={s.acciones}>
              <a href={APP} className="boton">{t.nav.app}</a>
              <Link href={`${t.base}/pricing`} className="enlace">{t.hero.precios}</Link>
            </div>
          </div>
        </div>
        <Visor t={t.visor} />
        <div className={s.notas}>
          <p>{t.visor.pie}</p>
          <p>{t.hero.nota}</p>
        </div>
        <div className={s.marcas}>
          <p>{t.marcas.antes}</p>
          <ul>{t.marcas.nombres.map((n) => <li key={n}>{n}</li>)}</ul>
          <p>{t.marcas.despues}</p>
        </div>
      </div>
    </section>
  );
}
