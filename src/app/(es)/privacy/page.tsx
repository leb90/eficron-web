import { PaginaLegal, metadatos } from "@/components/Paginas";

export const metadata = metadatos("es", "privacy");

export default function Pagina() {
  return <PaginaLegal idioma="es" doc="privacy" />;
}
