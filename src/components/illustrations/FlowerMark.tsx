import type { SVGProps } from "react";

/** Flor de cafeto de cinco pétalos: símbolo del logotipo Floralma. */
export const PETAL_PATH = "M0 0 C 7.5 -9, 9.5 -25, 1.5 -41 C -5.5 -28, -8.5 -12, 0 0 Z";
export const PETAL_ANGLES = [0, 72, 144, 216, 288] as const;

export function FlowerMark({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="-44 -44 88 88"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {PETAL_ANGLES.map((a) => (
        <path key={a} d={PETAL_PATH} transform={`rotate(${a}) translate(0 -1.5)`} />
      ))}
    </svg>
  );
}
