import { CORREO, type Textos } from "@/content";
import s from "./Partners.module.css";

export function Partners({ t }: { t: Textos["partners"] }) {
  return (
    <section className={s.partners} id="partners">
      <div className={`caja ${s.cuerpo}`}>
        <div className={s.lado}>
          <h2 className="titulo" data-r>{t.titulo}</h2>
          <p className="guia" data-r style={{ ["--i" as string]: 1 }}>{t.texto}</p>
          <p className={s.accion} data-r style={{ ["--i" as string]: 2 }}><a href={`mailto:${CORREO}?subject=${encodeURIComponent(t.asunto)}`} className="boton oscuro">{t.boton}</a></p>
        </div>
        <dl>
          {t.cifras.map(([n, x], i) => (
            <div key={n} data-r style={{ ["--i" as string]: i + 1 }}><dt>{n}</dt><dd>{x}</dd></div>
          ))}
        </dl>
        <p className={s.nota}>{t.nota}</p>
      </div>
    </section>
  );
}
