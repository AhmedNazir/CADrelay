import type { ComponentType } from "../../../store/canvasStore";

export interface IconRenderProps {
  type: ComponentType;
  color: string;
  sw: number;
}

/** Returns x coordinates for poles in a 48x48 viewBox */
export function getXs(count: number): number[] {
  if (count === 1) return [24];
  if (count === 2) return [15, 33];
  if (count === 3) return [12, 24, 36];
  return [9, 19, 29, 39];
}
