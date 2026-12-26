/** Geometría y recorridos de las grabaciones. Las cajas las calculó YOLOX cuadro por cuadro; acá solo se leen. */
export type Punto = [number, number];
export type Caja = [number, number, number, number];
export type Tipo = "persona" | "auto" | "bici";

export interface Recorrido {
  id: number;
  k: string;
  /** Primer cuadro del recorrido. */
  f: number;
  /** x0, y0, x1, y1 en diezmilésimas del ancho y el alto. */
  b: number[][];
  /** Confianza, 0-100. */
  q: number[];
}

export interface Pista {
  fps: number;
  dur: number;
  zone: number[][];
  tracks: Recorrido[];
  motion: number[];
}

export interface Objeto {
  id: number;
  tipo: Tipo;
  caja: Caja;
  confianza: number;
  /** Segundos desde que apareció y hasta que se va. */
  desde: number;
  hasta: number;
  /** El punto que pisa el suelo: es el que decide si está en la zona. */
  pie: Punto;
}

export const adentro = (zona: readonly (readonly number[])[], [x, y]: Punto) => {
  let c = false;
  for (let i = 0, j = zona.length - 1; i < zona.length; j = i++) {
    const [xi, yi] = zona[i]!;
    const [xj, yj] = zona[j]!;
    if (yi! > y !== yj! > y && x < ((xj! - xi!) * (y - yi!)) / (yj! - yi!) + xi!) c = !c;
  }
  return c;
};

/** Si los pies quedan fuera del cuadro, cuenta el borde de abajo: la persona está ahí aunque no se le vean. */
const pieDe = (tipo: Tipo, [x0, y0, x1, y1]: Caja): Punto =>
  tipo === "persona" ? [(x0 + x1) / 2, Math.min(y1 - 0.012, 0.955)] : [(x0 + x1) / 2, y0 * 0.35 + y1 * 0.65];

/** Quiénes están en cuadro en el segundo `t`. */
export function objetosEn(p: Pista, t: number): Objeto[] {
  const f = t * p.fps;
  const out: Objeto[] = [];
  for (const r of p.tracks) {
    const i = f - r.f;
    const n = r.b.length;
    if (i < 0 || i > n - 1) continue;
    const a = Math.floor(i);
    const z = Math.min(n - 1, a + 1);
    const u = i - a;
    const caja = r.b[a]!.map((v, q) => (v + (r.b[z]![q]! - v) * u) / 1e4) as Caja;
    const tipo = r.k as Tipo;
    out.push({
      id: r.id,
      tipo,
      caja,
      confianza: Math.round(r.q[a]! + (r.q[z]! - r.q[a]!) * u),
      desde: i / p.fps,
      hasta: (n - 1 - i) / p.fps,
      pie: pieDe(tipo, caja),
    });
  }
  return out;
}

/** El camino recorrido en los últimos `seg` segundos, del más viejo al más nuevo. */
export function rastro(p: Pista, id: number, t: number, seg = 5): Punto[] {
  const r = p.tracks.find((x) => x.id === id);
  if (!r) return [];
  const fin = Math.min(r.b.length - 1, Math.floor(t * p.fps - r.f));
  const ini = Math.max(0, fin - Math.round(seg * p.fps));
  const out: Punto[] = [];
  for (let i = ini; i <= fin; i += 2) {
    const c = r.b[i]!.map((v) => v / 1e4) as Caja;
    if (c[3] < 0.985) out.push(pieDe(r.k as Tipo, c));
  }
  return out;
}
