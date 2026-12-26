import type { ReactNode } from "react";
import { Armazon, comunes, vista } from "@/components/Armazon";

export const metadata = comunes;
export const viewport = vista;

export default function Raiz({ children }: { children: ReactNode }) {
  return <Armazon idioma="en">{children}</Armazon>;
}
