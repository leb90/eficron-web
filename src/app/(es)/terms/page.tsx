import { PaginaLegal, metadatos } from "@/components/Paginas";

export const metadata = metadatos("es", "terms");

export default function Pagina() {
  return <PaginaLegal idioma="es" doc="terms" />;
}
