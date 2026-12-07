import React, { useState, useEffect } from "react";
import {
  Input,
  Label,
  Button,
  Text,
  Badge,
  Divider,
  SpinButton,
  Switch,
} from "@fluentui/react-components";
import {
  Delete24Regular,
  ArrowRotateClockwise24Regular,
  FlipHorizontal24Regular,
  FlipVertical24Regular,
} from "@fluentui/react-icons";
import { useCanvasStore, type RotationAngle } from "../../store/canvasStore";
import { getProtectionPoleXs } from "../../engine/graph";
import {
  getDefaultLoadCurrent,
  getDefaultRatedCurrent,
  isOvercurrentProtection as isOvercurrentProtectionType,
} from "../../engine/electricalRatings";
import { getTagSuggestions } from "../../utils/componentTags";
import { useUIStore } from "../../store/uiStore";
import { useSimStore } from "../../store/simStore";
import { DEFAULT_WIRE_WIDTH, getWireLength } from "../../utils/wireGeometry";
import { TYPE_NAMES, LAMP_COLORS } from "./propertyConstants";
import { WireStyleEditor } from "./WireStyleEditor";
import styles from "./PropertiesPanel.module.css";

export const PropertiesPanel: React.FC = () => {
  const {
    components,
    wires,
    selectedIds,
    pressedButtons,
    toggledSwitches,
    updateComponent,
    updateWire,
    removeSelected,
    rotateSelected,
    mirrorSelected,
    setButtonState,
    toggleSwitch,
    autoNumberFerrules,
  } = useCanvasStore();

  const {
    theme,
    activeTool,
    defaultWireColor,
    defaultWireWidth,
    defaultWireFerrule,
    ferruleStandard,
    showFerrules,
    setDefaultWireColor,
    setDefaultWireWidth,
    setDefaultWireFerrule,
    setFerruleStandard,
    toggleFerrules,
  } = useUIStore();
  const {
    simState,
    energizedComponents,
    activeTimers,
    isShortCircuit,
    faultType,
    faultElapsedMs,
    tripDelayMs,
    tripPending,
    trippedComponentIds,
    clearTrippedComponent,
  } = useSimStore();

  const selId = selectedIds[0];
  const comp = components.find((c) => c.id === selId);
  const wire = wires.find((w) => w.id === selId);

  const [label, setLabel] = useState("");
  const [itemName, setItemName] = useState("");
  const [ferruleText, setFerruleText] = useState("");
  const [timerDelay, setTimerDelay] = useState(2000);
  const [ratedCurrentAmps, setRatedCurrentAmps] = useState(16);
  const [loadCurrentAmps, setLoadCurrentAmps] = useState(0.1);

  useEffect(() => {
    if (comp) {
      setLabel(comp.label ?? "");
      setItemName(comp.name ?? "");
      setTimerDelay(comp.timerDelay ?? 2000);
      setRatedCurrentAmps(
        comp.ratedCurrentAmps ?? getDefaultRatedCurrent(comp.type),
      );
      setLoadCurrentAmps(
        comp.loadCurrentAmps ?? getDefaultLoadCurrent(comp.type),
      );
    }
  }, [
    selId,
    comp?.label,
    comp?.name,
    comp?.timerDelay,
    comp?.type,
    comp?.ratedCurrentAmps,
    comp?.loadCurrentAmps,
  ]);

  useEffect(() => {
    if (wire) {
      setFerruleText(wire.ferrule ?? "");
    }
  }, [selId, wire?.ferrule]);

  const isContact =
    comp?.type === "NO_CONTACT" ||
    comp?.type === "NC_CONTACT" ||
    comp?.type === "TIMER_NO_CONTACT" ||
    comp?.type === "TIMER_NC_CONTACT" ||
    Boolean(comp?.type.startsWith("CONTACTOR_"));

  const isTimer = comp?.type === "TIMER_TON" || comp?.type === "TIMER_TOF";
  const isLamp =
    comp?.type === "LAMP" ||
    comp?.type === "LAMP_AC" ||
    comp?.type === "LAMP_DC";
  const isPushbutton =
    comp?.type === "PUSHBUTTON_NO" || comp?.type === "PUSHBUTTON_NC";
  const isSwitch =
    comp?.type === "EMERGENCY_STOP" ||
    comp?.type === "SWITCH_TOGGLE" ||
    comp?.type === "CIRCUIT_BREAKER" ||
    comp?.type === "THERMAL_OVERLOAD" ||
    comp?.type === "GENERATOR_3P" ||
    Boolean(comp && getProtectionPoleXs(comp.type));

  const isAuxiliary = isContact || comp?.type === "THERMAL_OVERLOAD";
  const actuatorControlsLocked = tripPending;
  const availableTags = comp ? getTagSuggestions(comp.type, components) : [];

  if (!comp && !wire) {
    if (activeTool === "wire" && simState === "stopped") {
      return (
        <div
          className={`${styles.panel} ${theme === "dark" ? styles.dark : ""}`}
        >
          <div className={styles.header}>
            <Text size={200} weight="semibold">
              Wire Style
            </Text>
            <Badge appearance="outline" color="informative" size="small">
              WIRE TOOL
            </Badge>
          </div>
          <div className={styles.body}>
            <Text size={100} style={{ opacity: 0.7 }}>
              Default style for new wires. Click a terminal or wire to connect,
              click grid to add bends, Space to flip bend, Esc to cancel.
            </Text>
            <Divider />
            <WireStyleEditor
              color={defaultWireColor}
              width={defaultWireWidth}
              onColorChange={setDefaultWireColor}
              onWidthChange={setDefaultWireWidth}
            />
            <Divider />
            <div className={styles.fieldGroup}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Label size="small" weight="semibold">
                  Ferrule Numbering
                </Label>
                <Switch
                  label="Show"
                  checked={showFerrules}
                  onChange={toggleFerrules}
                />
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Button
                  size="small"
                  appearance={
                    ferruleStandard === "IEEE" ? "primary" : "secondary"
                  }
                  onClick={() => {
                    setFerruleStandard("IEEE");
                    autoNumberFerrules("IEEE", false);
                  }}
                >
                  IEEE
                </Button>
                <Button
                  size="small"
                  appearance={
                    ferruleStandard === "IEC" ? "primary" : "secondary"
                  }
                  onClick={() => {
                    setFerruleStandard("IEC");
                    autoNumberFerrules("IEC", false);
                  }}
                >
                  IEC
                </Button>
              </div>
              <Input
                size="small"
                placeholder={`Auto (${ferruleStandard}) or enter custom...`}
                value={defaultWireFerrule}
                onChange={(_, d) => setDefaultWireFerrule(d.value)}
              />
            </div>
          </div>
        </div>
      );
    }
    return null;
  }

  if (wire) {
    const [x1, y1, x2, y2] = wire.points;
    const len = Math.round(getWireLength(wire.points));
    return (
      <div className={`${styles.panel} ${theme === "dark" ? styles.dark : ""}`}>
        <div className={styles.header}>
          <Text size={200} weight="semibold">
            Wire Segment
          </Text>
          <Badge appearance="outline" color="informative" size="small">
            WIRE
          </Badge>
        </div>
        <div className={styles.body}>
          <div className={styles.row}>
            <Text size={100} className={styles.label}>
              Start
            </Text>
            <Text size={100}>
              ({x1}, {y1})
            </Text>
          </div>
          <div className={styles.row}>
            <Text size={100} className={styles.label}>
              End
            </Text>
            <Text size={100}>
              ({x2}, {y2})
            </Text>
          </div>
          <div className={styles.row}>
            <Text size={100} className={styles.label}>
              Length
            </Text>
            <Text size={100}>{len} px</Text>
          </div>
          {simState === "stopped" && (
            <>
              <Divider />
              <div className={styles.fieldGroup}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Label size="small" weight="semibold">
                    Ferrule Number
                  </Label>
                  {wire.ferruleManual && (
                    <Badge appearance="outline" color="warning" size="small">
                      MANUAL
                    </Badge>
                  )}
                </div>
                <Input
                  size="small"
                  placeholder="e.g. L1, N, 1, 101..."
                  value={ferruleText}
                  onChange={(_, d) => setFerruleText(d.value)}
                  onBlur={() => {
                    const trimmed = ferruleText.trim();
                    updateWire(wire.id, {
                      ferrule: trimmed || undefined,
                      ferruleManual: Boolean(trimmed),
                    });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const trimmed = ferruleText.trim();
                      updateWire(wire.id, {
                        ferrule: trimmed || undefined,
                        ferruleManual: Boolean(trimmed),
                      });
                    }
                  }}
                />
              </div>
              <Divider />
              <WireStyleEditor
                color={wire.color ?? ""}
                width={wire.strokeWidth ?? DEFAULT_WIRE_WIDTH}
                onColorChange={(color) =>
                  updateWire(wire.id, { color: color || undefined })
                }
                onWidthChange={(strokeWidth) =>
                  updateWire(wire.id, { strokeWidth })
                }
              />
              <Divider />
              <Button
                icon={<Delete24Regular />}
                appearance="subtle"
                style={{ color: "#d32f2f" }}
                onClick={removeSelected}
              >
                Delete Wire
              </Button>
            </>
          )}
        </div>
      </div>
    );
  }

  const isEnergized = comp ? energizedComponents.has(comp.id) : false;
  const isTripped = comp ? trippedComponentIds.has(comp.id) : false;

  return (
    <div className={`${styles.panel} ${theme === "dark" ? styles.dark : ""}`}>
      <div className={styles.header}>
        <Text size={200} weight="semibold">
          Component
        </Text>
        {isEnergized && simState !== "stopped" ? (
          <Badge appearance="filled" color="success" size="small">
            ENERGIZED
          </Badge>
        ) : (
          <Badge appearance="outline" color="brand" size="small">
            {comp!.rotation ?? 0}°
          </Badge>
        )}
      </div>

      <div className={styles.body}>
        {simState !== "stopped" && (
          <div className={styles.liveBox}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 6,
              }}
            >
              <Text size={100} weight="semibold">
                Simulation Status
              </Text>
              <Badge
                appearance="filled"
                color={
                  isTripped ? "danger" : isEnergized ? "success" : "informative"
                }
                size="small"
              >
                {isTripped
                  ? "TRIPPED"
                  : isEnergized
                    ? "ON / ENERGIZED"
                    : "OFF / DE-ENERGIZED"}
              </Badge>
            </div>
            {(isShortCircuit || faultType) && (
              <Text size={100} style={{ color: "#d32f2f" }}>
                {faultType === "overload"
                  ? "Overload detected"
                  : "Short-circuit detected"}
                {tripPending
                  ? ` — protection trips in ${Math.max(0, tripDelayMs - faultElapsedMs).toFixed(0)} ms`
                  : trippedComponentIds.size > 0
                    ? " — device tripped (fault path highlighted)"
                    : " — no protective device found"}
              </Text>
            )}
            {actuatorControlsLocked && (
              <Text size={100} style={{ color: "#d32f2f" }}>
                Actuator controls are locked until the {tripDelayMs} ms trip
                completes.
              </Text>
            )}
          </div>
        )}

        {/* Type Info */}
        <div className={styles.typeRow}>
          <Text size={300} weight="semibold">
            {comp!.name?.trim() || comp!.label || comp!.type}
          </Text>
          <Text size={100} style={{ opacity: 0.65 }}>
            {TYPE_NAMES[comp!.type] ?? comp!.type}
          </Text>
        </div>

        <Divider />

        {/* Symbol Name (Descriptive Label on Schematic) */}
        <div className={styles.fieldGroup}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Label size="small" weight="semibold">
              Symbol Name
            </Label>
            <Switch
              label="Show"
              checked={comp!.showName !== false}
              disabled={simState !== "stopped"}
              onChange={(_, d) =>
                updateComponent(comp!.id, { showName: d.checked })
              }
            />
          </div>
          <Input
            size="small"
            disabled={simState !== "stopped"}
            placeholder="e.g. Start Motor, Main Supply..."
            value={itemName}
            onChange={(_, d) => setItemName(d.value)}
            onBlur={() => updateComponent(comp!.id, { name: itemName })}
            onKeyDown={(e) => {
              if (e.key === "Enter")
                updateComponent(comp!.id, { name: itemName });
            }}
          />
        </div>

        {/* Symbol ID (IEC Reference Designation / Link Tag) */}
        <div className={styles.fieldGroup}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Label size="small" weight="semibold">
              Symbol ID
            </Label>
            <Switch
              label="Show"
              checked={comp!.showLabel !== false}
              disabled={simState !== "stopped"}
              onChange={(_, d) =>
                updateComponent(comp!.id, { showLabel: d.checked })
              }
            />
          </div>
          <Input
            size="small"
            disabled={simState !== "stopped"}
            placeholder="e.g. KM1, Q1, S1..."
            value={label}
            onChange={(_, d) => setLabel(d.value)}
            onBlur={() => updateComponent(comp!.id, { label })}
            onKeyDown={(e) => {
              if (e.key === "Enter") updateComponent(comp!.id, { label });
            }}
          />

          {isAuxiliary && availableTags.length > 0 && (
            <div className={styles.hint}>
              <Text size={100} style={{ opacity: 0.7 }}>
                Suggested tags:
              </Text>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {availableTags.map((tag) => (
                  <button
                    key={tag}
                    className={styles.tagBtn}
                    disabled={simState !== "stopped"}
                    onClick={() => {
                      setLabel(tag);
                      updateComponent(comp!.id, { label: tag });
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Rotation Controls */}
        <div className={styles.fieldGroup}>
          <Label size="small" weight="semibold">
            Orientation
          </Label>
          <div className={styles.rotRow}>
            {([0, 90, 180, 270] as RotationAngle[]).map((deg) => (
              <button
                key={deg}
                disabled={simState !== "stopped"}
                className={`${styles.rotChip} ${(comp!.rotation ?? 0) === deg ? styles.rotActive : ""}`}
                onClick={() => updateComponent(comp!.id, { rotation: deg })}
              >
                {deg}°
              </button>
            ))}
            <Button
              size="small"
              disabled={simState !== "stopped"}
              icon={<ArrowRotateClockwise24Regular />}
              onClick={rotateSelected}
              title="Rotate 90° (R)"
            />
          </div>
          <div className={styles.rotRow} style={{ marginTop: 4 }}>
            <button
              disabled={simState !== "stopped"}
              className={`${styles.rotChip} ${comp!.flipX ? styles.rotActive : ""}`}
              onClick={() => mirrorSelected("x")}
              title="Mirror Horizontally (H)"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <FlipHorizontal24Regular style={{ fontSize: 14 }} /> Flip H
            </button>
            <button
              disabled={simState !== "stopped"}
              className={`${styles.rotChip} ${comp!.flipY ? styles.rotActive : ""}`}
              onClick={() => mirrorSelected("y")}
              title="Mirror Vertically (V)"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <FlipVertical24Regular style={{ fontSize: 14 }} /> Flip V
            </button>
          </div>
        </div>

        {/* Timer Delay Input */}
        {isTimer && (
          <div className={styles.fieldGroup}>
            <Label size="small" weight="semibold">
              Timer Delay (ms)
            </Label>
            <SpinButton
              size="small"
              disabled={simState !== "stopped"}
              min={100}
              max={60000}
              step={500}
              value={timerDelay}
              onChange={(_, d) => {
                const val =
                  typeof d.value === "number"
                    ? d.value
                    : Number(d.displayValue ?? timerDelay);
                setTimerDelay(val);
                updateComponent(comp!.id, { timerDelay: val });
              }}
            />
            {simState !== "stopped" && activeTimers[comp!.label] && (
              <div className={styles.hint}>
                <Text size={100} weight="semibold" style={{ color: "#0078d4" }}>
                  Progress:{" "}
                  {(activeTimers[comp!.label].elapsed / 1000).toFixed(1)}s /{" "}
                  {(activeTimers[comp!.label].total / 1000).toFixed(1)}s
                  {activeTimers[comp!.label].done ? " (TIMED OUT)" : ""}
                </Text>
              </div>
            )}
          </div>
        )}

        {comp && isOvercurrentProtectionType(comp.type) && (
          <div className={styles.fieldGroup}>
            <Label size="small" weight="semibold">
              Overcurrent Trip Rating (A)
            </Label>
            <SpinButton
              size="small"
              disabled={simState !== "stopped"}
              min={0.1}
              max={10000}
              step={1}
              precision={1}
              value={ratedCurrentAmps}
              onChange={(_, d) => {
                const value =
                  typeof d.value === "number"
                    ? d.value
                    : Number(d.displayValue ?? ratedCurrentAmps);
                if (!Number.isFinite(value) || value <= 0) return;
                setRatedCurrentAmps(value);
                updateComponent(comp.id, { ratedCurrentAmps: value });
              }}
            />
            <Text size={100} style={{ opacity: 0.65 }}>
              Trips on a short circuit or when estimated active load exceeds
              this value.
            </Text>
          </div>
        )}

        {comp && getDefaultLoadCurrent(comp.type) > 0 && (
          <div className={styles.fieldGroup}>
            <Label size="small" weight="semibold">
              Estimated Load Current (A)
            </Label>
            <SpinButton
              size="small"
              disabled={simState !== "stopped"}
              min={0}
              max={10000}
              step={0.5}
              precision={1}
              value={loadCurrentAmps}
              onChange={(_, d) => {
                const value =
                  typeof d.value === "number"
                    ? d.value
                    : Number(d.displayValue ?? loadCurrentAmps);
                if (!Number.isFinite(value) || value < 0) return;
                setLoadCurrentAmps(value);
                updateComponent(comp.id, { loadCurrentAmps: value });
              }}
            />
            <Text size={100} style={{ opacity: 0.65 }}>
              Simulation estimate only; active load currents are summed.
            </Text>
          </div>
        )}

        {/* Buzzer Audio Toggle */}
        {comp!.type === "BUZZER" && (
          <div className={styles.fieldGroup}>
            <Label size="small" weight="semibold">
              Buzzer Sound
            </Label>
            <Button
              size="small"
              disabled={simState !== "stopped"}
              appearance={comp!.muted ? "secondary" : "primary"}
              onClick={() =>
                updateComponent(comp!.id, { muted: !comp!.muted })
              }
            >
              {comp!.muted ? "Muted (Silent)" : "Sound On"}
            </Button>
          </div>
        )}

        {/* Lamp Color Selector */}
        {isLamp && (
          <div className={styles.fieldGroup}>
            <Label size="small" weight="semibold">
              Lamp Color
            </Label>
            <div className={styles.colorRow}>
              {LAMP_COLORS.map((c) => (
                <button
                  key={c.name}
                  disabled={simState !== "stopped"}
                  className={`${styles.colorChip} ${(comp!.color ?? "#00e676") === c.hex ? styles.colorActive : ""}`}
                  style={{ backgroundColor: c.hex }}
                  onClick={() => updateComponent(comp!.id, { color: c.hex })}
                  title={c.name}
                />
              ))}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 6,
              }}
            >
              <Label size="small" weight="semibold">
                Blinking
              </Label>
              <Switch
                label={comp!.blink ? "On" : "Off"}
                checked={Boolean(comp!.blink)}
                disabled={simState !== "stopped"}
                onChange={(_, d) =>
                  updateComponent(comp!.id, { blink: d.checked })
                }
              />
            </div>
          </div>
        )}

        {/* Interactive simulation controls */}
        {simState !== "stopped" && (isPushbutton || isSwitch) && (
          <div className={styles.simInteractive}>
            <Text size={100} weight="semibold">
              Simulate Actuator
            </Text>
            {isPushbutton && (
              <Button
                size="small"
                disabled={actuatorControlsLocked}
                appearance={
                  pressedButtons.has(comp!.id) ? "primary" : "secondary"
                }
                onClick={(event) => {
                  if (event.detail === 0) {
                    setButtonState(comp!.id, true);
                    window.setTimeout(
                      () => setButtonState(comp!.id, false),
                      120,
                    );
                  }
                }}
                onPointerDown={() => setButtonState(comp!.id, true)}
                onPointerUp={() => setButtonState(comp!.id, false)}
                onPointerLeave={() => setButtonState(comp!.id, false)}
              >
                {pressedButtons.has(comp!.id)
                  ? "Release Button"
                  : "Press Button"}
              </Button>
            )}
            {isSwitch && (
              <Button
                size="small"
                disabled={actuatorControlsLocked}
                appearance={
                  toggledSwitches.has(comp!.id) ? "primary" : "secondary"
                }
                onClick={() => {
                  toggleSwitch(comp!.id);
                  if (trippedComponentIds.has(comp!.id)) {
                    clearTrippedComponent(comp!.id);
                  }
                }}
              >
                {toggledSwitches.has(comp!.id)
                  ? "Toggle / Reset (ON)"
                  : "Toggle / Trip (OFF)"}
              </Button>
            )}
          </div>
        )}

        <Divider />

        {/* Coordinates */}
        <div className={styles.row}>
          <Text size={100} className={styles.label}>
            Position
          </Text>
          <Text size={100}>
            ({comp!.x}, {comp!.y})
          </Text>
        </div>

        <Divider />

        <Button
          icon={<Delete24Regular />}
          appearance="subtle"
          style={{ color: "#d32f2f" }}
          onClick={removeSelected}
          disabled={simState !== "stopped"}
        >
          Delete Component
        </Button>
      </div>
    </div>
  );
};

