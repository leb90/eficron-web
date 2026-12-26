"use client";
import { useState } from "react";
import type { Textos } from "@/content";
import s from "./Resumen.module.css";

/** Clips por hora, de 0 a 23. Datos de muestra: el total y la hora pico salen de acá. */
const CLIPS = [1, 2, 6, 0, 0, 1, 3, 14, 22, 27, 31, 38, 33, 24, 20, 26, 30, 34, 29, 21, 9, 3, 1, 2];
const AVISOS = [1, 2];
const TOTAL = CLIPS.reduce((a, b) => a + b, 0);
const PICO = Math.max(...CLIPS);

export function Resumen({ t }: { t: Textos["resumen"] }) {
  const [hora, setHora] = useState<number | null>(null);
  return (
    <section className={s.resumen}>
      <div className={`caja ${s.cuerpo}`}>
        <div className={s.texto}>
          <h2 className="titulo" data-r>{t.titulo}</h2>
          <p className="guia" data-r style={{ ["--i" as string]: 1 }}>{t.bajada}</p>
          <p className={s.muestra} data-r style={{ ["--i" as string]: 2 }}>{t.muestra}</p>
        </div>
        <div className={s.parte} data-ui data-r style={{ ["--i" as string]: 1 }}>
          <div className={s.arriba}>
            <h3>{t.dia}</h3>
            <p>{t.fecha}</p>
          </div>
          <p className={s.total}><strong>{hora === null ? TOTAL : CLIPS[hora]}</strong> {t.clips}{hora !== null && ` ${t.hora.replace("{h}", String(hora).padStart(2, "0"))}`}</p>
          <div className={s.barras} role="img" aria-label={`${TOTAL} ${t.clips}`} onPointerLeave={() => setHora(null)}>
            {CLIPS.map((n, h) => (
              <span key={h} onPointerEnter={() => setHora(h)} data-aviso={AVISOS.includes(h)} data-hoy={h === hora}>
                <i style={{ height: `${Math.max(1.5, (n / PICO) * 100)}%`, ["--h" as string]: h }} />
              </span>
            ))}
          </div>
          <div className={s.eje} aria-hidden="true">{[0, 6, 12, 18].map((h) => <span key={h}>{String(h).padStart(2, "0")}:00</span>)}</div>
          <dl className={s.filas}>
            {t.filas.map(([k, v], i) => (
              <div key={k} data-aviso={i === 2}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
