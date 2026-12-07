import { useEffect, useRef } from "react";
import { useSimStore } from "../store/simStore";
import { useCanvasStore } from "../store/canvasStore";
import { useUIStore } from "../store/uiStore";
import { runSimulation } from "../engine/simulator";
import { soundEngine } from "../utils/soundEngine";

export function useSimulation() {
  const { simState, speed, tripDelayMs } = useSimStore();
  const soundEnabled = useUIStore((s) => s.soundEnabled);
  const buzzerSoundEnabled = useUIStore((s) => s.buzzerSoundEnabled);
  const prevCoilsRef = useRef<Set<string>>(new Set());
  const prevLatchedCoilsRef = useRef<Set<string>>(new Set());
  const prevTimersRef = useRef<Record<string, any>>({});
  const lastTimeRef = useRef<number>(performance.now());
  const prevShortCircuitRef = useRef(false);
  const prevOverloadRef = useRef(false);
  const pendingTrippedIdsRef = useRef<Set<string>>(new Set());

  // Immediately silence buzzer if user mutes sound/buzzer or stops/pauses simulation
  useEffect(() => {
    if (!soundEnabled || !buzzerSoundEnabled || simState !== "running") {
      soundEngine.setBuzzerActive(false, false);
    }
  }, [soundEnabled, buzzerSoundEnabled, simState]);

  useEffect(() => {
    if (simState === "stopped") {
      soundEngine.setBuzzerActive(false, false);
      prevCoilsRef.current = new Set();
      prevLatchedCoilsRef.current = new Set();
      prevTimersRef.current = {};
      const { pressedButtons, setButtonState } = useCanvasStore.getState();
      for (const componentId of pressedButtons) {
        setButtonState(componentId, false);
      }
      prevShortCircuitRef.current = false;
      prevOverloadRef.current = false;
      pendingTrippedIdsRef.current = new Set();
      useSimStore.getState().clearSimState();
      return;
    }
    if (simState === "paused") {
      soundEngine.setBuzzerActive(false, false);
      lastTimeRef.current = performance.now();
      return;
    }

    lastTimeRef.current = performance.now();

    const tick = () => {
      const now = performance.now();
      const deltaMs = Math.min(250, Math.max(10, now - lastTimeRef.current));
      lastTimeRef.current = now;

      const { components, wires, pressedButtons, toggledSwitches } =
        useCanvasStore.getState();

      const result = runSimulation(
        components,
        wires,
        pressedButtons,
        toggledSwitches,
        prevCoilsRef.current,
        prevLatchedCoilsRef.current,
        prevTimersRef.current,
        deltaMs,
      );

      const prevCoils = prevCoilsRef.current;
      const coilAdded = Array.from(result.energizedCoils).some(
        (c) => !prevCoils.has(c),
      );
      const coilRemoved = Array.from(prevCoils).some(
        (c) => !result.energizedCoils.has(c),
      );

      prevCoilsRef.current = result.energizedCoils;
      prevLatchedCoilsRef.current = result.latchedCoils;
      prevTimersRef.current = result.activeTimers;

      const store = useSimStore.getState();
      store.setEnergizedWires(result.energizedWireIds);
      store.setNeutralWires(result.neutralWireIds);
      store.setEnergizedCoils(result.energizedCoils);
      store.setEnergizedComponents(result.energizedComponentIds);
      store.setActiveTimers(result.activeTimers);
      store.setShortCircuit(result.shortCircuit);

      const { soundEnabled: audioOn, buzzerSoundEnabled: buzzerOn } =
        useUIStore.getState();
      const buzzerActive = components.some(
        (c) =>
          c.type === "BUZZER" &&
          !c.muted &&
          result.energizedComponentIds.has(c.id),
      );
      soundEngine.setBuzzerActive(buzzerActive, audioOn && buzzerOn);

      if (coilAdded || coilRemoved) {
        soundEngine.playRelayClick(coilAdded, audioOn);
      }

      if (result.shortCircuit && !prevShortCircuitRef.current) {
        soundEngine.playTripSound(audioOn);
      }
      prevShortCircuitRef.current = result.shortCircuit;

      if (result.overloadDetected && !prevOverloadRef.current) {
        soundEngine.playOverloadSound(audioOn);
      }
      prevOverloadRef.current = result.overloadDetected;

      for (const componentId of result.trippedComponentIds) {
        pendingTrippedIdsRef.current.add(componentId);
      }

      const faultPresent =
        result.trippedComponentIds.size > 0 ||
        pendingTrippedIdsRef.current.size > 0;
      const currentSimState = useSimStore.getState();
      if (faultPresent) {
        const elapsedMs = Math.min(
          tripDelayMs,
          currentSimState.faultElapsedMs + deltaMs,
        );
        const tripReady = elapsedMs >= tripDelayMs;
        store.setFaultProgress(elapsedMs, !tripReady);
        store.setFaultType(
          result.shortCircuit
            ? "short"
            : result.overloadDetected
              ? "overload"
              : currentSimState.faultType,
        );
        if (result.faultWireIds.size > 0) {
          store.setFaultWireIds(result.faultWireIds);
        }

        if (tripReady) {
          const idsToTrip = new Set(pendingTrippedIdsRef.current);
          store.setTrippedComponentIds(idsToTrip);
          pendingTrippedIdsRef.current.clear();

          const { components } = useCanvasStore.getState();
          const openWhenToggled = new Set([
            "CIRCUIT_BREAKER",
            "THERMAL_OVERLOAD",
            "FUSE",
            "FUSE_1P",
            "FUSE_2P",
            "FUSE_3P",
            "FUSE_4P",
            "OVERLOAD_1P",
            "OVERLOAD_2P",
            "OVERLOAD_3P",
          ]);
          for (const componentId of idsToTrip) {
            const comp = components.find((item) => item.id === componentId);
            if (comp) {
              // Legacy breakers are closed by default and open when toggled;
              // newer multi-pole devices are closed only when toggled on.
              useCanvasStore
                .getState()
                .setSwitchState(componentId, openWhenToggled.has(comp.type));
            }
          }
        }
      } else {
        store.setFaultProgress(0, false);
        if (result.shortCircuit) {
          store.setFaultType("short");
          store.setFaultWireIds(result.faultWireIds);
        } else if (currentSimState.trippedComponentIds.size === 0) {
          store.setFaultType(null);
          store.setFaultWireIds(new Set());
        }
      }
    };

    tick();
    const interval = setInterval(tick, Math.max(20, speed));
    return () => {
      clearInterval(interval);
      soundEngine.setBuzzerActive(false, false);
    };
  }, [simState, speed, tripDelayMs]);
}
