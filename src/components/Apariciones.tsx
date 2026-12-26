"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marca cada parte cuando entra en pantalla. Una sola vez. */
export function Apariciones() {
  const ruta = usePathname();
  useEffect(() => {
    const mira = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          e.target.classList.add("ya");
          mira.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    document.querySelectorAll("[data-r]:not(.ya)").forEach((n) => mira.observe(n));
    return () => mira.disconnect();
  }, [ruta]);
  return null;
}
