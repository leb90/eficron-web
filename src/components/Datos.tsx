import Link from "next/link";
import type { Textos } from "@/content";
import s from "./Datos.module.css";

export function Datos({ t, base }: { t: Textos["datos"]; base: string }) {
  return (
    <section className={s.datos}>
      <div className={`caja ${s.cuerpo}`}>
        <div className={s.lado}>
          <h2 className="titulo" data-r>{t.titulo}</h2>
          <p className="guia" data-r style={{ ["--i" as string]: 1 }}>{t.bajada}</p>
          <p data-r style={{ ["--i" as string]: 2 }}><Link href={`${base}/privacy`} className="enlace">{t.politica}</Link></p>
        </div>
        <dl>
          {t.items.map((d, i) => (
            <div key={d.titulo} data-r style={{ ["--i" as string]: i % 2 }}><dt>{d.titulo}</dt><dd>{d.texto}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
