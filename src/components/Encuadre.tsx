import s from "./Encuadre.module.css";

/** Las esquinas del logo alrededor de alguien. La caja va en fracciones del cuadro. */
export function Encuadre({ caja, texto, alerta, i = 0, abajo, derecha }: { caja: readonly number[]; texto?: string; alerta?: boolean; i?: number; abajo?: boolean; derecha?: boolean }) {
  const [x0, y0, x1, y1] = caja as [number, number, number, number];
  const pct = (v: number) => `${(v * 100).toFixed(2)}%`;
  return (
    <span
      className={`${s.marco} ${alerta ? s.alerta : ""}`}
      style={{ left: pct(x0 - 0.006), top: pct(y0 - 0.01), width: pct(x1 - x0 + 0.012), height: pct(y1 - y0 + 0.02), ["--n" as string]: i, zIndex: 9 - i }}
      aria-hidden="true"
    >
      {[0, 1, 2, 3].map((q) => (
        <svg key={q} viewBox="3 3 35 35" className={s.esquina} data-q={q}>
          <path d="M34 7H15Q7 7 7 15V34" fill="none" stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
      {texto && <span className={`${s.texto} ${abajo ? s.abajo : ""} ${derecha ? s.derecha : ""}`}>{texto}</span>}
    </span>
  );
}
