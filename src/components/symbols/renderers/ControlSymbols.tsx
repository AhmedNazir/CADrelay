import React from "react";
import { Rect, Line, Circle, Text, Arc } from "react-konva";
import type { SymbolRenderProps } from "./types";

export function renderControlSymbols({
  comp,
  sc,
  isDark,
  isActive,
  isPressed,
  isToggled,
  timerStatus,
}: SymbolRenderProps): React.ReactElement | null {
  switch (comp.type) {
      /* ── Contacts ─────────────────────────────────────── */
      case "NO_CONTACT":
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Line points={[26, 8, 26, 32]} stroke={sc} strokeWidth={2.5} />
            <Line points={[54, 8, 54, 32]} stroke={sc} strokeWidth={2.5} />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

      case "NC_CONTACT":
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Line points={[26, 8, 26, 32]} stroke={sc} strokeWidth={2.5} />
            <Line points={[54, 8, 54, 32]} stroke={sc} strokeWidth={2.5} />
            <Line points={[26, 6, 54, 6]} stroke={sc} strokeWidth={2.5} />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

      case "TIMER_NO_CONTACT":
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Line points={[26, 8, 26, 32]} stroke={sc} strokeWidth={2.5} />
            <Line points={[54, 8, 54, 32]} stroke={sc} strokeWidth={2.5} />
            {/* Parachute / umbrella arc for timed contact */}
            <Arc
              x={40}
              y={12}
              innerRadius={10}
              outerRadius={12}
              angle={180}
              rotation={180}
              fill={sc}
            />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

      case "TIMER_NC_CONTACT":
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Line points={[26, 8, 26, 32]} stroke={sc} strokeWidth={2.5} />
            <Line points={[54, 8, 54, 32]} stroke={sc} strokeWidth={2.5} />
            <Line points={[26, 6, 54, 6]} stroke={sc} strokeWidth={2.5} />
            <Arc
              x={40}
              y={12}
              innerRadius={10}
              outerRadius={12}
              angle={180}
              rotation={180}
              fill={sc}
            />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

      /* ── Coils ────────────────────────────────────────── */
      case "COIL":
        return (
          <>
            <Line
              points={[0, 20, 22, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Rect
              x={22}
              y={10}
              width={36}
              height={20}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#00e67625" : isDark ? "#232333" : "#fafafa"}
              cornerRadius={2}
            />
            <Text
              x={22}
              y={14}
              width={36}
              text="KM"
              align="center"
              fontSize={11}
              fontStyle="bold"
              fill={sc}
            />
            <Line
              points={[58, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

      case "COIL_SET":
        return (
          <>
            <Line
              points={[0, 20, 22, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Rect
              x={22}
              y={10}
              width={36}
              height={20}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#00e67625" : isDark ? "#232333" : "#fafafa"}
              cornerRadius={2}
            />
            <Text
              x={22}
              y={14}
              width={36}
              text="[S]"
              align="center"
              fontSize={11}
              fontStyle="bold"
              fill={sc}
            />
            <Line
              points={[58, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

      case "COIL_RESET":
        return (
          <>
            <Line
              points={[0, 20, 22, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Rect
              x={22}
              y={10}
              width={36}
              height={20}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#00e67625" : isDark ? "#232333" : "#fafafa"}
              cornerRadius={2}
            />
            <Text
              x={22}
              y={14}
              width={36}
              text="[R]"
              align="center"
              fontSize={11}
              fontStyle="bold"
              fill={sc}
            />
            <Line
              points={[58, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

      case "TIMER_TON": {
        const elapsed = timerStatus?.elapsed ?? 0;
        const total = timerStatus?.total ?? comp.timerDelay ?? 2000;
        const pct = Math.min(1, elapsed / Math.max(1, total));
        return (
          <>
            <Line
              points={[0, 20, 14, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Rect
              x={14}
              y={6}
              width={52}
              height={28}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#00e67620" : isDark ? "#28283c" : "#f0f4ff"}
              cornerRadius={3}
            />
            {/* Progress bar inside timer */}
            {isActive && (
              <Rect
                x={16}
                y={28}
                width={48 * pct}
                height={4}
                fill={timerStatus?.done ? "#00e676" : "#2196f3"}
                cornerRadius={1}
              />
            )}
            <Text
              x={14}
              y={9}
              width={52}
              text="TON"
              align="center"
              fontSize={10}
              fontStyle="bold"
              fill={sc}
            />
            <Text
              x={14}
              y={20}
              width={52}
              text={
                isActive
                  ? `${(elapsed / 1000).toFixed(1)}s`
                  : `${((comp.timerDelay ?? 2000) / 1000).toFixed(1)}s`
              }
              align="center"
              fontSize={9}
              fill={sc}
            />
            <Line
              points={[66, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      case "TIMER_TOF": {
        const remaining = timerStatus
          ? (timerStatus.elapsed / 1000).toFixed(1)
          : ((comp.timerDelay ?? 2000) / 1000).toFixed(1);
        return (
          <>
            <Line
              points={[0, 20, 14, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Rect
              x={14}
              y={6}
              width={52}
              height={28}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#00e67620" : isDark ? "#28283c" : "#f0f4ff"}
              cornerRadius={3}
            />
            <Text
              x={14}
              y={9}
              width={52}
              text="TOF"
              align="center"
              fontSize={10}
              fontStyle="bold"
              fill={sc}
            />
            <Text
              x={14}
              y={20}
              width={52}
              text={`${remaining}s`}
              align="center"
              fontSize={9}
              fill={sc}
            />
            <Line
              points={[66, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      /* ── Switches & Inputs ────────────────────────────── */
      case "PUSHBUTTON_NO": {
        const pressed = isPressed ?? false;
        const py = pressed ? 16 : 10;
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Line points={[26, 12, 26, 28]} stroke={sc} strokeWidth={2.5} />
            <Line points={[54, 12, 54, 28]} stroke={sc} strokeWidth={2.5} />
            {/* Actuator arm */}
            <Line
              points={[32, py, 48, py]}
              stroke={sc}
              strokeWidth={3}
              lineCap="round"
            />
            <Line points={[40, py, 40, py + 8]} stroke={sc} strokeWidth={2} />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      case "PUSHBUTTON_NC": {
        const pressed = isPressed ?? false;
        const py = pressed ? 6 : 10;
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Line points={[26, 12, 26, 28]} stroke={sc} strokeWidth={2.5} />
            <Line points={[54, 12, 54, 28]} stroke={sc} strokeWidth={2.5} />
            <Line points={[26, 10, 54, 10]} stroke={sc} strokeWidth={2.5} />
            <Line
              points={[32, py, 48, py]}
              stroke={sc}
              strokeWidth={3}
              lineCap="round"
            />
            <Line points={[40, py, 40, py + 4]} stroke={sc} strokeWidth={2} />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      case "EMERGENCY_STOP": {
        const open = isToggled ?? false; // latched open when clicked
        const yOffset = open ? -6 : 0;
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Line points={[26, 12, 26, 28]} stroke={sc} strokeWidth={2.5} />
            <Line points={[54, 12, 54, 28]} stroke={sc} strokeWidth={2.5} />
            <Line
              points={[26, 10 + yOffset, 54, 10 + yOffset]}
              stroke={sc}
              strokeWidth={2.5}
            />
            {/* Red Mushroom head */}
            <Arc
              x={40}
              y={6 + yOffset}
              innerRadius={0}
              outerRadius={12}
              angle={180}
              rotation={180}
              fill="#d32f2f"
              stroke="#b71c1c"
              strokeWidth={1}
            />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      case "SWITCH_TOGGLE": {
        const closed = isToggled ?? false;
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Circle
              x={26}
              y={20}
              radius={3}
              stroke={sc}
              strokeWidth={2}
              fill={sc}
            />
            <Circle
              x={54}
              y={20}
              radius={3}
              stroke={sc}
              strokeWidth={2}
              fill={sc}
            />
            <Line
              points={[26, 20, closed ? 54 : 48, closed ? 20 : 8]}
              stroke={sc}
              strokeWidth={2.5}
              lineCap="round"
            />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      case "CIRCUIT_BREAKER": {
        const tripped = isToggled ?? false; // open if tripped/switched off
        return (
          <>
            <Line
              points={[0, 20, 24, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Circle
              x={24}
              y={20}
              radius={3}
              stroke={sc}
              strokeWidth={2}
              fill={sc}
            />
            <Circle
              x={56}
              y={20}
              radius={3}
              stroke={sc}
              strokeWidth={2}
              fill={sc}
            />
            <Line
              points={[24, 20, tripped ? 44 : 56, tripped ? 8 : 20]}
              stroke={sc}
              strokeWidth={2.5}
              lineCap="round"
            />
            {/* Cross tick representing circuit breaker mechanism */}
            <Line points={[40, 16, 44, 12]} stroke={sc} strokeWidth={2} />
            <Line
              points={[56, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      case "FUSE":
        return (
          <>
            <Line
              points={[0, 20, 22, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Rect
              x={22}
              y={13}
              width={36}
              height={14}
              stroke={sc}
              strokeWidth={2}
              fill="transparent"
            />
            <Line points={[22, 20, 58, 20]} stroke={sc} strokeWidth={1.5} />
            <Line
              points={[58, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

      case "THERMAL_OVERLOAD":
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Line points={[26, 12, 26, 28]} stroke={sc} strokeWidth={2.5} />
            <Line points={[54, 12, 54, 28]} stroke={sc} strokeWidth={2.5} />
            <Line points={[26, 10, 54, 10]} stroke={sc} strokeWidth={2.5} />
            {/* Thermal bimetal U-shape symbol */}
            <Line
              points={[34, 10, 34, 6, 46, 6, 46, 10]}
              stroke={sc}
              strokeWidth={2}
            />
            <Line
              points={[54, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );

    default:
      return null;
  }
}
