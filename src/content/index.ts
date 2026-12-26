import { en } from "./en";
import { es } from "./es";
import type { Idioma, Textos } from "./tipos";

export const TEXTOS: Record<Idioma, Textos> = { es, en };
export type { Idioma, Textos };

export const APP = "https://app.eficron.com";
export const CORREO = "support@eficron.com";
