/** Todo lo que se dibuja encima de la grabación. El encuadre usa la geometría del logo de Eficron. */
import type { Caja, Punto } from "./pista";

export const COLOR = { marca: "#2DD4BF", tinta: "#0A0B0E", alerta: "#FF5247", alertaFondo: "#D92D20", claro: "#FFFFFF" };

/** Cómo cae el video dentro de su marco con object-fit: cover. */
export interface Lente {
  w: number;
  h: number;
  x: (u: number) => number;
  y: (v: number) => number;
  invX: (px: number) => number;
  invY: (py: number) => number;
}

export function lente(w: number, h: number, focoX = 0.5, focoY = 0.5, aspecto = 16 / 9): Lente {
  const W = Math.max(w, h * aspecto);
  const H = W / aspecto;
  const ox = (w - W) * focoX;
  const oy = (h - H) * focoY;
  return { w, h, x: (u) => ox + u * W, y: (v) => oy + v * H, invX: (px) => (px - ox) / W, invY: (py) => (py - oy) / H };
}

const suave = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

/** Cuatro esquinas: en el logo el brazo mide 27/100, el radio 8/100 y el trazo termina redondo. */
export function encuadre(c: CanvasRenderingContext2D, L: Lente, caja: Caja, color: string, desde: number, hasta: number, grosor: number) {
  const entra = suave(desde / 0.45);
  const sale = suave(hasta / 0.25);
  const abre = 1 + (1 - entra) * 0.34;
  const x0 = L.x(caja[0]), x1 = L.x(caja[2]), y0 = L.y(caja[1]), y1 = L.y(caja[3]);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const pad = grosor * 2.2;
  const w = ((x1 - x0) / 2 + pad) * abre, h = ((y1 - y0) / 2 + pad) * abre;
  const m = Math.min(w, h) * 2;
  const brazo = Math.max(9, m * 0.27), r = Math.max(4, m * 0.08);
  c.globalAlpha = entra * sale;
  c.lineWidth = grosor;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.strokeStyle = color;
  c.beginPath();
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
    const X = cx + sx * w, Y = cy + sy * h;
    c.moveTo(X - sx * brazo, Y);
    c.lineTo(X - sx * r, Y);
    c.quadraticCurveTo(X, Y, X, Y - sy * r);
    c.lineTo(X, Y - sy * brazo);
  }
  c.stroke();
  c.globalAlpha = 1;
  return { x: cx - w, y: cy - h, w: w * 2, h: h * 2, alfa: entra * sale };
}

export function etiqueta(c: CanvasRenderingContext2D, L: Lente, txt: string, en: { x: number; y: number; h: number; alfa: number }, fondo: string, tinta: string, px: number, fuente: string) {
  if (en.alfa < 0.35) return;
  c.globalAlpha = Math.min(1, (en.alfa - 0.35) / 0.4);
  c.font = `600 ${px}px ${fuente}`;
  c.textBaseline = "middle";
  const alto = px * 1.75, ancho = c.measureText(txt).width + px * 1.1;
  const x = Math.min(L.w - ancho - 6, Math.max(6, en.x - 2));
  let y = en.y - alto - px * 0.55;
  if (y < px * 3.4) y = Math.min(L.h - alto - 6, Math.max(px * 3.4, en.y + px * 0.8));
  c.fillStyle = fondo;
  c.beginPath();
  c.roundRect(x, y, ancho, alto, 3);
  c.fill();
  c.fillStyle = tinta;
  c.fillText(txt, x + px * 0.55, y + alto / 2 + 0.5);
  c.globalAlpha = 1;
}

export function zona(c: CanvasRenderingContext2D, L: Lente, pts: readonly (readonly number[])[], color: string, activa: boolean, grosor: number) {
  c.beginPath();
  pts.forEach(([u, v], i) => (i ? c.lineTo(L.x(u!), L.y(v!)) : c.moveTo(L.x(u!), L.y(v!))));
  c.closePath();
  c.fillStyle = color;
  c.globalAlpha = activa ? 0.2 : 0.09;
  c.fill();
  c.globalAlpha = activa ? 0.95 : 0.6;
  c.strokeStyle = color;
  c.lineWidth = grosor;
  c.lineJoin = "round";
  c.setLineDash(activa ? [] : [grosor * 4, grosor * 3.5]);
  c.stroke();
  c.setLineDash([]);
  c.globalAlpha = 1;
}

export function camino(c: CanvasRenderingContext2D, L: Lente, pts: Punto[], color: string, grosor: number) {
  if (pts.length < 2) return;
  c.strokeStyle = color;
  c.lineCap = "round";
  c.lineWidth = grosor;
  for (let i = 1; i < pts.length; i++) {
    c.globalAlpha = 0.75 * (i / pts.length);
    c.beginPath();
    c.moveTo(L.x(pts[i - 1]![0]), L.y(pts[i - 1]![1]));
    c.lineTo(L.x(pts[i]![0]), L.y(pts[i]![1]));
    c.stroke();
  }
  c.globalAlpha = 1;
}

/** El punto del logo, en el lugar que pisa. */
export function punto(c: CanvasRenderingContext2D, L: Lente, [u, v]: Punto, color: string, r: number, alfa: number) {
  c.globalAlpha = alfa;
  c.fillStyle = color;
  c.beginPath();
  c.arc(L.x(u), L.y(v), r, 0, Math.PI * 2);
  c.fill();
  c.globalAlpha = 1;
}

/** Movimiento real: compara cada cuadro del video con el anterior, en el navegador, como la grilla de un grabador. */
export class Movimiento {
  static readonly W = 80;
  static readonly H = 45;
  private lienzo = document.createElement("canvas");
  private ctx: CanvasRenderingContext2D;
  private antes: Uint8Array | null = null;
  private energia = new Float32Array(Movimiento.W * Movimiento.H);
  private ultimo = -1;

  constructor() {
    this.lienzo.width = Movimiento.W;
    this.lienzo.height = Movimiento.H;
    this.ctx = this.lienzo.getContext("2d", { willReadFrequently: true })!;
  }

  leer(v: HTMLVideoElement, t: number) {
    const { W, H } = Movimiento;
    const salto = Math.abs(t - this.ultimo);
    if (salto < 0.03) return;
    this.ctx.drawImage(v, 0, 0, W, H);
    const d = this.ctx.getImageData(0, 0, W, H).data;
    const ahora = new Uint8Array(W * H);
    for (let i = 0; i < ahora.length; i++) ahora[i] = (d[i * 4]! * 3 + d[i * 4 + 1]! * 6 + d[i * 4 + 2]!) / 10;
    const seguido = this.antes && salto < 0.3;
    for (let i = 0; i < ahora.length; i++) {
      const cambio = seguido ? Math.abs(ahora[i]! - this.antes![i]!) : 0;
      this.energia[i] = seguido ? Math.max(this.energia[i]! * 0.82, cambio > 9 ? Math.min(1, cambio / 34) : 0) : 0;
    }
    this.antes = ahora;
    this.ultimo = t;
  }

  dibujar(c: CanvasRenderingContext2D, L: Lente, color: string) {
    const { W, H } = Movimiento;
    const e = this.energia;
    const lado = (L.x(1) - L.x(0)) / W;
    c.fillStyle = color;
    for (let y = 1; y < H - 1; y++)
      for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        if (e[i]! < 0.16) continue;
        // Un cuadradito suelto es ruido de la compresión: se pide al menos dos vecinos.
        const vec = +(e[i - 1]! > 0.1) + +(e[i + 1]! > 0.1) + +(e[i - W]! > 0.1) + +(e[i + W]! > 0.1);
        if (vec < 2) continue;
        c.globalAlpha = 0.1 + e[i]! * 0.32;
        c.fillRect(L.x(x / W) + 1, L.y(y / H) + 1, lado - 2, lado - 2);
      }
    c.globalAlpha = 1;
  }
}
