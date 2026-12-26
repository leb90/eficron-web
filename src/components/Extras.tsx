import Image from "next/image";
import Link from "next/link";
import type { Textos } from "@/content";
import datos from "@/data/fotos.json";
import { Encuadre } from "./Encuadre";
import s from "./Extras.module.css";

/** Una vista por servicio, en el mismo orden que los textos. */
const VISTAS = ["porton", "edificio", "supermercado", "cerco"] as const;

export function Extras({ t }: { t: Textos }) {
  const e = t.extras, f = t.facturacion;
  return (
    <>
      <section className={s.extras}>
        <div className="caja">
          <div className={s.cabeza}>
            <h2 className="titulo" data-r>{e.titulo}</h2>
            <p className="guia" data-r style={{ ["--i" as string]: 1 }}>{e.bajada}</p>
          </div>
          <div className={s.grupos}>
            {e.grupos.map((g, i) => (
              <div key={g.titulo} data-r style={{ ["--i" as string]: i % 2 }}>
                <div className={s.vista} aria-hidden="true">
                  <div>
                    <Image src={`/fotos/${VISTAS[i]}.webp`} alt="" fill sizes="(max-width: 860px) 100vw, 48vw" />
                    {datos[VISTAS[i]!].map((o, n) => <Encuadre key={n} caja={o.b} i={n} />)}
                  </div>
                </div>
                <h3>{g.titulo}</h3>
                <p>{g.texto}</p>
                <dl>{g.filas.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={s.referido}>
        <div className={`caja ${s.dos}`}>
          <h2 className="titulo" data-r>{e.referido.titulo}</h2>
          <p className="guia" data-r style={{ ["--i" as string]: 1 }}>{e.referido.texto}</p>
        </div>
      </section>
      <section className={s.preguntas}>
        <div className={`caja ${s.dos}`}>
          <div className={s.factura}>
            <h2 className="titulo" data-r>{t.preguntas.titulo}</h2>
            <div data-r style={{ ["--i" as string]: 1 }}>
              <h3>{f.titulo}</h3>
              <p>
                {f.texto[0]}<Link href={`${t.base}/refunds`} className="enlace">{f.texto[1]}</Link>{f.texto[2]}
                <Link href={`${t.base}/terms`} className="enlace">{f.texto[3]}</Link>{f.texto[4]}
              </p>
            </div>
          </div>
          <div>
            {t.preguntas.items.map(([q, a], i) => (
              <details key={q} open={i === 0} name="preguntas">
                <summary><h3>{q}</h3><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7.5l6 6 6-6" /></svg></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
