import { PaginaLegal, metadatos } from "@/components/Paginas";

export const metadata = metadatos("en", "terms");

export default function Pagina() {
  return <PaginaLegal idioma="en" doc="terms" />;
}
