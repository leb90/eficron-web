import { PaginaLegal, metadatos } from "@/components/Paginas";

export const metadata = metadatos("es", "refunds");

export default function Pagina() {
  return <PaginaLegal idioma="es" doc="refunds" />;
}
