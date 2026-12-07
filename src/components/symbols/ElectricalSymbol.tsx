import React from "react";
import { Group, Rect, Circle, Text } from "react-konva";
import type { CanvasComponent } from "../../store/canvasStore";
import type { SimState, TimerStatus } from "../../store/simStore";
import { snapPoint } from "../../utils/snapGrid";
import { getProtectionPoleXs, getComponentTerminals } from "../../engine/graph";
import {
  SYMBOL_W,
  SYMBOL_H,
  WIRE_COLOR,
  ACTIVE_COLOR,
  SEL_COLOR,
  type SymbolRenderProps,
} from "./renderers/types";
import { renderControlSymbols } from "./renderers/ControlSymbols";
import { renderOutputSymbols } from "./renderers/OutputSymbols";
import { renderPowerSourceSymbols } from "./renderers/PowerSourceSymbols";
import { renderProtectionAndLoadSymbols } from "./renderers/ProtectionAndLoadSymbols";

export { SYMBOL_W, SYMBOL_H };

interface Props {
  component: CanvasComponent;
  isSelected: boolean;
  isActive: boolean;
  isPressed?: boolean;
  isToggled?: boolean;
  timerStatus?: TimerStatus;
  theme: "light" | "dark";
  simState: SimState;
  simTick?: number; // for rotating motor animation
  isWireTool?: boolean;
  interactionsDisabled?: boolean;
  connectedTerminalKeys?: Set<string>;
  terminalNames?: [string, string];
  showSymbolId?: boolean;
  showSymbolName?: boolean;
  showTerminalNumbers?: boolean;
  showJunctionDots?: boolean;
  onClick: () => void;
  onContextMenu?: () => void;
  onDragEnd: (x: number, y: number) => void;
  onToggleInteractive?: () => void;
  onMomentaryChange?: (pressed: boolean) => void;
}

function getSymbolBounds(type: string): {
  left: number;
  right: number;
  top: number;
  bottom: number;
} {
  const poleXs = getProtectionPoleXs(type);
  if (poleXs) {
    const minX = Math.min(...poleXs);
    const maxX = Math.max(...poleXs);
    return {
      left: 40 + minX - 18,
      right: 40 + maxX + 14,
      top: -20,
      bottom: 60,
    };
  }
  switch (type) {
    case "PHASE_FAILURE":
      return { left: 6, right: 74, top: -20, bottom: 38 };
    case "MOTOR_3P_V":
      return { left: 10, right: 70, top: -20, bottom: 52 };
    case "MOTOR_3P_6T":
      return { left: 10, right: 70, top: -20, bottom: 60 };
    case "POWER_AC_1P_N":
    case "POWER_AC_3P":
    case "DC_BATTERY":
    case "INVERTER_1P":
    case "INVERTER_3P":
      return { left: 0, right: SYMBOL_W, top: -14, bottom: 54 };
    case "POWER_AC_3P_N":
      return { left: 0, right: SYMBOL_W, top: -32, bottom: 54 };
    case "POWER_AC_3P_N_PE":
      return { left: 0, right: SYMBOL_W, top: -32, bottom: 74 };
    case "GENERATOR_3P":
      return { left: 0, right: SYMBOL_W, top: -30, bottom: 54 };
    default:
      return { left: 0, right: SYMBOL_W, top: 0, bottom: SYMBOL_H };
  }
}

export const ElectricalSymbol: React.FC<Props> = ({
  component: comp,
  isSelected,
  isActive,
  isPressed,
  isToggled,
  timerStatus,
  theme,
  simState,
  simTick = 0,
  isWireTool = false,
  interactionsDisabled = false,
  connectedTerminalKeys,
  terminalNames,
  showSymbolId = true,
  showSymbolName = true,
  showTerminalNumbers = true,
  showJunctionDots = true,
  onClick,
  onContextMenu,
  onDragEnd,
  onToggleInteractive,
  onMomentaryChange,
}) => {
  const isDark = theme === "dark";
  const sc = isActive
    ? ACTIVE_COLOR
    : isDark
      ? WIRE_COLOR.dark
      : WIRE_COLOR.light;
  const rot = comp.rotation ?? 0;
  const isSimRunning = simState === "running" || simState === "paused";

  const poleXs = getProtectionPoleXs(comp.type);
  const isNonSwitchPole =
    comp.type.startsWith("CONTACTOR_") || comp.type.startsWith("HEATER_");

  const isInteractive =
    comp.type === "PUSHBUTTON_NO" ||
    comp.type === "PUSHBUTTON_NC" ||
    comp.type === "EMERGENCY_STOP" ||
    comp.type === "SWITCH_TOGGLE" ||
    comp.type === "CIRCUIT_BREAKER" ||
    comp.type === "THERMAL_OVERLOAD" ||
    comp.type === "GENERATOR_3P" ||
    (Boolean(poleXs) && !isNonSwitchPole);
  const isMomentaryButton =
    comp.type === "PUSHBUTTON_NO" || comp.type === "PUSHBUTTON_NC";
  const releaseTimeoutRef = React.useRef<number | null>(null);
  const releaseMomentaryButton = React.useCallback(() => {
    if (releaseTimeoutRef.current !== null) {
      window.clearTimeout(releaseTimeoutRef.current);
    }
    releaseTimeoutRef.current = window.setTimeout(() => {
      onMomentaryChange?.(false);
      releaseTimeoutRef.current = null;
    }, 120);
  }, [onMomentaryChange]);

  React.useEffect(() => {
    if (!isMomentaryButton || !isPressed || !isSimRunning) return;
    const release = () => releaseMomentaryButton();
    window.addEventListener("mouseup", release);
    window.addEventListener("touchend", release);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("mouseup", release);
      window.removeEventListener("touchend", release);
      window.removeEventListener("blur", release);
    };
  }, [
    isMomentaryButton,
    isPressed,
    isSimRunning,
    onMomentaryChange,
    releaseMomentaryButton,
  ]);

  const handleClick = (e: any) => {
    if (isWireTool && !isSimRunning) {
      onClick();
      return;
    }
    e.cancelBubble = true;
    if (interactionsDisabled && isInteractive && isSimRunning) {
      onClick();
      return;
    }
    if (isMomentaryButton && isSimRunning) {
      onClick();
    } else if (isInteractive && isSimRunning && onToggleInteractive) {
      onToggleInteractive();
    } else {
      onClick();
    }
  };

  const renderProps: SymbolRenderProps = {
    comp,
    sc,
    isDark,
    isActive,
    isPressed,
    isToggled,
    isSimRunning,
    simTick,
    timerStatus,
    poleXs,
  };

  const renderSymbolContent = () =>
    renderControlSymbols(renderProps) ??
    renderOutputSymbols(renderProps) ??
    renderPowerSourceSymbols(renderProps) ??
    renderProtectionAndLoadSymbols(renderProps) ?? (
      <Rect
        x={20}
        y={10}
        width={40}
        height={20}
        stroke={sc}
        strokeWidth={2}
        fill="transparent"
      />
    );

  const bounds = getSymbolBounds(comp.type);
  const fx = comp.flipX ? -1 : 1;
  const fy = comp.flipY ? -1 : 1;

  return (
    <Group
      x={comp.x}
      y={comp.y}
      rotation={rot}
      scaleX={fx}
      scaleY={fy}
      offset={{ x: SYMBOL_W / 2, y: SYMBOL_H / 2 }}
      draggable={simState === "stopped" && !isWireTool}
      onClick={handleClick}
      onContextMenu={(e) => {
        if (isWireTool && !isSimRunning) return;
        e.evt.preventDefault();
        e.cancelBubble = true;
        onContextMenu?.();
      }}
      onMouseDown={(e) => {
        if (
          e.evt.button === 0 &&
          isMomentaryButton &&
          isSimRunning &&
          !interactionsDisabled
        ) {
          e.cancelBubble = true;
          onMomentaryChange?.(true);
        }
      }}
      onMouseUp={() => {
        if (isMomentaryButton) releaseMomentaryButton();
      }}
      onTouchStart={(e) => {
        if (isMomentaryButton && isSimRunning && !interactionsDisabled) {
          e.cancelBubble = true;
          onMomentaryChange?.(true);
        }
      }}
      onTouchEnd={() => {
        if (isMomentaryButton) releaseMomentaryButton();
      }}
      onDragMove={(e) => {
        const [x, y] = snapPoint(e.target.x(), e.target.y());
        e.target.position({ x, y });
      }}
      onDragEnd={(e) => {
        const [x, y] = snapPoint(e.target.x(), e.target.y());
        e.target.position({ x, y });
        onDragEnd(x, y);
      }}
      onMouseEnter={(e) => {
        const container = e.target.getStage()?.container();
        if (container)
          container.style.cursor =
            isWireTool && !isSimRunning
              ? "crosshair"
              : isSimRunning
                ? isInteractive && interactionsDisabled
                  ? "not-allowed"
                  : isInteractive
                    ? "pointer"
                    : "default"
                : "pointer";
      }}
      onMouseLeave={(e) => {
        if (isMomentaryButton) releaseMomentaryButton();
        const container = e.target.getStage()?.container();
        if (container)
          container.style.cursor =
            isWireTool && !isSimRunning ? "crosshair" : "default";
      }}
    >
      {/* Hit target covering the symbol bounds for reliable selection and interaction */}
      <Rect
        x={bounds.left - 4}
        y={bounds.top - 4}
        width={bounds.right - bounds.left + 8}
        height={bounds.bottom - bounds.top + 8}
        fill="transparent"
      />

      {/* Selection outline */}
      {isSelected && (
        <Rect
          x={bounds.left - 5}
          y={bounds.top - 5}
          width={bounds.right - bounds.left + 10}
          height={bounds.bottom - bounds.top + 10}
          stroke={SEL_COLOR}
          strokeWidth={1.5}
          dash={[5, 3]}
          fill={SEL_COLOR + "14"}
          cornerRadius={4}
          listening={false}
        />
      )}

      {/* Interactive hover highlight in simulation */}
      {isInteractive && isSimRunning && (
        <Rect
          x={bounds.left}
          y={bounds.top}
          width={bounds.right - bounds.left}
          height={bounds.bottom - bounds.top}
          stroke={interactionsDisabled ? "#d32f2f90" : "#0078d480"}
          strokeWidth={1}
          cornerRadius={2}
          listening={false}
        />
      )}

      {renderSymbolContent()}

      {/* Terminal connection dots & IEC terminal numbers */}
      {(() => {
        const localTerminals = getComponentTerminals({
          ...comp,
          x: 0,
          y: 0,
          rotation: 0,
        });
        const worldTerminals = getComponentTerminals(comp);
        const isRail =
          comp.type.startsWith("POWER_RAIL_") ||
          comp.type === "POWER_AC_N" ||
          comp.type.startsWith("POWER_DC_");

        return localTerminals.map((t, idx) => {
          const worldT = worldTerminals[idx];
          const isConnected = Boolean(
            connectedTerminalKeys &&
              worldT &&
              connectedTerminalKeys.has(worldT.key),
          );
          const showConnectedDot = isConnected && showJunctionDots;
          const dx = worldT ? worldT.x - comp.x : t.x;
          const dy = worldT ? worldT.y - comp.y : t.y;
          const isVerticalPin = Math.abs(dy) >= Math.abs(dx);

          return (
            <React.Fragment key={`pin-${idx}`}>
              {(showConnectedDot || simState === "stopped") && (
                <Circle
                  x={40 + t.x}
                  y={20 + t.y}
                  radius={showConnectedDot ? 4.3 : isWireTool ? 3.2 : 2.2}
                  fill={
                    showConnectedDot
                      ? "#000000"
                      : isWireTool
                        ? isDark
                          ? "#58a6ffc0"
                          : "#0969dac0"
                        : isDark
                          ? "#58a6ff80"
                          : "#0969da80"
                  }
                  stroke={
                    showConnectedDot
                      ? isDark
                        ? "#e6edf3"
                        : "#ffffff"
                      : undefined
                  }
                  strokeWidth={showConnectedDot ? 1.1 : 0}
                  listening={false}
                />
              )}
              {!isRail && showTerminalNumbers && (
                <Group
                  x={40 + t.x}
                  y={20 + t.y}
                  rotation={-rot}
                  scaleX={fx}
                  scaleY={fy}
                >
                  <Text
                    x={isVerticalPin ? -17 : dx < 0 ? 4 : -22}
                    y={isVerticalPin ? (dy < 0 ? 4 : -13) : -12}
                    width={18}
                    text={terminalNames?.[idx] ?? t.name}
                    fontSize={8.5}
                    fontStyle="bold"
                    fill={isDark ? "#8b949e" : "#57606a"}
                    align={isVerticalPin ? "right" : dx < 0 ? "left" : "right"}
                    fontFamily="'Segoe UI', system-ui, sans-serif"
                    listening={false}
                  />
                </Group>
              )}
            </React.Fragment>
          );
        });
      })()}

      {/* Component tag label positioned clear of terminal wires */}
      {(() => {
        const worldTerminals = getComponentTerminals(comp);
        const hasVerticalTerminals = worldTerminals.some(
          (t) => Math.abs(t.y - comp.y) >= Math.abs(t.x - comp.x),
        );
        const isQuarterTurn = rot === 90 || rot === 270;
        const boxHalfW = isQuarterTurn
          ? (bounds.bottom - bounds.top) / 2
          : (bounds.right - bounds.left) / 2;
        const boxHalfH = isQuarterTurn
          ? Math.min(24, (bounds.right - bounds.left) / 2)
          : (bounds.bottom - bounds.top) / 2;

        const isDefaultSingleBox =
          bounds.left === 0 && bounds.right === SYMBOL_W;
        const labelOffsetX =
          (isDefaultSingleBox && !isQuarterTurn ? 24 : boxHalfW) + 4;

        const trimmedName =
          showSymbolName && comp.showName !== false
            ? (comp.name?.trim() ?? "")
            : "";
        const trimmedLabel =
          showSymbolId && comp.showLabel !== false
            ? (comp.label?.trim() ?? "")
            : "";
        const showBoth =
          Boolean(trimmedName) &&
          Boolean(trimmedLabel) &&
          trimmedName.toLowerCase() !== trimmedLabel.toLowerCase();
        const primaryText = trimmedLabel || trimmedName;
        const textX = hasVerticalTerminals ? labelOffsetX : -SYMBOL_W / 2;
        const textWidth = hasVerticalTerminals ? 88 : SYMBOL_W;
        const textAlign = hasVerticalTerminals ? "left" : "center";
        const primaryY = hasVerticalTerminals
          ? showBoth
            ? -11
            : -6
          : boxHalfH + 5;

        return (
          <Group
            x={(bounds.left + bounds.right) / 2}
            y={(bounds.top + bounds.bottom) / 2}
            rotation={-rot}
            scaleX={fx}
            scaleY={fy}
          >
            {primaryText && (
              <Text
                x={textX}
                y={primaryY}
                width={textWidth}
                text={primaryText}
                fontSize={10}
                fontStyle="bold"
                fill={isDark ? "#b0bec5" : "#37474f"}
                align={textAlign}
                fontFamily="'Segoe UI', system-ui, sans-serif"
                listening={false}
              />
            )}
            {showBoth && (
              <Text
                x={textX}
                y={primaryY + 11}
                width={textWidth}
                text={trimmedName}
                fontSize={9}
                fill={isDark ? "#8b949e" : "#57606a"}
                align={textAlign}
                fontFamily="'Segoe UI', system-ui, sans-serif"
                listening={false}
              />
            )}
          </Group>
        );
      })()}
    </Group>
  );
};
