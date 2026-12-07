import React from "react";
import { type IconRenderProps } from "./iconHelpers";

export function renderPowerSourceIcons({ type, color, sw }: IconRenderProps): React.ReactElement | null {
  switch (type) {
      /* ── Power Sources ────────────────────────────────── */
      case "POWER_DC_POS":
        return (
          <>
            <line
              x1={24}
              y1={6}
              x2={24}
              y2={42}
              stroke="#e91e63"
              strokeWidth={2.8}
            />
            <line
              x1={24}
              y1={24}
              x2={42}
              y2={24}
              stroke="#e91e63"
              strokeWidth={sw}
            />
            <text
              x={11}
              y={28}
              fontSize={12}
              fontWeight="bold"
              textAnchor="middle"
              fill="#e91e63"
            >
              +
            </text>
          </>
        );
      case "POWER_DC_NEG":
        return (
          <>
            <line
              x1={24}
              y1={6}
              x2={24}
              y2={42}
              stroke={color}
              strokeWidth={2.8}
            />
            <line
              x1={6}
              y1={24}
              x2={24}
              y2={24}
              stroke={color}
              strokeWidth={sw}
            />
            <text
              x={35}
              y={28}
              fontSize={14}
              fontWeight="bold"
              textAnchor="middle"
              fill={color}
            >
              -
            </text>
          </>
        );
      case "POWER_DC_PE":
        return (
          <>
            <line
              x1={6}
              y1={24}
              x2={26}
              y2={24}
              stroke={color}
              strokeWidth={sw}
            />
            <line
              x1={26}
              y1={13}
              x2={26}
              y2={35}
              stroke={color}
              strokeWidth={2.2}
            />
            <line
              x1={32}
              y1={17}
              x2={32}
              y2={31}
              stroke={color}
              strokeWidth={1.8}
            />
            <line
              x1={38}
              y1={21}
              x2={38}
              y2={27}
              stroke={color}
              strokeWidth={1.6}
            />
          </>
        );
      case "DC_BATTERY":
        return (
          <>
            <line
              x1={20}
              y1={8}
              x2={20}
              y2={19}
              stroke="#e91e63"
              strokeWidth={sw}
            />
            <line
              x1={20}
              y1={19}
              x2={42}
              y2={19}
              stroke="#e91e63"
              strokeWidth={sw}
            />
            <line
              x1={12}
              y1={21}
              x2={28}
              y2={21}
              stroke="#e91e63"
              strokeWidth={1.8}
            />
            <line
              x1={16}
              y1={26}
              x2={24}
              y2={26}
              stroke={color}
              strokeWidth={3}
            />
            <line
              x1={12}
              y1={31}
              x2={28}
              y2={31}
              stroke="#e91e63"
              strokeWidth={1.8}
            />
            <line
              x1={16}
              y1={36}
              x2={24}
              y2={36}
              stroke={color}
              strokeWidth={3}
            />
            <line
              x1={20}
              y1={36}
              x2={42}
              y2={36}
              stroke={color}
              strokeWidth={sw}
            />
            <text x={37} y={16} fontSize={9} fontWeight="bold" fill="#e91e63">
              +
            </text>
            <text x={38} y={44} fontSize={10} fontWeight="bold" fill={color}>
              -
            </text>
          </>
        );
      case "POWER_RAIL_L1":
      case "POWER_RAIL_L2":
      case "POWER_RAIL_L3": {
        const lbl =
          type === "POWER_RAIL_L1"
            ? "L1"
            : type === "POWER_RAIL_L2"
              ? "L2"
              : "L3";
        const c =
          type === "POWER_RAIL_L1"
            ? "#d32f2f"
            : type === "POWER_RAIL_L2"
              ? "#ef6c00"
              : "#6a1b9a";
        return (
          <>
            <line x1={24} y1={6} x2={24} y2={42} stroke={c} strokeWidth={2.8} />
            <line x1={24} y1={24} x2={42} y2={24} stroke={c} strokeWidth={sw} />
            <text
              x={11}
              y={28}
              fontSize={10}
              fontWeight="bold"
              textAnchor="middle"
              fill={c}
            >
              {lbl}
            </text>
          </>
        );
      }
      case "POWER_AC_N":
        return (
          <>
            <line
              x1={24}
              y1={6}
              x2={24}
              y2={42}
              stroke="#1565c0"
              strokeWidth={2.8}
            />
            <line
              x1={6}
              y1={24}
              x2={24}
              y2={24}
              stroke="#1565c0"
              strokeWidth={sw}
            />
            <text
              x={35}
              y={28}
              fontSize={11}
              fontWeight="bold"
              textAnchor="middle"
              fill="#1565c0"
            >
              N
            </text>
          </>
        );
      case "POWER_RAIL_PE":
        return (
          <>
            <line
              x1={22}
              y1={6}
              x2={22}
              y2={42}
              stroke="#388e3c"
              strokeWidth={2.8}
            />
            <line
              x1={6}
              y1={24}
              x2={30}
              y2={24}
              stroke="#388e3c"
              strokeWidth={sw}
            />
            <line
              x1={30}
              y1={15}
              x2={30}
              y2={33}
              stroke="#388e3c"
              strokeWidth={2}
            />
            <line
              x1={35}
              y1={18}
              x2={35}
              y2={30}
              stroke="#388e3c"
              strokeWidth={1.8}
            />
            <line
              x1={40}
              y1={21}
              x2={40}
              y2={27}
              stroke="#388e3c"
              strokeWidth={1.6}
            />
          </>
        );
      case "POWER_AC_1P_N":
        return (
          <>
            <rect
              x={8}
              y={10}
              width={22}
              height={28}
              rx={2}
              fill="none"
              stroke="#d32f2f"
              strokeWidth={sw}
            />
            <text
              x={19}
              y={27}
              fontSize={8}
              fontWeight="bold"
              textAnchor="middle"
              fill="#d32f2f"
            >
              1~N
            </text>
            <line
              x1={30}
              y1={17}
              x2={42}
              y2={17}
              stroke="#d32f2f"
              strokeWidth={sw}
            />
            <line
              x1={30}
              y1={31}
              x2={42}
              y2={31}
              stroke="#1565c0"
              strokeWidth={sw}
            />
          </>
        );
      case "POWER_AC_3P":
      case "POWER_AC_3P_N":
      case "POWER_AC_3P_N_PE": {
        const lines =
          type === "POWER_AC_3P" ? 3 : type === "POWER_AC_3P_N" ? 4 : 5;
        const ys =
          lines === 3
            ? [15, 24, 33]
            : lines === 4
              ? [12, 20, 28, 36]
              : [10, 17, 24, 31, 38];
        return (
          <>
            <rect
              x={7}
              y={7}
              width={23}
              height={34}
              rx={2}
              fill="none"
              stroke="#6a1b9a"
              strokeWidth={sw}
            />
            <text
              x={18.5}
              y={27}
              fontSize={8.5}
              fontWeight="bold"
              textAnchor="middle"
              fill="#6a1b9a"
            >
              3~
            </text>
            {ys.map((y, i) => (
              <line
                key={i}
                x1={30}
                y1={y}
                x2={42}
                y2={y}
                stroke={i === 3 ? "#1565c0" : i === 4 ? "#388e3c" : "#6a1b9a"}
                strokeWidth={sw}
              />
            ))}
          </>
        );
      }
      case "INVERTER_1P":
      case "INVERTER_3P":
        return (
          <>
            <line
              x1={4}
              y1={16}
              x2={12}
              y2={16}
              stroke="#e91e63"
              strokeWidth={sw}
            />
            <line
              x1={4}
              y1={32}
              x2={12}
              y2={32}
              stroke={color}
              strokeWidth={sw}
            />
            <rect
              x={12}
              y={10}
              width={24}
              height={28}
              rx={2}
              fill="none"
              stroke={color}
              strokeWidth={sw}
            />
            <line
              x1={12}
              y1={38}
              x2={36}
              y2={10}
              stroke={color}
              strokeWidth={1.2}
            />
            <text
              x={18}
              y={20}
              fontSize={8}
              fontWeight="bold"
              textAnchor="middle"
              fill="#e91e63"
            >
              =
            </text>
            <text
              x={29}
              y={34}
              fontSize={7.5}
              fontWeight="bold"
              textAnchor="middle"
              fill={color}
            >
              {type === "INVERTER_1P" ? "1~" : "3~"}
            </text>
            <line
              x1={36}
              y1={16}
              x2={44}
              y2={16}
              stroke="#d32f2f"
              strokeWidth={sw}
            />
            {type === "INVERTER_3P" && (
              <line
                x1={36}
                y1={24}
                x2={44}
                y2={24}
                stroke="#ef6c00"
                strokeWidth={sw}
              />
            )}
            <line
              x1={36}
              y1={32}
              x2={44}
              y2={32}
              stroke={type === "INVERTER_1P" ? "#1565c0" : "#6a1b9a"}
              strokeWidth={sw}
            />
          </>
        );
      case "GENERATOR_3P":
        return (
          <>
            <line
              x1={4}
              y1={16}
              x2={13}
              y2={16}
              stroke={color}
              strokeWidth={1.4}
            />
            <line
              x1={4}
              y1={32}
              x2={13}
              y2={32}
              stroke={color}
              strokeWidth={1.4}
            />
            <circle
              cx={24}
              cy={24}
              r={12}
              fill="none"
              stroke={color}
              strokeWidth={sw}
            />
            <text
              x={24}
              y={24}
              fontSize={9.5}
              fontWeight="bold"
              textAnchor="middle"
              fill={color}
            >
              G
            </text>
            <text
              x={24}
              y={32}
              fontSize={6.5}
              fontWeight="bold"
              textAnchor="middle"
              fill={color}
            >
              3~
            </text>
            <line
              x1={34}
              y1={14}
              x2={44}
              y2={14}
              stroke="#d32f2f"
              strokeWidth={sw}
            />
            <line
              x1={36}
              y1={21}
              x2={44}
              y2={21}
              stroke="#ef6c00"
              strokeWidth={sw}
            />
            <line
              x1={36}
              y1={28}
              x2={44}
              y2={28}
              stroke="#6a1b9a"
              strokeWidth={sw}
            />
            <line
              x1={34}
              y1={35}
              x2={44}
              y2={35}
              stroke="#1565c0"
              strokeWidth={sw}
            />
          </>
        );

      /* ── Pushbuttons & Switches ───────────────────────── */
    default:
      return null;
  }
}
