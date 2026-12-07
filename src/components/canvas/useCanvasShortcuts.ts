import { useEffect } from "react";
import type React from "react";
import { useCanvasStore } from "../../store/canvasStore";
import { useUIStore } from "../../store/uiStore";
import { useSimStore } from "../../store/simStore";

export interface WireShortcutState {
  wireRoute: [number, number][] | null;
  hoverTerminal: [number, number] | null;
  hoverWirePoint: [number, number] | null;
  mouse: [number, number];
  finishWireAt: (pt: [number, number]) => void;
}

interface UseCanvasShortcutsOptions {
  wireStateRef: React.MutableRefObject<WireShortcutState>;
  clearWireRoute: () => void;
  toggleBendDirection: () => void;
}

/** Registers global keyboard shortcuts for the schematic canvas. */
export function useCanvasShortcuts({
  wireStateRef,
  clearWireRoute,
  toggleBendDirection,
}: UseCanvasShortcutsOptions): void {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable ||
        target?.closest?.('[role="dialog"]')
      ) {
        return;
      }

      const ui = useUIStore.getState();
      const canvas = useCanvasStore.getState();
      const sim = useSimStore.getState();
      const editing = sim.simState === "stopped";
      const hasModifier = e.ctrlKey || e.metaKey || e.altKey;
      const key = e.key.toLowerCase();
      const code = e.code;

      if (e.key === "+" || e.key === "=") {
        ui.setZoom(ui.zoom + 0.1);
        return;
      }
      if (e.key === "-") {
        ui.setZoom(ui.zoom - 0.1);
        return;
      }

      if (!editing) {
        if (e.key === "Escape") {
          ui.setActiveTool("select");
          ui.setPlacingComponent(null);
        }
        return;
      }

      if (!hasModifier && (key === "s" || code === "KeyS")) {
        e.preventDefault();
        ui.setActiveTool("select");
        return;
      }
      if (!hasModifier && (key === "w" || code === "KeyW")) {
        e.preventDefault();
        ui.setActiveTool("wire");
        return;
      }
      if (!hasModifier && (key === "r" || code === "KeyR")) {
        e.preventDefault();
        if (ui.activeTool === "place") {
          ui.rotatePlacing();
        } else if (canvas.selectedIds.length > 0) {
          canvas.rotateSelected();
        }
        return;
      }
      if (!hasModifier && (key === "h" || code === "KeyH")) {
        e.preventDefault();
        if (ui.activeTool === "place") {
          ui.togglePlacingFlipX();
        } else if (canvas.selectedIds.length > 0) {
          canvas.mirrorSelected("x");
        }
        return;
      }
      if (!hasModifier && (key === "v" || code === "KeyV")) {
        e.preventDefault();
        if (ui.activeTool === "place") {
          ui.togglePlacingFlipY();
        } else if (canvas.selectedIds.length > 0) {
          canvas.mirrorSelected("y");
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (key === "d" || code === "KeyD")) {
        e.preventDefault();
        canvas.duplicateSelected();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (key === "a" || code === "KeyA")) {
        e.preventDefault();
        canvas.setSelected([
          ...canvas.components.map((c) => c.id),
          ...canvas.wires.map((w) => w.id),
        ]);
        return;
      }
      if (e.key === "Escape") {
        if (ui.activeTool === "wire" && wireStateRef.current.wireRoute) {
          clearWireRoute();
        } else {
          clearWireRoute();
          ui.setPlacingComponent(null);
          ui.setActiveTool("select");
        }
        return;
      }
      if (
        e.key === " " &&
        ui.activeTool === "wire" &&
        wireStateRef.current.wireRoute
      ) {
        e.preventDefault();
        toggleBendDirection();
        return;
      }
      if (
        e.key === "Enter" &&
        ui.activeTool === "wire" &&
        wireStateRef.current.wireRoute
      ) {
        e.preventDefault();
        const {
          hoverTerminal: ht,
          hoverWirePoint: hw,
          mouse: m,
          finishWireAt: finish,
        } = wireStateRef.current;
        finish(ht ?? hw ?? m);
        return;
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        canvas.removeSelected();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (key === "z" || code === "KeyZ")) {
        e.preventDefault();
        canvas.undo();
        return;
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        (key === "y" || code === "KeyY" || (e.shiftKey && (key === "z" || code === "KeyZ")))
      ) {
        e.preventDefault();
        canvas.redo();
      }
    };

    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [wireStateRef, clearWireRoute, toggleBendDirection]);
}
