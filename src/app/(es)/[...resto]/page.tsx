import { notFound } from "next/navigation";

/** Cualquier otra dirección muestra la página de error con el idioma que corresponde. */
export default function Resto() {
  notFound();
}
