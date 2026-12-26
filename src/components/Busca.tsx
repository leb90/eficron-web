"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Textos } from "@/content";
import s from "./Busca.module.css";
import { Encuadre } from "./Encuadre";

const plano = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const SUELTAS = new Set("de del en el la los las un una y a al con que the a an in on at of and with by".split(" "));

export function Busca({ t }: { t: Textos["busca"] }) {
  const [texto, setTexto] = useState(t.lleno);
  const estan = useMemo(() => {
    const palabras = plano(texto).split(/[^a-z0-9]+/).filter((p) => p && !SUELTAS.has(p));
    return t.eventos.map((e) => {
      const donde = plano(`${e.titulo} ${e.lugar} ${e.cuando} ${e.claves}`);
      return palabras.every((p) => donde.includes(p.length > 4 ? p.replace(/e?s$/, "") : p));
    });
  }, [texto, t]);
  const n = estan.filter(Boolean).length;

  return (
    <section className={`noche ${s.busca}`}>
      <div className="caja">
        <div className={s.cabeza}>
          <h2 className="titulo" data-r>{t.titulo}</h2>
          <p className="guia" data-r style={{ ["--i" as string]: 1 }}>{t.bajada}</p>
        </div>
        <div data-ui>
          <form role="search" className={s.campo} onSubmit={(e) => e.preventDefault()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.8" /><path d="M15.6 15.6L21 21" /></svg>
            <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} aria-label={t.campo} autoComplete="off" spellCheck={false} enterKeyHint="search" />
            <p role="status">{n === 1 ? t.uno : t.varios.replace("{n}", String(n))}</p>
          </form>
          <p className={s.ideas}>
            <span>{t.pruebe}</span>
            {t.ideas.map((i) => <button key={i} type="button" aria-pressed={plano(i) === plano(texto.trim())} onClick={() => setTexto(i)}>{i}</button>)}
          </p>
          <ul className={s.muro}>
            {t.eventos.map((e, i) => (
              <li key={e.foto} data-esta={estan[i]} aria-hidden={!estan[i]}>
                <div className={s.vista}>
                  <Image src={`/fotos/${e.foto}.webp`} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" />
                  <Encuadre caja={[0.05, 0.09, 0.95, 0.91]} alerta={e.aviso} />
                </div>
                <div className={s.dato}>
                  <strong>{e.titulo}</strong>
                  <span>{e.lugar}. {e.cuando}.</span>
                  {e.aviso && <span className={s.aviso}>{t.aviso}</span>}
                </div>
              </li>
            ))}
          </ul>
          {n === 0 && <p className={s.nada}>{t.nada}</p>}
        </div>
      </div>
    </section>
  );
}
