"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Textos } from "@/content";
import { GRABACIONES, reloj } from "@/lib/grabaciones";
import { adentro, objetosEn, rastro } from "@/lib/pista";
import { camino, COLOR, encuadre, etiqueta, lente, Movimiento, punto, zona } from "@/lib/trazo";
import { useGrabacion } from "@/lib/usar-grabacion";
import s from "./Visor.module.css";

type Capa = "personas" | "movimiento" | "zona";

export function Visor({ t }: { t: Textos["visor"] }) {
  const [cual, setCual] = useState(0);
  const [capas, setCapas] = useState<Record<Capa, boolean>>({ personas: true, movimiento: true, zona: true });
  const [evento, setEvento] = useState(-1);
  const cam = t.camaras[cual]!;
  const g = GRABACIONES[cam.id]!;

  const video = useRef<HTMLVideoElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const hora = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const linea = useRef<HTMLInputElement>(null);
  const mov = useRef<Movimiento | null>(null);
  const activo = useRef(-1);

  const { corre, alternar, arrancar, repintar, seguir } = useGrabacion(
    video,
    lienzo,
    (c, v, seg, w, h) => {
      const chico = w < 560;
      const L = lente(w, h, ...g.foco);
      const grosor = chico ? 2.2 : 3;
      if (capas.movimiento && v.readyState >= 2) {
        mov.current ??= new Movimiento();
        mov.current.leer(v, seg);
        mov.current.dibujar(c, L, COLOR.marca);
      }
      const objs = objetosEn(g.pista, seg).sort((a, b) => a.pie[1] - b.pie[1]);
      const cumple = (o: (typeof objs)[number]) => g.avisa.includes(o.tipo) && adentro(g.pista.zone, o.pie);
      if (capas.zona && g.avisa.length) zona(c, L, g.pista.zone, objs.some(cumple) ? COLOR.alerta : COLOR.claro, objs.some(cumple), chico ? 1.4 : 2);
      if (capas.personas) {
        const letra = getComputedStyle(document.body).fontFamily;
        for (const o of objs) {
          const mal = cumple(o) && capas.zona;
          const color = mal ? COLOR.alerta : COLOR.marca;
          camino(c, L, rastro(g.pista, o.id, seg), color, grosor * 0.9);
          if (o.pie[1] < 0.97) punto(c, L, o.pie, color, grosor * 1.7, Math.min(1, o.hasta * 4));
          const en = encuadre(c, L, o.caja, color, o.desde, o.hasta, grosor);
          etiqueta(c, L, mal ? cam.enZona : `${t.tipo[o.tipo]} ${o.confianza}%`, en, mal ? COLOR.alertaFondo : COLOR.marca, mal ? COLOR.claro : COLOR.tinta, chico ? 11.5 : 13.5, letra);
        }
      }
      // El reloj, la línea de tiempo y la lista van por fuera de React: cambian en cada cuadro.
      if (hora.current) hora.current.textContent = reloj(cam.hora, seg);
      if (cursor.current) cursor.current.style.left = `${(seg / g.pista.dur) * 100}%`;
      if (linea.current && document.activeElement !== linea.current) linea.current.value = String(seg);
      let n = -1;
      cam.eventos.forEach((e, i) => { if (seg >= e.t - 0.25) n = i; });
      if (n !== activo.current) { activo.current = n; setEvento(n); }
    },
    4.6,
  );

  useEffect(() => { mov.current = null; repintar(); }, [cual, capas, repintar]);

  const ir = useCallback((seg: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = Math.min(g.pista.dur - 0.05, Math.max(0, seg));
    seguir();
  }, [g, seguir]);

  const elegir = (i: number) => {
    if (i === cual) return;
    arrancar();
    activo.current = -1;
    setEvento(-1);
    setCual(i);
  };

  return (
    <div className={s.visor} data-ui role="group" aria-label={t.titulo}>
      <div className={s.pantalla}>
        <video
          ref={video}
          src={`/clips/${cam.id}.mp4`}
          poster={`/clips/${cam.id}.jpg`}
          style={{ objectPosition: `${g.foco[0] * 100}% ${g.foco[1] * 100}%` }}
          width={1440}
          height={810}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
        <canvas ref={lienzo} aria-hidden="true" />
        <p className={s.rotulo}>{cam.nombre}</p>
        <p className={s.reloj}><span ref={hora}>{cam.hora}</span></p>
      </div>

      <div className={s.control}>
        <button type="button" className={s.play} onClick={alternar} aria-label={corre ? t.pausar : t.reproducir}>
          <svg viewBox="0 0 20 20" aria-hidden="true">{corre ? <path d="M4 3h4v14H4zM12 3h4v14h-4z" /> : <path d="M5 2.5v15L17.5 10z" />}</svg>
        </button>
        <div className={s.tiempo}>
          <svg viewBox={`0 0 ${g.pista.motion.length * 4} 40`} preserveAspectRatio="none" aria-hidden="true">
            {g.pista.motion.map((m, i) => {
              const alto = 3 + m * 34;
              const seg = (i / g.pista.motion.length) * g.pista.dur;
              const alerta = objetosEn(g.pista, seg).some((o) => g.avisa.includes(o.tipo) && adentro(g.pista.zone, o.pie));
              return <rect key={i} x={i * 4 + 0.6} y={40 - alto} width={2.8} height={alto} className={alerta ? s.roja : undefined} />;
            })}
          </svg>
          <span ref={cursor} className={s.cursor} />
          <input ref={linea} type="range" min={0} max={g.pista.dur} step={0.1} defaultValue={0} aria-label={t.tiempo} onChange={(e) => ir(Number(e.target.value))} />
        </div>
        <div className={s.capas} role="group" aria-label={t.capasTitulo}>
          {(Object.keys(capas) as Capa[]).map((k) => (
            <button key={k} type="button" aria-pressed={capas[k]} disabled={k === "zona" && !g.avisa.length} onClick={() => setCapas({ ...capas, [k]: !capas[k] })}>{t.capas[k]}</button>
          ))}
        </div>
      </div>

      <div className={s.panel}>
        <div className={s.lista}>
          <h2 className={s.cabeza}>{t.eventos}</h2>
          <ul>
            {cam.eventos.map((e, i) => (
              <li key={cam.id + e.t}>
                <button type="button" className={s.evento} data-activo={i === evento} data-tipo={e.tipo} onClick={() => ir(e.t)}>
                  <Image src={`/fotos/${e.foto}.webp`} alt="" width={176} height={99} sizes="96px" />
                  <span>
                    <strong>{e.titulo}</strong>
                    <span className={s.detalle}><time>{reloj(cam.hora, e.t)}</time> {e.detalle}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.camaras}>
          <h2 className={s.cabeza}>{t.otras}</h2>
          <div>
            {t.camaras.map((c, i) => (
              <button key={c.id} type="button" aria-pressed={i === cual} onClick={() => elegir(i)}>
                <Image src={`/clips/${c.id}.jpg`} alt="" width={240} height={135} sizes="130px" />
                <span>{c.nombre}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
