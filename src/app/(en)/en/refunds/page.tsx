import { PaginaLegal, metadatos } from "@/components/Paginas";

export const metadata = metadatos("en", "refunds");

export default function Pagina() {
  return <PaginaLegal idioma="en" doc="refunds" />;
}
