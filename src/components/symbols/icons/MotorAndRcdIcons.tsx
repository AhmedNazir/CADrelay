import React from "react";
import { getXs, type IconRenderProps } from "./iconHelpers";

export function renderMotorAndRcdIcons({ type, color, sw }: IconRenderProps): React.ReactNode {
  switch (type) {
      case "MOTOR_3P_V":
      case "MOTOR_3P_6T":
        return (
          <>
            <line
              x1={16}
              y1={4}
              x2={16}
              y2={14}
              stroke={color}
              strokeWidth={sw}
            />
            <line
              x1={24}
              y1={4}
              x2={24}
              y2={12}
              stroke={color}
              strokeWidth={sw}
            />
            <line
              x1={32}
              y1={4}
              x2={32}
              y2={14}
              stroke={color}
              strokeWidth={sw}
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
              fontSize={10}
              fontWeight="bold"
              textAnchor="middle"
              fill={color}
            >
              M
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
            {type === "MOTOR_3P_6T" && (
              <>
                <line
                  x1={16}
                  y1={34}
                  x2={16}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={24}
                  y1={36}
                  x2={24}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={32}
                  y1={34}
                  x2={32}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
              </>
            )}
          </>
        );

      case "HEATER_1P":
      case "HEATER_3P": {
        const xs = getXs(type === "HEATER_1P" ? 1 : 3);
        return xs.map((x, i) => (
          <g key={i}>
            <line
              x1={x}
              y1={4}
              x2={x}
              y2={12}
              stroke={color}
              strokeWidth={sw}
            />
            <rect
              x={x - 3.5}
              y={12}
              width={7}
              height={24}
              fill="none"
              stroke={color}
              strokeWidth={sw}
            />
            <line
              x1={x}
              y1={36}
              x2={x}
              y2={44}
              stroke={color}
              strokeWidth={sw}
            />
          </g>
        ));
      }

      case "RCD_2P":
      case "RCD_4P": {
        const count = type === "RCD_2P" ? 2 : 4;
        const xs = count === 2 ? [20, 34] : [17, 25, 33, 41];
        return (
          <>
            {/* Differential relay box on left */}
            <rect
              x={5}
              y={12}
              width={7}
              height={7}
              fill="none"
              stroke={color}
              strokeWidth={1.2}
            />
            <line
              x1={8.5}
              y1={12}
              x2={8.5}
              y2={19}
              stroke={color}
              strokeWidth={1}
            />
            <line
              x1={5}
              y1={15.5}
              x2={12}
              y2={15.5}
              stroke={color}
              strokeWidth={1}
            />
            <line
              x1={12}
              y1={15.5}
              x2={xs[xs.length - 1] - 2}
              y2={15.5}
              stroke={color}
              strokeWidth={1.1}
              strokeDasharray="2,2"
            />
            <polyline
              points={`8.5,19 8.5,34 ${xs[0] - 3},34`}
              fill="none"
              stroke={color}
              strokeWidth={1.1}
              strokeDasharray="2,2"
            />
            {/* Toroidal coil oval */}
            <ellipse
              cx={(xs[0] + xs[xs.length - 1]) / 2}
              cy={34}
              rx={(xs[xs.length - 1] - xs[0]) / 2 + 4}
              ry={4}
              fill="none"
              stroke={color}
              strokeWidth={1.3}
            />
            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={5}
                  x2={x}
                  y2={12}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x - 4}
                  y1={13}
                  x2={x}
                  y2={26}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x}
                  y1={26}
                  x2={x}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
              </g>
            ))}
          </>
        );
      }

      case "RCBO_1PN":
      case "RCBO_2P":
      case "RCBO_3P":
      case "RCBO_4P": {
        const count =
          type === "RCBO_1PN" || type === "RCBO_2P"
            ? 2
            : type === "RCBO_3P"
              ? 3
              : 4;
        const xs =
          count === 2
            ? [20, 34]
            : count === 3
              ? [18, 28, 38]
              : [16, 24, 32, 40];
        return (
          <>
            {/* Differential relay box on left */}
            <rect
              x={5}
              y={11}
              width={7}
              height={7}
              fill="none"
              stroke={color}
              strokeWidth={1.2}
            />
            <line
              x1={8.5}
              y1={11}
              x2={8.5}
              y2={18}
              stroke={color}
              strokeWidth={1}
            />
            <line
              x1={5}
              y1={14.5}
              x2={12}
              y2={14.5}
              stroke={color}
              strokeWidth={1}
            />
            <line
              x1={12}
              y1={14.5}
              x2={xs[xs.length - 1] - 2}
              y2={14.5}
              stroke={color}
              strokeWidth={1.1}
              strokeDasharray="2,2"
            />
            <polyline
              points={`8.5,18 8.5,33 ${xs[0] - 4},33`}
              fill="none"
              stroke={color}
              strokeWidth={1.1}
              strokeDasharray="2,2"
            />

            {/* [I>] trip box */}
            <rect
              x={xs[0] - 4}
              y={28}
              width={xs[xs.length - 1] - xs[0] + 8}
              height={9}
              fill="none"
              stroke={color}
              strokeWidth={1.2}
            />
            <text
              x={(xs[0] + xs[xs.length - 1]) / 2}
              y={35}
              fontSize={6.5}
              fontWeight="bold"
              textAnchor="middle"
              fill={color}
            >
              I&gt;
            </text>

            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={5}
                  x2={x}
                  y2={11}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x - 4}
                  y1={12}
                  x2={x}
                  y2={24}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x}
                  y1={24}
                  x2={x}
                  y2={28}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x}
                  y1={37}
                  x2={x}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
              </g>
            ))}
          </>
        );
      }
    default:
      return null;
  }
}
