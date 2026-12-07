import React from "react";
import { Group, Line, Circle, Text, Arc } from "react-konva";
import type { SymbolRenderProps } from "./types";
import { ACTIVE_COLOR } from "./types";

export function renderOutputSymbols({
  comp,
  sc,
  isDark,
  isActive,
  simTick,
}: SymbolRenderProps): React.ReactElement | null {
  switch (comp.type) {
      /* ── Outputs & Actuators ──────────────────────────── */
      case "LAMP": {
        const lampColor = comp.color ?? "#00e676";
        const lit =
          isActive && (!comp.blink || Math.floor(simTick / 20) % 2 === 0);
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Circle
              x={40}
              y={20}
              radius={14}
              stroke={sc}
              strokeWidth={2}
              fill={lit ? lampColor : isDark ? "#222233" : "#fafafa"}
              shadowColor={lit ? lampColor : undefined}
              shadowBlur={lit ? 14 : 0}
            />
            {/* Cross inside lamp */}
            <Line
              points={[30, 10, 50, 30]}
              stroke={lit ? "#ffffff" : sc}
              strokeWidth={2}
            />
            <Line
              points={[30, 30, 50, 10]}
              stroke={lit ? "#ffffff" : sc}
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
      }

      case "LAMP_AC": {
        const lampColor = comp.color ?? "#00e676";
        const lit =
          isActive && (!comp.blink || Math.floor(simTick / 20) % 2 === 0);
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Circle
              x={40}
              y={20}
              radius={14}
              stroke={sc}
              strokeWidth={2}
              fill={lit ? lampColor : isDark ? "#222233" : "#fafafa"}
              shadowColor={lit ? lampColor : undefined}
              shadowBlur={lit ? 14 : 0}
            />
            {/* Sine wave inside for AC */}
            <Line
              points={[30, 20, 35, 12, 40, 20, 45, 28, 50, 20]}
              stroke={lit ? "#ffffff" : sc}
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
      }

      case "LAMP_DC": {
        const lampColor = comp.color ?? "#00e676";
        const lit =
          isActive && (!comp.blink || Math.floor(simTick / 20) % 2 === 0);
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Circle
              x={40}
              y={20}
              radius={14}
              stroke={sc}
              strokeWidth={2}
              fill={lit ? lampColor : isDark ? "#222233" : "#fafafa"}
              shadowColor={lit ? lampColor : undefined}
              shadowBlur={lit ? 14 : 0}
            />
            {/* DC symbol: + and - inside */}
            <Text
              x={32}
              y={10}
              width={16}
              text="+"
              align="center"
              fontSize={14}
              fontStyle="bold"
              fill={lit ? "#ffffff" : sc}
            />
            <Text
              x={32}
              y={22}
              width={16}
              text="−"
              align="center"
              fontSize={14}
              fontStyle="bold"
              fill={lit ? "#ffffff" : sc}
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

      case "MOTOR_1P": {
        const angle = isActive ? (simTick * 25) % 360 : 0;
        return (
          <>
            <Line
              points={[0, 20, 24, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Circle
              x={40}
              y={20}
              radius={16}
              stroke={sc}
              strokeWidth={2.5}
              fill={isActive ? "#2196f325" : isDark ? "#20283c" : "#f0f5ff"}
            />
            <Text
              x={25}
              y={13}
              width={30}
              text="M"
              align="center"
              fontSize={12}
              fontStyle="bold"
              fill={sc}
            />
            <Text
              x={25}
              y={24}
              width={30}
              text="1~"
              align="center"
              fontSize={8}
              fill={sc}
            />
            {/* Spinning rotor indicator ticks */}
            {isActive && (
              <Group x={40} y={20} rotation={angle}>
                <Circle x={11} y={0} radius={2} fill={ACTIVE_COLOR} />
                <Circle x={-11} y={0} radius={2} fill={ACTIVE_COLOR} />
              </Group>
            )}
            <Line
              points={[56, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      case "MOTOR_3P": {
        const angle = isActive ? (simTick * 35) % 360 : 0;
        return (
          <>
            <Line
              points={[0, 20, 24, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Circle
              x={40}
              y={20}
              radius={16}
              stroke={sc}
              strokeWidth={2.5}
              fill={isActive ? "#2196f330" : isDark ? "#20283c" : "#f0f5ff"}
            />
            <Text
              x={25}
              y={13}
              width={30}
              text="M"
              align="center"
              fontSize={12}
              fontStyle="bold"
              fill={sc}
            />
            <Text
              x={25}
              y={24}
              width={30}
              text="3~"
              align="center"
              fontSize={8}
              fontStyle="bold"
              fill={sc}
            />
            {/* 3-bladed rotating indicator */}
            {isActive && (
              <Group x={40} y={20} rotation={angle}>
                <Line
                  points={[0, 0, 0, -11]}
                  stroke={ACTIVE_COLOR}
                  strokeWidth={2}
                />
                <Line
                  points={[0, 0, 9.5, 5.5]}
                  stroke={ACTIVE_COLOR}
                  strokeWidth={2}
                />
                <Line
                  points={[0, 0, -9.5, 5.5]}
                  stroke={ACTIVE_COLOR}
                  strokeWidth={2}
                />
              </Group>
            )}
            <Line
              points={[56, 20, 80, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
          </>
        );
      }

      case "BUZZER":
        return (
          <>
            <Line
              points={[0, 20, 26, 20]}
              stroke={sc}
              strokeWidth={2}
              lineCap="round"
            />
            <Arc
              x={40}
              y={20}
              innerRadius={0}
              outerRadius={14}
              angle={180}
              rotation={270}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#ff980040" : "transparent"}
            />
            <Line points={[40, 6, 40, 34]} stroke={sc} strokeWidth={2} />
            {/* Sound waves when active */}
            {isActive && (
              <>
                <Arc
                  x={40}
                  y={20}
                  innerRadius={18}
                  outerRadius={19}
                  angle={80}
                  rotation={320}
                  fill="#ff9800"
                />
                <Arc
                  x={40}
                  y={20}
                  innerRadius={22}
                  outerRadius={23}
                  angle={80}
                  rotation={320}
                  fill="#ff9800"
                />
              </>
            )}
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
