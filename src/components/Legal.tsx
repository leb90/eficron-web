import { CORREO, type Idioma, TEXTOS } from "@/content";
import legal from "@/content/legal.json";
import s from "./Legal.module.css";

export type Documento = keyof (typeof legal)["es"];
type Bloque = { p?: string; ul?: string[] };

function Texto({ x, lista }: { x: string; lista?: boolean }) {
  const cabeza = lista ? /^[^:.]{3,120}:/.exec(x)?.[0] : undefined;
  const resto = (cabeza ? x.slice(cabeza.length) : x).split(CORREO);
  return (
    <>
      {cabeza && <strong>{cabeza}</strong>}
      {resto.map((r, i) => <span key={i}>{i > 0 && <a href={`mailto:${CORREO}`} className="enlace">{CORREO}</a>}{r}</span>)}
    </>
  );
}

export function Legal({ doc, idioma }: { doc: Documento; idioma: Idioma }) {
  const d = legal[idioma][doc];
  return (
    <article className={`caja ${s.legal}`}>
      <h1>{d.titulo}</h1>
      <nav aria-label={TEXTOS[idioma].legal.contenido}>
        <h2>{TEXTOS[idioma].legal.contenido}</h2>
        <ul>{d.secciones.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.titulo}</a></li>)}</ul>
      </nav>
      <div className={s.texto}>
        <div className={s.previos}>{d.previos.map((p) => <p key={p}><Texto x={p} /></p>)}</div>
        {d.secciones.map((x) => (
          <section key={x.id} id={x.id}>
            <h2>{x.titulo}</h2>
            {(x.bloques as Bloque[]).map((b, i) => b.p
              ? <p key={i}><Texto x={b.p} /></p>
              : <ul key={i}>{b.ul!.map((l) => <li key={l}><Texto x={l} lista /></li>)}</ul>)}
          </section>
        ))}
      </div>
    </article>
  );
}
