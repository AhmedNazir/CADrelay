import React from "react";
import { Group, Rect, Line, Circle, Text } from "react-konva";
import type { SymbolRenderProps } from "./types";
import { ACTIVE_COLOR, L1_COLOR, L2_COLOR, L3_COLOR, PE_COLOR } from "./types";

export function renderPowerSourceSymbols({
  comp,
  sc,
  isDark,
  isActive,
  simTick,
}: SymbolRenderProps): React.ReactElement | null {
  switch (comp.type) {
      /* ── Power Rails ──────────────────────────────────── */
      case "POWER_RAIL_L1":
        return (
          <>
            <Line
              points={[40, 0, 40, 40]}
              stroke={L1_COLOR}
              strokeWidth={5}
              lineCap="round"
            />
            <Line
              points={[40, 20, 80, 20]}
              stroke={isActive ? ACTIVE_COLOR : L1_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={8}
              y={13}
              text="L1"
              fontSize={13}
              fontStyle="bold"
              fill={L1_COLOR}
            />
          </>
        );

      case "POWER_RAIL_L2":
        return (
          <>
            <Line
              points={[40, 0, 40, 40]}
              stroke={L2_COLOR}
              strokeWidth={5}
              lineCap="round"
            />
            <Line
              points={[0, 20, 40, 20]}
              stroke={isActive ? ACTIVE_COLOR : L2_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={46}
              y={13}
              text="L2"
              fontSize={13}
              fontStyle="bold"
              fill={L2_COLOR}
            />
          </>
        );

      case "POWER_RAIL_L3":
        return (
          <>
            <Line
              points={[40, 0, 40, 40]}
              stroke={L3_COLOR}
              strokeWidth={5}
              lineCap="round"
            />
            <Line
              points={[40, 20, 80, 20]}
              stroke={isActive ? ACTIVE_COLOR : L3_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={8}
              y={13}
              text="L3"
              fontSize={13}
              fontStyle="bold"
              fill={L3_COLOR}
            />
          </>
        );

      case "POWER_RAIL_PE":
        return (
          <>
            <Line
              points={[40, 0, 40, 40]}
              stroke={PE_COLOR}
              strokeWidth={5}
              lineCap="round"
            />
            <Line
              points={[0, 20, 40, 20]}
              stroke={isActive ? ACTIVE_COLOR : PE_COLOR}
              strokeWidth={2.5}
            />
            {/* Standard IEC Earth bars */}
            <Line points={[40, 20, 54, 20]} stroke={PE_COLOR} strokeWidth={2} />
            <Line
              points={[54, 11, 54, 29]}
              stroke={PE_COLOR}
              strokeWidth={2.5}
            />
            <Line points={[59, 14, 59, 26]} stroke={PE_COLOR} strokeWidth={2} />
            <Line points={[64, 17, 64, 23]} stroke={PE_COLOR} strokeWidth={2} />
            <Text
              x={12}
              y={5}
              text="PE"
              fontSize={10}
              fontStyle="bold"
              fill={PE_COLOR}
            />
          </>
        );

      case "POWER_AC_N":
        return (
          <>
            <Line
              points={[40, 0, 40, 40]}
              stroke={L2_COLOR}
              strokeWidth={5}
              lineCap="round"
            />
            <Line
              points={[0, 20, 40, 20]}
              stroke={isActive ? ACTIVE_COLOR : L2_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={48}
              y={13}
              text="N"
              fontSize={13}
              fontStyle="bold"
              fill={L2_COLOR}
            />
          </>
        );

      case "POWER_DC_POS":
        return (
          <>
            <Line
              points={[40, 0, 40, 40]}
              stroke="#e91e63"
              strokeWidth={5}
              lineCap="round"
            />
            <Line
              points={[40, 20, 80, 20]}
              stroke={isActive ? ACTIVE_COLOR : "#e91e63"}
              strokeWidth={2.5}
            />
            <Text
              x={4}
              y={13}
              text="+DC"
              fontSize={11}
              fontStyle="bold"
              fill="#e91e63"
            />
          </>
        );

      case "POWER_DC_NEG":
        return (
          <>
            <Line
              points={[40, 0, 40, 40]}
              stroke="#37474f"
              strokeWidth={5}
              lineCap="round"
            />
            <Line
              points={[0, 20, 40, 20]}
              stroke={isActive ? ACTIVE_COLOR : "#37474f"}
              strokeWidth={2.5}
            />
            <Text
              x={48}
              y={13}
              text="-DC"
              fontSize={11}
              fontStyle="bold"
              fill={isDark ? "#90a4ae" : "#37474f"}
            />
          </>
        );

      case "POWER_DC_PE":
        return (
          <>
            <Line
              points={[0, 20, 46, 20]}
              stroke={isActive ? ACTIVE_COLOR : "#546e7a"}
              strokeWidth={2.5}
            />
            {/* Standard Chassis / DC Earth symbol */}
            <Line
              points={[46, 10, 46, 30]}
              stroke="#546e7a"
              strokeWidth={2.5}
            />
            <Line points={[52, 14, 52, 26]} stroke="#546e7a" strokeWidth={2} />
            <Line points={[58, 17, 58, 23]} stroke="#546e7a" strokeWidth={2} />
            <Text
              x={10}
              y={4}
              text="GND"
              fontSize={9}
              fontStyle="bold"
              fill="#546e7a"
            />
          </>
        );

      case "POWER_AC_1P_N":
        return (
          <>
            <Rect
              x={4}
              y={-12}
              width={56}
              height={64}
              stroke={L1_COLOR}
              strokeWidth={2}
              fill={isDark ? "#231f28" : "#fff5f5"}
              cornerRadius={4}
            />
            <Text
              x={6}
              y={9}
              width={32}
              text="AC"
              align="center"
              fontSize={11}
              fontStyle="bold"
              fill={L1_COLOR}
            />
            <Text
              x={6}
              y={23}
              width={32}
              text="1~+N"
              align="center"
              fontSize={9}
              fontStyle="bold"
              fill={sc}
            />
            {/* L1 terminal at (80, 0) */}
            <Line points={[60, 0, 80, 0]} stroke={L1_COLOR} strokeWidth={2.5} />
            <Text
              x={38}
              y={-5}
              width={18}
              align="right"
              text="L1"
              fontSize={9}
              fontStyle="bold"
              fill={L1_COLOR}
            />
            {/* N terminal at (80, 40) */}
            <Line
              points={[60, 40, 80, 40]}
              stroke={L2_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={35}
              width={18}
              align="right"
              text="N"
              fontSize={9}
              fontStyle="bold"
              fill={L2_COLOR}
            />
          </>
        );

      case "POWER_AC_3P":
        return (
          <>
            <Rect
              x={4}
              y={-12}
              width={56}
              height={64}
              stroke={L3_COLOR}
              strokeWidth={2}
              fill={isDark ? "#221f2c" : "#faf5ff"}
              cornerRadius={4}
            />
            <Text
              x={6}
              y={9}
              width={32}
              text="AC"
              align="center"
              fontSize={11}
              fontStyle="bold"
              fill={L3_COLOR}
            />
            <Text
              x={6}
              y={23}
              width={32}
              text="3~"
              align="center"
              fontSize={11}
              fontStyle="bold"
              fill={sc}
            />
            <Line points={[60, 0, 80, 0]} stroke={L1_COLOR} strokeWidth={2.5} />
            <Text
              x={38}
              y={-5}
              width={18}
              align="right"
              text="L1"
              fontSize={9}
              fontStyle="bold"
              fill={L1_COLOR}
            />
            <Line
              points={[60, 20, 80, 20]}
              stroke="#ef6c00"
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={15}
              width={18}
              align="right"
              text="L2"
              fontSize={9}
              fontStyle="bold"
              fill="#ef6c00"
            />
            <Line
              points={[60, 40, 80, 40]}
              stroke={L3_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={35}
              width={18}
              align="right"
              text="L3"
              fontSize={9}
              fontStyle="bold"
              fill={L3_COLOR}
            />
          </>
        );

      case "POWER_AC_3P_N":
        return (
          <>
            <Rect
              x={4}
              y={-30}
              width={56}
              height={82}
              stroke={L3_COLOR}
              strokeWidth={2}
              fill={isDark ? "#221f2c" : "#faf5ff"}
              cornerRadius={4}
            />
            <Text
              x={6}
              y={-2}
              width={32}
              text="AC 3~"
              align="center"
              fontSize={10}
              fontStyle="bold"
              fill={L3_COLOR}
            />
            <Text
              x={6}
              y={12}
              width={32}
              text="+ N"
              align="center"
              fontSize={10}
              fontStyle="bold"
              fill={L2_COLOR}
            />
            <Line
              points={[60, -20, 80, -20]}
              stroke={L1_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={-25}
              width={18}
              align="right"
              text="L1"
              fontSize={9}
              fontStyle="bold"
              fill={L1_COLOR}
            />
            <Line points={[60, 0, 80, 0]} stroke="#ef6c00" strokeWidth={2.5} />
            <Text
              x={38}
              y={-5}
              width={18}
              align="right"
              text="L2"
              fontSize={9}
              fontStyle="bold"
              fill="#ef6c00"
            />
            <Line
              points={[60, 20, 80, 20]}
              stroke={L3_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={15}
              width={18}
              align="right"
              text="L3"
              fontSize={9}
              fontStyle="bold"
              fill={L3_COLOR}
            />
            <Line
              points={[60, 40, 80, 40]}
              stroke={L2_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={35}
              width={18}
              align="right"
              text="N"
              fontSize={9}
              fontStyle="bold"
              fill={L2_COLOR}
            />
          </>
        );

      case "POWER_AC_3P_N_PE":
        return (
          <>
            <Rect
              x={4}
              y={-30}
              width={56}
              height={102}
              stroke={L3_COLOR}
              strokeWidth={2}
              fill={isDark ? "#221f2c" : "#faf5ff"}
              cornerRadius={4}
            />
            <Text
              x={6}
              y={6}
              width={32}
              text="AC 3~"
              align="center"
              fontSize={10}
              fontStyle="bold"
              fill={L3_COLOR}
            />
            <Text
              x={6}
              y={20}
              width={32}
              text="N+PE"
              align="center"
              fontSize={9}
              fontStyle="bold"
              fill={PE_COLOR}
            />
            <Line
              points={[60, -20, 80, -20]}
              stroke={L1_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={-25}
              width={18}
              align="right"
              text="L1"
              fontSize={9}
              fontStyle="bold"
              fill={L1_COLOR}
            />
            <Line points={[60, 0, 80, 0]} stroke="#ef6c00" strokeWidth={2.5} />
            <Text
              x={38}
              y={-5}
              width={18}
              align="right"
              text="L2"
              fontSize={9}
              fontStyle="bold"
              fill="#ef6c00"
            />
            <Line
              points={[60, 20, 80, 20]}
              stroke={L3_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={15}
              width={18}
              align="right"
              text="L3"
              fontSize={9}
              fontStyle="bold"
              fill={L3_COLOR}
            />
            <Line
              points={[60, 40, 80, 40]}
              stroke={L2_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={35}
              width={18}
              align="right"
              text="N"
              fontSize={9}
              fontStyle="bold"
              fill={L2_COLOR}
            />
            <Line
              points={[60, 60, 80, 60]}
              stroke={PE_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={38}
              y={55}
              width={18}
              align="right"
              text="PE"
              fontSize={9}
              fontStyle="bold"
              fill={PE_COLOR}
            />
          </>
        );

      case "DC_BATTERY":
        return (
          <>
            <Rect
              x={8}
              y={-12}
              width={50}
              height={64}
              stroke="#e91e63"
              strokeWidth={1.5}
              dash={[3, 2]}
              fill={isDark ? "#261d24" : "#fff0f6"}
              cornerRadius={4}
            />
            {/* Standard IEC Battery cells */}
            <Line points={[21, 13, 45, 13]} stroke="#e91e63" strokeWidth={2} />
            <Line points={[27, 19, 39, 19]} stroke="#37474f" strokeWidth={4} />
            <Line points={[21, 25, 45, 25]} stroke="#e91e63" strokeWidth={2} />
            <Line points={[27, 31, 39, 31]} stroke="#37474f" strokeWidth={4} />
            {/* + Lead at (80, 0) */}
            <Line
              points={[33, 13, 33, 0, 80, 0]}
              stroke="#e91e63"
              strokeWidth={2.5}
            />
            <Text
              x={64}
              y={-13}
              text="+"
              fontSize={11}
              fontStyle="bold"
              fill="#e91e63"
            />
            {/* - Lead at (80, 40) */}
            <Line
              points={[33, 31, 33, 40, 80, 40]}
              stroke="#37474f"
              strokeWidth={2.5}
            />
            <Text
              x={65}
              y={26}
              text="-"
              fontSize={12}
              fontStyle="bold"
              fill={isDark ? "#90a4ae" : "#37474f"}
            />
          </>
        );

      case "INVERTER_1P":
        return (
          <>
            {/* DC Input leads on left */}
            <Line points={[0, 0, 16, 0]} stroke="#e91e63" strokeWidth={2.5} />
            <Text
              x={3}
              y={-13}
              text="+"
              fontSize={11}
              fontStyle="bold"
              fill="#e91e63"
            />
            <Line points={[0, 40, 16, 40]} stroke="#37474f" strokeWidth={2.5} />
            <Text
              x={4}
              y={26}
              text="-"
              fontSize={12}
              fontStyle="bold"
              fill={isDark ? "#90a4ae" : "#37474f"}
            />
            {/* Converter Box */}
            <Rect
              x={16}
              y={-12}
              width={48}
              height={64}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#00e6761c" : isDark ? "#202634" : "#f0f7ff"}
              cornerRadius={4}
            />
            <Line points={[18, 50, 62, -10]} stroke={sc} strokeWidth={1.5} />
            <Text
              x={22}
              y={-3}
              text="="
              fontSize={13}
              fontStyle="bold"
              fill="#e91e63"
            />
            <Text
              x={42}
              y={31}
              text="1~"
              fontSize={11}
              fontStyle="bold"
              fill={sc}
            />
            {/* AC Output leads on right */}
            <Line
              points={[64, 0, 80, 0]}
              stroke={isActive ? ACTIVE_COLOR : L1_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={66}
              y={-13}
              text="L1"
              fontSize={9}
              fontStyle="bold"
              fill={L1_COLOR}
            />
            <Line
              points={[64, 40, 80, 40]}
              stroke={L2_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={68}
              y={27}
              text="N"
              fontSize={9}
              fontStyle="bold"
              fill={L2_COLOR}
            />
          </>
        );

      case "INVERTER_3P":
        return (
          <>
            {/* DC Input leads on left */}
            <Line points={[0, 0, 16, 0]} stroke="#e91e63" strokeWidth={2.5} />
            <Text
              x={3}
              y={-13}
              text="+"
              fontSize={11}
              fontStyle="bold"
              fill="#e91e63"
            />
            <Line points={[0, 40, 16, 40]} stroke="#37474f" strokeWidth={2.5} />
            <Text
              x={4}
              y={26}
              text="-"
              fontSize={12}
              fontStyle="bold"
              fill={isDark ? "#90a4ae" : "#37474f"}
            />
            {/* Converter Box */}
            <Rect
              x={16}
              y={-12}
              width={48}
              height={64}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#00e6761c" : isDark ? "#202634" : "#f0f7ff"}
              cornerRadius={4}
            />
            <Line points={[18, 50, 62, -10]} stroke={sc} strokeWidth={1.5} />
            <Text
              x={22}
              y={-3}
              text="="
              fontSize={13}
              fontStyle="bold"
              fill="#e91e63"
            />
            <Text
              x={41}
              y={31}
              text="3~"
              fontSize={11}
              fontStyle="bold"
              fill={sc}
            />
            {/* 3-Phase AC Output leads on right */}
            <Line
              points={[64, 0, 80, 0]}
              stroke={isActive ? ACTIVE_COLOR : L1_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={66}
              y={-12}
              text="L1"
              fontSize={8}
              fontStyle="bold"
              fill={L1_COLOR}
            />
            <Line
              points={[64, 20, 80, 20]}
              stroke={isActive ? ACTIVE_COLOR : "#ef6c00"}
              strokeWidth={2.5}
            />
            <Text
              x={66}
              y={8}
              text="L2"
              fontSize={8}
              fontStyle="bold"
              fill="#ef6c00"
            />
            <Line
              points={[64, 40, 80, 40]}
              stroke={isActive ? ACTIVE_COLOR : L3_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={66}
              y={28}
              text="L3"
              fontSize={8}
              fontStyle="bold"
              fill={L3_COLOR}
            />
          </>
        );

      case "GENERATOR_3P": {
        const angle = isActive ? (simTick * 30) % 360 : 0;
        return (
          <>
            {/* Auto-start control terminals C1, C2 on left */}
            <Line points={[0, 0, 22, 0]} stroke={sc} strokeWidth={2} />
            <Text
              x={1}
              y={-12}
              text="C1"
              fontSize={9}
              fontStyle="bold"
              fill={sc}
            />
            <Line points={[0, 40, 22, 40]} stroke={sc} strokeWidth={2} />
            <Text
              x={1}
              y={28}
              text="C2"
              fontSize={9}
              fontStyle="bold"
              fill={sc}
            />

            {/* 3-Phase + N Outputs on right (connected cleanly to generator bus) */}
            <Line
              points={[52, -20, 80, -20]}
              stroke={isActive ? ACTIVE_COLOR : L1_COLOR}
              strokeWidth={2.5}
            />
            <Line
              points={[52, -20, 52, 0]}
              stroke={isActive ? ACTIVE_COLOR : L1_COLOR}
              strokeWidth={2}
            />
            <Text
              x={65}
              y={-32}
              text="L1"
              fontSize={8}
              fontStyle="bold"
              fill={L1_COLOR}
            />

            <Line
              points={[56, 0, 80, 0]}
              stroke={isActive ? ACTIVE_COLOR : "#ef6c00"}
              strokeWidth={2.5}
            />
            <Text
              x={65}
              y={-12}
              text="L2"
              fontSize={8}
              fontStyle="bold"
              fill="#ef6c00"
            />

            <Line
              points={[56, 20, 80, 20]}
              stroke={isActive ? ACTIVE_COLOR : L3_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={65}
              y={8}
              text="L3"
              fontSize={8}
              fontStyle="bold"
              fill={L3_COLOR}
            />

            <Line
              points={[52, 40, 80, 40]}
              stroke={L2_COLOR}
              strokeWidth={2.5}
            />
            <Text
              x={67}
              y={28}
              text="N"
              fontSize={8}
              fontStyle="bold"
              fill={L2_COLOR}
            />

            {/* Generator Circle */}
            <Circle
              x={38}
              y={16}
              radius={20}
              stroke={sc}
              strokeWidth={2.5}
              fill={isActive ? "#1b3a2b" : isDark ? "#232838" : "#fffdf0"}
            />
            <Text
              x={20}
              y={6}
              width={36}
              text="G"
              align="center"
              fontSize={12}
              fontStyle="bold"
              fill={sc}
            />
            <Text
              x={20}
              y={20}
              width={36}
              text="3~"
              align="center"
              fontSize={9}
              fontStyle="bold"
              fill={sc}
            />

            {isActive && (
              <Group x={38} y={16} rotation={angle}>
                <Circle x={15} y={0} radius={2} fill={ACTIVE_COLOR} />
                <Circle x={-15} y={0} radius={2} fill={ACTIVE_COLOR} />
              </Group>
            )}
          </>
        );
      }

    default:
      return null;
  }
}
