"use client";
import { type RefObject, useCallback, useEffect, useRef, useState } from "react";

type Pintar = (ctx: CanvasRenderingContext2D, video: HTMLVideoElement, t: number, w: number, h: number) => void;

/**
 * Une un video con el lienzo que lleva encima. Pinta con el tiempo del cuadro que está en pantalla
 * (requestVideoFrameCallback), así el encuadre no se atrasa respecto de la persona.
 */
export function useGrabacion(video: RefObject<HTMLVideoElement | null>, lienzo: RefObject<HTMLCanvasElement | null>, pintar: Pintar, inicio: number) {
  const pinta = useRef(pintar);
  pinta.current = pintar;
  const [corre, setCorre] = useState(false);
  const quiere = useRef(true);
  const visible = useRef(false);

  const repintar = useCallback((t?: number) => {
    const v = video.current, l = lienzo.current;
    if (!v || !l) return;
    const w = l.clientWidth, h = l.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (l.width !== Math.round(w * dpr) || l.height !== Math.round(h * dpr)) {
      l.width = Math.round(w * dpr);
      l.height = Math.round(h * dpr);
    }
    const c = l.getContext("2d")!;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    pinta.current(c, v, t ?? v.currentTime, w, h);
  }, [video, lienzo]);

  const seguir = useCallback(() => {
    const v = video.current;
    if (v && quiere.current && visible.current) v.play().catch(() => {});
  }, [video]);

  /** Alguien eligió otra grabación: arranca aunque la anterior estuviera en pausa. */
  const arrancar = useCallback(() => {
    quiere.current = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const alternar = useCallback(() => {
    const v = video.current;
    if (!v) return;
    quiere.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, [video]);

  useEffect(() => {
    const v = video.current, l = lienzo.current;
    if (!v || !l) return;
    const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calma) quiere.current = false;
    let vivo = true, id = 0;
    const conCuadros = "requestVideoFrameCallback" in v;
    const cuadro = (_: number, m?: { mediaTime: number }) => {
      if (!vivo) return;
      repintar(m?.mediaTime);
      id = conCuadros ? v.requestVideoFrameCallback(cuadro) : requestAnimationFrame(() => cuadro(0));
    };
    id = conCuadros ? v.requestVideoFrameCallback(cuadro) : requestAnimationFrame(() => cuadro(0));

    const listo = () => {
      if (calma && v.currentTime < 0.05) v.currentTime = inicio;
      repintar();
      seguir();
    };
    const estado = () => setCorre(!v.paused);
    const buscado = () => repintar();
    v.addEventListener("loadeddata", listo);
    v.addEventListener("play", estado);
    v.addEventListener("pause", estado);
    v.addEventListener("seeked", buscado);
    if (v.readyState >= 2) listo();

    const mira = new IntersectionObserver(([e]) => {
      visible.current = !!e?.isIntersecting;
      if (visible.current) seguir();
      else v.pause();
    }, { threshold: 0.15 });
    mira.observe(v);
    const mide = new ResizeObserver(() => repintar());
    mide.observe(l);
    return () => {
      vivo = false;
      if (conCuadros) v.cancelVideoFrameCallback(id);
      else cancelAnimationFrame(id);
      v.removeEventListener("loadeddata", listo);
      v.removeEventListener("play", estado);
      v.removeEventListener("pause", estado);
      v.removeEventListener("seeked", buscado);
      mira.disconnect();
      mide.disconnect();
    };
  }, [video, lienzo, repintar, seguir, inicio]);

  return { corre, alternar, arrancar, repintar, seguir };
}
