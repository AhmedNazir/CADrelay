import type { CanvasComponent } from "../../../store/canvasStore";
import type { TimerStatus } from "../../../store/simStore";

export const SYMBOL_W = 80;
export const SYMBOL_H = 40;

export const WIRE_COLOR = { light: "#1c1c1c", dark: "#d8d8d8" };
export const ACTIVE_COLOR = "#00e676";
export const SEL_COLOR = "#0078d4";
export const L1_COLOR = "#d32f2f";
export const L2_COLOR = "#1565c0";
export const L3_COLOR = "#6a1b9a";
export const PE_COLOR = "#388e3c";

export interface SymbolRenderProps {
  comp: CanvasComponent;
  sc: string;
  isDark: boolean;
  isActive: boolean;
  isPressed?: boolean;
  isToggled?: boolean;
  isSimRunning: boolean;
  simTick: number;
  timerStatus?: TimerStatus;
  poleXs: number[] | null;
}
