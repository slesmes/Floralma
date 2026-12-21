import { DM_Sans, Playfair_Display } from "next/font/google";

/** Fuentes de la marca, compartidas por el layout raíz y `global-error.tsx`. */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

/** Clases para `<html>` que exponen las variables de fuente usadas en `globals.css`. */
export const fontVariables = `${playfair.variable} ${dmSans.variable}`;
