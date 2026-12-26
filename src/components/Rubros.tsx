import Image from "next/image";
import type { Textos } from "@/content";
import datos from "@/data/fotos.json";
import { Encuadre } from "./Encuadre";
import s from "./Rubros.module.css";

type Clave = keyof typeof datos;
/** Hacia dónde se recorta cada vista cuando el marco no es 16:9. */
const FOCO: Record<string, number> = { deposito: 62, supermercado: 70, panaderia: 66, farmacia: 72, cocina: 55, estacion: 40, edificio: 20 };
/** Etiquetas que van abajo del encuadre o alineadas a la derecha para no tapar a otra persona. */
const ABAJO: Record<string, number[]> = { panaderia: [1], farmacia: [0], cocina: [3] };
const DERECHA: Record<string, number[]> = { panaderia: [0], farmacia: [1], cocina: [3] };

export function Rubros({ t }: { t: Textos["rubros"] }) {
  return (
    <section className={s.rubros}>
      <div className="caja">
        <div className={s.cabeza}>
          <h2 className="titulo" data-r>{t.titulo}</h2>
          <p className="guia" data-r style={{ ["--i" as string]: 1 }}>{t.bajada}</p>
        </div>
        <ul className={s.mosaico}>
          {t.items.map((r, i) => (
            <li key={r.foto} data-r style={{ ["--i" as string]: i < 2 ? i : (i - 2) % 3 }}>
              <div className={s.vista}>
                <div className={s.cuadro} style={{ ["--foco" as string]: FOCO[r.foto] }}>
                  <Image src={`/fotos/${r.foto}.webp`} alt={r.alt} fill sizes="(max-width: 760px) 100vw, 58vw" />
                  {datos[r.foto as Clave].map((o, n) => (
                    <Encuadre key={n} caja={o.b} texto={o.b[1]! < 0.05 ? undefined : `${t.tipo[o.k as keyof typeof t.tipo]} ${o.q}%`} i={n} abajo={ABAJO[r.foto]?.includes(n)} derecha={DERECHA[r.foto]?.includes(n)} />
                  ))}
                </div>
              </div>
              <h3>{r.nombre}</h3>
              <p>{r.texto}</p>
            </li>
          ))}
        </ul>
        <p className={s.nota}>{t.nota}</p>
      </div>
    </section>
  );
}
