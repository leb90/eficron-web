import { PaginaLegal, metadatos } from "@/components/Paginas";

export const metadata = metadatos("en", "privacy");

export default function Pagina() {
  return <PaginaLegal idioma="en" doc="privacy" />;
}
