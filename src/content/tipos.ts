import type { es } from "./es";

type Ancho<T> = T extends string ? string : T extends number ? number : T extends boolean ? boolean : T extends readonly (infer U)[] ? Ancho<U>[] : { [K in keyof T]: Ancho<T[K]> };
export type Textos = Ancho<typeof es>;
export type Idioma = "es" | "en";
