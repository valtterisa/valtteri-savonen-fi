import type { Font } from "satori";
// Inlined so the fonts ship inside the server bundle, with no fetch or file lookup.
import regular from "@fontsource/inter/files/inter-latin-400-normal.woff2?inline";
import semibold from "@fontsource/inter/files/inter-latin-600-normal.woff2?inline";
import bold from "@fontsource/inter/files/inter-latin-700-normal.woff2?inline";

export type OgFont = Font;

function loadFont(dataUri: string, weight: 400 | 600 | 700): OgFont {
  const binary = atob(dataUri.slice(dataUri.indexOf(",") + 1));
  return {
    name: "Inter",
    data: Uint8Array.from(binary, (char) => char.charCodeAt(0)).buffer,
    weight,
    style: "normal",
  };
}

const fonts: OgFont[] = [
  loadFont(regular, 400),
  loadFont(semibold, 600),
  loadFont(bold, 700),
];

export function getOgFonts(): OgFont[] {
  return fonts;
}
