"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Textos } from "@/content";
import { GRABACIONES } from "@/lib/grabaciones";
import { objetosEn } from "@/lib/pista";
import { Encuadre } from "./Encuadre";
import s from "./Historia.module.css";

const g = GRABACIONES.deposito!;
const CUADROS: [string, number][] = [["2", 2], ["entra", 4.6], ["9", 9], ["16", 16], ["25", 25.5]];
const PERSONA = objetosEn(g.pista, 4.6)[0]!.caja;

function Escena({ t, paso }: { t: Textos; paso: number }) {
  const h = t.historia;
  return (
    <div className={s.escena} data-paso={paso} data-ui>
      <div className={s.foto}>
        <Image src="/clips/deposito.jpg" alt="" fill sizes="(max-width: 960px) 100vw, 58vw" />
        <svg className={s.zona} viewBox="0 0 160 90" aria-hidden="true">
          <polygon points={g.pista.zone.map(([x, y]) => `${x! * 160},${y! * 90}`).join(" ")} />
        </svg>
        <Encuadre caja={PERSONA} texto={paso >= 2 ? t.visor.camaras[0]!.enZona : `${t.visor.tipo.persona} 94%`} alerta={paso >= 2} />
        <p className={s.rotulo}>{h.camara}</p>
        <p className={s.hora}>02:14:09</p>
      </div>

      <div className={`${s.bajo} ${s.barra}`} aria-hidden={paso !== 0}>
        <svg viewBox={`0 0 ${g.pista.motion.length * 4} 40`} preserveAspectRatio="none" aria-hidden="true">
          {g.pista.motion.map((m, i) => <rect key={i} x={i * 4 + 0.6} y={40 - (3 + m * 35)} width={2.8} height={3 + m * 35} />)}
        </svg>
      </div>

      <div className={`${s.bajo} ${s.cuadros}`} aria-hidden={paso !== 1}>
        <p>{h.cuadros}</p>
        <div>
          {CUADROS.map(([n, seg]) => (
            <span key={n}>
              <Image src={`/fotos/cuadro-dep-${n}.webp`} alt="" fill sizes="160px" />
              {objetosEn(g.pista, seg).map((o) => <Encuadre key={o.id} caja={o.caja} />)}
            </span>
          ))}
        </div>
      </div>

      <div className={`${s.bajo} ${s.regla}`} aria-hidden={paso !== 2}>
        <dl>
          {h.regla.filas.map(([que, valor, dato]) => (
            <div key={que}>
              <dt>{que}</dt>
              <dd>{valor}</dd>
              <dd className={s.si}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.6 3.6L13.5 4.5" /></svg>{dato}</dd>
            </div>
          ))}
        </dl>
        <p>{h.regla.resultado}</p>
      </div>

      <div className={s.wsp} aria-hidden={paso !== 3}>
        <ul aria-label={h.wsp.alt}>
          {h.wsp.lineas.map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}</li>)}
        </ul>
        <p className={s.pie}><span>{h.wsp.pie}</span><time>{h.wsp.hora}</time></p>
        <p className={s.ver}>{h.wsp.boton}</p>
      </div>
    </div>
  );
}

/** La misma grabación pasa por los cuatro momentos mientras se lee. */
export function Historia({ t }: { t: Textos }) {
  const [paso, setPaso] = useState(0);
  const lista = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const items = [...lista.current!.children];
    const mira = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setPaso(items.indexOf(e.target));
    }, { rootMargin: "-48% 0px -48% 0px" });
    items.forEach((i) => mira.observe(i));
    return () => mira.disconnect();
  }, []);

  return (
    <section className={s.historia} id="how-it-works">
      <div className="caja">
        <h2 className="titulo" data-r>{t.historia.titulo}</h2>
        <div className={s.cuerpo}>
          <ol ref={lista} className={s.pasos}>
            {t.historia.pasos.map((p, i) => (
              <li key={p.titulo} data-activo={i === paso}>
                <div data-r className={s.texto}>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
                <div className={s.propia}><Escena t={t} paso={i} /></div>
              </li>
            ))}
          </ol>
          <div className={s.fija}><div><Escena t={t} paso={paso} /></div></div>
        </div>
      </div>
    </section>
  );
}
