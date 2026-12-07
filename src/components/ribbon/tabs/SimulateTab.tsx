import React from "react";
import {
  Toolbar,
  ToolbarButton,
  Tooltip,
  Text,
  Slider,
  Badge,
} from "@fluentui/react-components";
import {
  Play24Regular,
  Pause24Regular,
  Stop24Regular,
  Next24Regular,
  Warning24Regular,
  Speaker224Regular,
  SpeakerMute24Regular,
} from "@fluentui/react-icons";
import { useSimStore } from "../../../store/simStore";
import { useUIStore } from "../../../store/uiStore";
import styles from "./Tab.module.css";

export const SimulateTab: React.FC = () => {
  const {
    simState,
    speed,
    isShortCircuit,
    tripDelayMs,
    faultElapsedMs,
    tripPending,
    faultType,
    trippedComponentIds,
    play,
    pause,
    stop,
    step,
    setSpeed,
    setTripDelayMs,
  } = useSimStore();
  const { soundEnabled, buzzerSoundEnabled, toggleSound, toggleBuzzerSound } =
    useUIStore();

  return (
    <div className={styles.tabRow}>
      {/* Simulation Controls */}
      <div className={styles.group}>
        <Text size={100} className={styles.groupLabel}>
          Engine
        </Text>
        <Toolbar>
          <Tooltip content="Start Simulation (F5)" relationship="label">
            <ToolbarButton
              icon={<Play24Regular />}
              appearance={simState === "running" ? "primary" : "subtle"}
              onClick={play}
              disabled={simState === "running"}
            >
              Play
            </ToolbarButton>
          </Tooltip>
          <Tooltip content="Pause / Resume" relationship="label">
            <ToolbarButton
              icon={<Pause24Regular />}
              appearance={simState === "paused" ? "primary" : "subtle"}
              onClick={pause}
              disabled={simState === "stopped"}
            >
              {simState === "paused" ? "Resume" : "Pause"}
            </ToolbarButton>
          </Tooltip>
          <Tooltip content="Stop Simulation" relationship="label">
            <ToolbarButton
              icon={<Stop24Regular />}
              onClick={stop}
              disabled={simState === "stopped"}
            >
              Stop
            </ToolbarButton>
          </Tooltip>
          <Tooltip content="Single Step execution" relationship="label">
            <ToolbarButton
              icon={<Next24Regular />}
              onClick={step}
              disabled={simState === "running"}
            >
              Step
            </ToolbarButton>
          </Tooltip>
          <Tooltip
            content={soundEnabled ? "Mute All Simulation Audio" : "Unmute Simulation Audio"}
            relationship="label"
          >
            <ToolbarButton
              icon={soundEnabled ? <Speaker224Regular /> : <SpeakerMute24Regular />}
              appearance={soundEnabled ? "subtle" : "transparent"}
              onClick={toggleSound}
            >
              {soundEnabled ? "Sound" : "Muted"}
            </ToolbarButton>
          </Tooltip>
          <Tooltip
            content={
              buzzerSoundEnabled
                ? "Turn Off Buzzer Sound (keep clicks & fault alerts)"
                : "Turn On Buzzer Sound"
            }
            relationship="label"
          >
            <ToolbarButton
              icon={
                soundEnabled && buzzerSoundEnabled ? (
                  <Speaker224Regular />
                ) : (
                  <SpeakerMute24Regular />
                )
              }
              appearance={buzzerSoundEnabled ? "subtle" : "transparent"}
              disabled={!soundEnabled}
              onClick={toggleBuzzerSound}
            >
              {buzzerSoundEnabled ? "Buzzer On" : "Buzzer Off"}
            </ToolbarButton>
          </Tooltip>
        </Toolbar>
      </div>

      <div className={styles.divider} />

      <div className={styles.group}>
        <Text size={100} className={styles.groupLabel}>
          Protection Trip Delay ({tripDelayMs}ms)
        </Text>
        <Slider
          min={0}
          max={10000}
          step={500}
          value={tripDelayMs}
          onChange={(_, d) => setTripDelayMs(d.value)}
          style={{ width: 150, height: 32 }}
        />
      </div>

      <div className={styles.divider} />

      {/* Speed Slider */}
      <div className={styles.group}>
        <Text size={100} className={styles.groupLabel}>
          Scan Rate ({speed}ms)
        </Text>
        <div
          style={{ display: "flex", alignItems: "center", gap: 8, height: 32 }}
        >
          <Slider
            min={30}
            max={800}
            step={30}
            value={speed}
            onChange={(_, d) => setSpeed(d.value)}
            style={{ width: 130 }}
          />
        </div>
      </div>

      {/* Short Circuit Warning Badge */}
      {(isShortCircuit || faultType) && (
        <>
          <div className={styles.divider} />
          <div className={styles.group}>
            <Text size={100} className={styles.groupLabel}>
              Fault Diagnostic
            </Text>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                height: 32,
              }}
            >
              <Badge
                appearance="filled"
                color="danger"
                icon={<Warning24Regular />}
                size="large"
              >
                {faultType === "overload" ? "OVERLOAD" : "SHORT CIRCUIT"}
                {tripPending
                  ? ` — TRIP IN ${Math.max(0, tripDelayMs - faultElapsedMs).toFixed(0)}ms`
                  : trippedComponentIds.size > 0
                    ? " — DEVICE TRIPPED"
                    : " — NO PROTECTIVE DEVICE"}
              </Badge>
            </div>
            <Text size={100} style={{ opacity: 0.7 }}>
              {faultType === "overload"
                ? "Estimated active load exceeds a protection rating. Adjust load amps or the trip rating in Inspector."
                : "Red wires highlight the shortest traceable live-to-neutral route. Pause to inspect it before the trip."}
            </Text>
          </div>
        </>
      )}
    </div>
  );
};
