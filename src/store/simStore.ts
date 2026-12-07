import { create } from "zustand";
import { useUIStore } from "./uiStore";
import { useCanvasStore } from "./canvasStore";

export type SimState = "stopped" | "running" | "paused";

export interface TimerStatus {
  elapsed: number;
  total: number;
  done: boolean;
}

interface SimStore {
  simState: SimState;
  speed: number;
  tripDelayMs: number;
  faultElapsedMs: number;
  tripPending: boolean;
  faultType: "short" | "overload" | null;
  isShortCircuit: boolean;
  energizedWires: Set<string>;
  energizedCoils: Set<string>;
  energizedComponents: Set<string>;
  activeTimers: Record<string, TimerStatus>;
  faultWireIds: Set<string>;
  trippedComponentIds: Set<string>;

  play: () => void;
  pause: () => void;
  stop: () => void;
  step: () => void;
  setSpeed: (ms: number) => void;
  setTripDelayMs: (ms: number) => void; // Allow delays up to 10 seconds
  setFaultProgress: (elapsedMs: number, pending: boolean) => void;
  setFaultType: (type: "short" | "overload" | null) => void;
  setShortCircuit: (sc: boolean) => void;
  setFaultWireIds: (ids: Set<string>) => void;
  setTrippedComponentIds: (ids: Set<string>) => void;
  clearTrippedComponent: (id: string) => void;
  setEnergizedWires: (ids: Set<string>) => void;
  setEnergizedCoils: (ids: Set<string>) => void;
  setEnergizedComponents: (ids: Set<string>) => void;
  setActiveTimers: (timers: Record<string, TimerStatus>) => void;
  clearSimState: () => void;
}

export const useSimStore = create<SimStore>((set) => ({
  simState: "stopped",
  speed: 100,
  tripDelayMs: 2000,
  faultElapsedMs: 0,
  tripPending: false,
  faultType: null,
  isShortCircuit: false,
  energizedWires: new Set(),
  energizedCoils: new Set(),
  energizedComponents: new Set(),
  activeTimers: {},
  faultWireIds: new Set(),
  trippedComponentIds: new Set(),

  play: () => {
    const ui = useUIStore.getState();
    ui.setActiveTool("select");
    ui.setPlacingComponent(null);
    if (ui.activeRibbonTab === "insert") {
      ui.setActiveRibbonTab("home");
    }
    useCanvasStore.getState().setSelected([]);
    set({ simState: "running" });
  },
  pause: () =>
    set((s) => {
      const nextState = s.simState === "running" ? "paused" : "running";
      const ui = useUIStore.getState();
      ui.setActiveTool("select");
      ui.setPlacingComponent(null);
      if (ui.activeRibbonTab === "insert") {
        ui.setActiveRibbonTab("home");
      }
      useCanvasStore.getState().setSelected([]);
      return { simState: nextState };
    }),
  stop: () =>
    set({
      simState: "stopped",
      isShortCircuit: false,
      faultElapsedMs: 0,
      tripPending: false,
      faultType: null,
      energizedWires: new Set(),
      energizedCoils: new Set(),
      energizedComponents: new Set(),
      activeTimers: {},
      faultWireIds: new Set(),
      trippedComponentIds: new Set(),
    }),
  step: () => {
    const ui = useUIStore.getState();
    ui.setActiveTool("select");
    ui.setPlacingComponent(null);
    if (ui.activeRibbonTab === "insert") {
      ui.setActiveRibbonTab("home");
    }
    useCanvasStore.getState().setSelected([]);
    set({ simState: "paused" });
  },
  setSpeed: (ms) => set({ speed: Math.max(30, Math.min(2000, ms)) }),
  setTripDelayMs: (ms) =>
    set({ tripDelayMs: Math.max(0, Math.min(10000, ms)) }),
  setFaultProgress: (elapsedMs, pending) =>
    set({ faultElapsedMs: elapsedMs, tripPending: pending }),
  setFaultType: (type) => set({ faultType: type }),
  setShortCircuit: (sc) => set({ isShortCircuit: sc }),
  setFaultWireIds: (ids) => set({ faultWireIds: ids }),
  setTrippedComponentIds: (ids) =>
    set((state) => ({
      trippedComponentIds: new Set([...state.trippedComponentIds, ...ids]),
    })),
  clearTrippedComponent: (id) =>
    set((state) => {
      const next = new Set(state.trippedComponentIds);
      next.delete(id);
      return next.size === 0
        ? {
            trippedComponentIds: next,
            faultWireIds: new Set(),
            faultType: null,
          }
        : { trippedComponentIds: next };
    }),
  setEnergizedWires: (ids) => set({ energizedWires: ids }),
  setEnergizedCoils: (ids) => set({ energizedCoils: ids }),
  setEnergizedComponents: (ids) => set({ energizedComponents: ids }),
  setActiveTimers: (timers) => set({ activeTimers: timers }),
  clearSimState: () =>
    set({
      isShortCircuit: false,
      faultElapsedMs: 0,
      tripPending: false,
      faultType: null,
      energizedWires: new Set(),
      energizedCoils: new Set(),
      energizedComponents: new Set(),
      activeTimers: {},
      faultWireIds: new Set(),
      trippedComponentIds: new Set(),
    }),
}));
