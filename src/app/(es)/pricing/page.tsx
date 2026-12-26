import { Precios, metadatos } from "@/components/Paginas";

export const metadata = metadatos("es", "precios");

export default function Pagina() {
  return <Precios idioma="es" />;
}
