"use client";
import Link from "next/link";
import { type ReactNode, useState } from "react";
import { APP, type Idioma, type Textos } from "@/content";
import s from "./Planes.module.css";

export function Planes({ t, idioma, base, pagina, children }: { t: Textos["planes"]; idioma: Idioma; base: string; pagina?: boolean; children?: ReactNode }) {
  const [anual, setAnual] = useState(false);
  const n = (x: number) => x.toLocaleString(idioma === "es" ? "de-DE" : "en-US");
  const H = pagina ? "h1" : "h2";
  const boton = (p: string, i: number) => (
    <a href={APP} className={i === 1 ? "boton" : "boton oscuro"} aria-label={t.abrirPlan.replace("{p}", p)}>{t.abrir}</a>
  );
  const precio = (p: Textos["planes"]["planes"][number]) => (
    <p className={s.precio}><strong>US${n(anual ? p.anio : p.mes)}</strong> <span>{anual ? t.porAnio : t.porMes}</span></p>
  );
  const notas = (
    <>
      <p>{t.impuestos}</p>
      {!pagina && <p><Link href={`${base}/pricing`} className="enlace">{t.detalle}</Link></p>}
    </>
  );
  return (
    <section className={`${s.planes} ${pagina ? s.pagina : ""}`} id={pagina ? undefined : "pricing"}>
      <div className="caja">
        <div className={s.cabeza}>
          <div>
            <H className="titulo" data-r>{pagina ? t.tituloPagina : t.titulo}</H>
            <p className={`guia ${s.bajada}`} data-r style={{ ["--i" as string]: 1 }}>{t.bajada}</p>
          </div>
          <div className={s.ciclo} role="group" aria-label={t.ciclo} data-r style={{ ["--i" as string]: 2 }}>
            <button type="button" aria-pressed={!anual} onClick={() => setAnual(false)}>{t.mensual}</button>
            <button type="button" aria-pressed={anual} onClick={() => setAnual(true)}>{t.anual}</button>
          </div>
        </div>

        <table className={s.tabla} data-r>
          <thead>
            <tr>
              <th scope="col" className={s.que}><span className="oculto">{t.comparado}</span>{notas}</th>
              {t.planes.map((p, i) => (
                <th key={p.nombre} scope="col" data-pro={i === 1}>
                  <span className={s.nombre}>{p.nombre}</span>
                  {precio(p)}
                  <p className={s.para}>{p.para}</p>
                  {boton(p.nombre, i)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.filas.map((f) => (
              <tr key={f.que}>
                <th scope="row">{f.que}</th>
                {f.valores.map((v, i) => <td key={i} data-pro={i === 1}>{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>

        <div className={s.pila}>
          {t.planes.map((p, i) => (
            <div key={p.nombre} data-pro={i === 1} data-r>
              <p className={s.nombre}>{p.nombre}</p>
              {precio(p)}
              <p className={s.para}>{p.para}</p>
              <dl>{t.filas.map((f) => <div key={f.que}><dt>{f.que}</dt><dd>{f.valores[i]}</dd></div>)}</dl>
              {boton(p.nombre, i)}
            </div>
          ))}
        </div>

        <div className={s.pie}>
          {notas}
        </div>
        {children}
      </div>
    </section>
  );
}
