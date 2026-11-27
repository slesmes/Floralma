/* Generadores deterministas de trazos botánicos (hojas y cerezas de café). */

export interface LeafSpec {
  x: number;
  y: number;
  len: number;
  w: number;
  angle: number;
}

const r = (n: number) => Math.round(n * 10) / 10;

/** Contorno, nervio central y nervaduras de una hoja de cafeto. */
export function leafPaths({ len, w }: Pick<LeafSpec, "len" | "w">) {
  const outline = `M0 0 C ${r(len * 0.28)} ${r(-w)}, ${r(len * 0.78)} ${r(-w * 0.92)}, ${len} 0 C ${r(len * 0.78)} ${r(w * 0.92)}, ${r(len * 0.28)} ${r(w)}, 0 0 Z`;
  const midrib = `M0 0 Q ${r(len * 0.5)} ${r(w * 0.1)} ${r(len * 0.96)} 0`;
  const veins: string[] = [];
  for (let t = 0.16; t < 0.82; t += 0.13) {
    const spread = Math.sin(Math.PI * (t + 0.08)) * w * 0.78;
    const x0 = r(len * t);
    const x1 = r(len * (t + 0.15));
    veins.push(`M${x0} 0 Q ${r(len * (t + 0.06))} ${r(-spread * 0.55)} ${x1} ${r(-spread)}`);
    veins.push(`M${x0} 0 Q ${r(len * (t + 0.06))} ${r(spread * 0.55)} ${x1} ${r(spread)}`);
  }
  return { outline, midrib, veins };
}

/** Cereza de café: cuerpo, corona y brillo. */
export function cherryPaths(rx: number, ry: number) {
  const body = `M0 ${-ry} C ${r(rx * 1.1)} ${-ry}, ${r(rx * 1.05)} ${ry}, 0 ${ry} C ${r(-rx * 1.05)} ${ry}, ${r(-rx * 1.1)} ${-ry}, 0 ${-ry} Z`;
  const crown = `M${r(-rx * 0.3)} ${r(ry * 0.78)} L0 ${r(ry * 0.55)} L${r(rx * 0.3)} ${r(ry * 0.78)}`;
  const shine = `M${r(-rx * 0.5)} ${r(-ry * 0.35)} Q ${r(-rx * 0.45)} ${r(-ry * 0.7)} ${r(-rx * 0.1)} ${r(-ry * 0.78)}`;
  return { body, crown, shine };
}
