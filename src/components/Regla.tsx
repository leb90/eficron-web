"use client";
import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import type { Textos } from "@/content";
import { GRABACIONES } from "@/lib/grabaciones";
import { adentro, objetosEn, type Punto } from "@/lib/pista";
import { COLOR, encuadre, etiqueta, lente, punto, zona } from "@/lib/trazo";
import { useGrabacion } from "@/lib/usar-grabacion";
import s from "./Regla.module.css";

const g = GRABACIONES.salon!;
const INICIAL = g.pista.zone as Punto[];
const GRABADO = 17 + 42 / 60;
const HORAS = Array.from({ length: 24 }, (_, i) => i);
const corre = (a: number, b: number) => (a === b ? true : a < b ? GRABADO >= a && GRABADO < b : GRABADO >= a || GRABADO < b);

export function Regla({ t, tipo }: { t: Textos["regla"]; tipo: string }) {
  const [pts, setPts] = useState<Punto[]>(INICIAL);
  const [desde, setDesde] = useState(14);
  const [hasta, setHasta] = useState(20);
  const [cuantos, setCuantos] = useState(1);
  const [marco, setMarco] = useState({ w: 16, h: 9 });
  const video = useRef<HTMLVideoElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const antes = useRef(-1);
  const enHora = corre(desde, hasta);

  const { repintar } = useGrabacion(
    video,
    lienzo,
    (c, _v, seg, w, h) => {
      const L = lente(w, h, ...g.foco);
      const chico = w < 560, grosor = chico ? 2.2 : 3;
      const objs = objetosEn(g.pista, seg).sort((a, b) => a.pie[1] - b.pie[1]);
      const n = objs.filter((o) => adentro(pts, o.pie)).length;
      zona(c, L, pts, enHora ? (n ? COLOR.alerta : COLOR.claro) : COLOR.claro, enHora && n > 0, chico ? 1.6 : 2.2);
      const letra = getComputedStyle(document.body).fontFamily;
      for (const o of objs) {
        const mal = enHora && adentro(pts, o.pie);
        const color = mal ? COLOR.alerta : COLOR.marca;
        punto(c, L, o.pie, color, grosor * 1.8, 1);
        const en = encuadre(c, L, o.caja, color, o.desde || 9, o.hasta || 9, grosor);
        if (!chico || mal) etiqueta(c, L, tipo, en, mal ? COLOR.alertaFondo : COLOR.marca, mal ? COLOR.claro : COLOR.tinta, chico ? 11.5 : 13.5, letra);
      }
      if (n !== antes.current) { antes.current = n; setCuantos(n); }
    },
    6,
  );

  useEffect(() => repintar(), [pts, enHora, repintar]);
  useEffect(() => {
    const l = lienzo.current!;
    const mide = new ResizeObserver(() => setMarco({ w: l.clientWidth, h: l.clientHeight }));
    mide.observe(l);
    return () => mide.disconnect();
  }, []);

  const L = lente(marco.w, marco.h, ...g.foco);
  const fija = (v: number) => Math.min(0.995, Math.max(0.005, v));
  const mover = (i: number, u: number, v: number) => setPts((p) => p.map((q, j) => (j === i ? [fija(u), fija(v)] : q)));
  const arrastra = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = lienzo.current!.getBoundingClientRect();
    const x = Math.min(r.width - 8, Math.max(8, e.clientX - r.left)), y = Math.min(r.height - 8, Math.max(8, e.clientY - r.top));
    mover(i, L.invX(x), L.invY(y));
  };
  const teclas = (i: number) => (e: KeyboardEvent) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const paso = e.shiftKey ? 0.05 : 0.015;
    mover(i, pts[i]![0] + d[0]! * paso, pts[i]![1] + d[1]! * paso);
  };

  const estado = !enHora ? "fuera" : cuantos ? "si" : "no";
  const frase = estado === "fuera" ? t.fuera : estado === "no" ? t.no : cuantos === 1 ? t.si.uno : t.si.varios.replace("{n}", String(cuantos));
  const hora = (h: number) => `${String(h).padStart(2, "0")}:00`;
  const movida = pts !== INICIAL;

  return (
    <div className={s.regla} data-ui>
      <div className={s.pantalla}>
        <video ref={video} src="/clips/salon.mp4" poster="/clips/salon.jpg" style={{ objectPosition: `${g.foco[0] * 100}% ${g.foco[1] * 100}%` }} width={1280} height={720} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
        <canvas ref={lienzo} aria-hidden="true" />
        <p className={s.rotulo}>{t.camara}</p>
        {pts.map(([u, v], i) => (
          <button
            key={i}
            type="button"
            className={s.esquina}
            style={{ left: Math.min(marco.w - 10, Math.max(10, L.x(u))), top: Math.min(marco.h - 10, Math.max(10, L.y(v))) }}
            aria-label={t.esquina.replace("{n}", String(i + 1))}
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={arrastra(i)}
            onKeyDown={teclas(i)}
          />
        ))}
      </div>
      <div className={s.lado}>
        <p className={s.frase}>
          {t.frase.a}{" "}
          <select value={desde} onChange={(e) => setDesde(+e.target.value)} aria-label={t.desde}>{HORAS.map((h) => <option key={h} value={h}>{hora(h)}</option>)}</select>{" "}
          <span className={s.junto}>{t.frase.b} <select value={hasta} onChange={(e) => setHasta(+e.target.value)} aria-label={t.hasta}>{HORAS.map((h) => <option key={h} value={h}>{hora(h)}</option>)}</select>{t.frase.c}</span>
        </p>
        <div>
          <p className={s.estado} data-estado={estado} role="status">{frase}</p>
          <p className={s.nota}>
            {t.grabado}.{" "}
            <button type="button" className="enlace" onClick={() => { setPts(INICIAL); setDesde(14); setHasta(20); }} disabled={!movida && desde === 14 && hasta === 20}>{t.volver}</button>
          </p>
        </div>
      </div>
    </div>
  );
}
