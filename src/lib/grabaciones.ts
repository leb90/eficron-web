import deposito from "@/data/deposito.json";
import playa from "@/data/playa.json";
import salon from "@/data/salon.json";
import type { Pista, Tipo } from "./pista";

export interface Grabacion {
  pista: Pista;
  /** A qué responde la regla de esta cámara. Vacío: solo mira. */
  avisa: Tipo[];
  /** Qué parte del cuadro conservar si el marco no es 16:9. */
  foco: [number, number];
}

export const GRABACIONES: Record<string, Grabacion> = {
  deposito: { pista: deposito, avisa: ["persona"], foco: [0.3, 0.6] },
  salon: { pista: salon, avisa: [], foco: [0.5, 0.6] },
  playa: { pista: playa, avisa: ["auto"], foco: [0.25, 0.5] },
};

/** "02:14:05" + segundos. */
export const reloj = (base: string, seg: number) => {
  const [h, m, s] = base.split(":").map(Number) as [number, number, number];
  const t = h * 3600 + m * 60 + s + Math.floor(seg);
  return [Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60].map((x) => String(x).padStart(2, "0")).join(":");
};
