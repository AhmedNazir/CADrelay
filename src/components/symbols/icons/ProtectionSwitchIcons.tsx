import React from "react";
import { getXs, type IconRenderProps } from "./iconHelpers";

export function renderProtectionSwitchIcons({ type, color, sw }: IconRenderProps): React.ReactNode {
  switch (type) {
      case "PHASE_FAILURE":
        return (
          <>
            <line
              x1={14}
              y1={8}
              x2={14}
              y2={16}
              stroke={color}
              strokeWidth={sw}
            />
            <line
              x1={24}
              y1={8}
              x2={24}
              y2={16}
              stroke={color}
              strokeWidth={sw}
            />
            <line
              x1={34}
              y1={8}
              x2={34}
              y2={16}
              stroke={color}
              strokeWidth={sw}
            />
            <rect
              x={8}
              y={16}
              width={32}
              height={18}
              fill="none"
              stroke={color}
              strokeWidth={sw}
            />
            <polygon
              points="24,20 18,31 30,31"
              fill="none"
              stroke={color}
              strokeWidth={sw}
            />
          </>
        );

      case "FUSE_1P":
      case "FUSE_2P":
      case "FUSE_3P":
      case "FUSE_4P": {
        const count =
          type === "FUSE_1P"
            ? 1
            : type === "FUSE_2P"
              ? 2
              : type === "FUSE_3P"
                ? 3
                : 4;
        const xs = getXs(count);
        const w = count >= 4 ? 5 : 7;
        return xs.map((x, i) => (
          <g key={i}>
            <line
              x1={x}
              y1={4}
              x2={x}
              y2={44}
              stroke={color}
              strokeWidth={sw}
            />
            <rect
              x={x - w / 2}
              y={15}
              width={w}
              height={18}
              fill="none"
              stroke={color}
              strokeWidth={sw}
            />
          </g>
        ));
      }

      case "OVERLOAD_1P":
      case "OVERLOAD_2P":
      case "OVERLOAD_3P": {
        const count =
          type === "OVERLOAD_1P" ? 1 : type === "OVERLOAD_2P" ? 2 : 3;
        const xs = getXs(count);
        return (
          <>
            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={4}
                  x2={x}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
                <polyline
                  points={`${x - 4},18 ${x + 5},18 ${x + 5},23 ${x - 2},23 ${x - 2},28 ${x + 5},28 ${x + 5},32 ${x - 4},32`}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.3}
                />
              </g>
            ))}
            {count > 1 && (
              <line
                x1={xs[0] - 4}
                y1={25}
                x2={xs[xs.length - 1] + 5}
                y2={25}
                stroke={color}
                strokeWidth={1.2}
                strokeDasharray="2,2"
              />
            )}
          </>
        );
      }

      case "FUSE_DISC_1P":
      case "FUSE_DISC_1PN":
      case "FUSE_DISC_2P":
      case "FUSE_DISC_3P":
      case "FUSE_DISC_3PN":
      case "FUSE_DISC_4P": {
        const count =
          type === "FUSE_DISC_1P"
            ? 1
            : type === "FUSE_DISC_1PN" || type === "FUSE_DISC_2P"
              ? 2
              : type === "FUSE_DISC_3P"
                ? 3
                : 4;
        const hasNeutralLast =
          type === "FUSE_DISC_1PN" || type === "FUSE_DISC_3PN";
        const xs = getXs(count);
        return (
          <>
            {xs.map((x, i) => {
              const isNeutral = hasNeutralLast && i === xs.length - 1;
              return (
                <g key={i}>
                  <line
                    x1={x}
                    y1={6}
                    x2={x}
                    y2={13}
                    stroke={color}
                    strokeWidth={sw}
                  />
                  <line
                    x1={x - 3}
                    y1={13}
                    x2={x + 3}
                    y2={13}
                    stroke={color}
                    strokeWidth={sw}
                  />
                  <line
                    x1={x - 5}
                    y1={16}
                    x2={x}
                    y2={33}
                    stroke={color}
                    strokeWidth={sw}
                  />
                  {!isNeutral && (
                    <rect
                      x={x - 5.5}
                      y={19}
                      width={5}
                      height={11}
                      fill="none"
                      stroke={color}
                      strokeWidth={1.3}
                      transform={`rotate(-16 ${x - 3} 24)`}
                    />
                  )}
                  <line
                    x1={x}
                    y1={33}
                    x2={x}
                    y2={44}
                    stroke={color}
                    strokeWidth={sw}
                  />
                </g>
              );
            })}
            {count > 1 && (
              <line
                x1={xs[0] - 3}
                y1={24}
                x2={xs[xs.length - 1] - 2}
                y2={24}
                stroke={color}
                strokeWidth={1.2}
                strokeDasharray="2,2"
              />
            )}
          </>
        );
      }

      case "ISOLATOR_1P":
      case "ISOLATOR_2P":
      case "ISOLATOR_3P":
      case "ISOLATOR_4P": {
        const count =
          type === "ISOLATOR_1P"
            ? 1
            : type === "ISOLATOR_2P"
              ? 2
              : type === "ISOLATOR_3P"
                ? 3
                : 4;
        const xs = getXs(count);
        return (
          <>
            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={6}
                  x2={x}
                  y2={14}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x - 3}
                  y1={14}
                  x2={x + 3}
                  y2={14}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x - 5}
                  y1={17}
                  x2={x}
                  y2={33}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x}
                  y1={33}
                  x2={x}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
              </g>
            ))}
            {/* Manual handle on left */}
            <polyline
              points={`${xs[0] - 8},21 ${xs[0] - 5},21 ${xs[0] - 5},27 ${xs[0] - 2},27`}
              fill="none"
              stroke={color}
              strokeWidth={1.3}
            />
            <line
              x1={xs[0] - 3}
              y1={24}
              x2={xs[xs.length - 1] - 2}
              y2={24}
              stroke={color}
              strokeWidth={1.2}
              strokeDasharray="2,2"
            />
          </>
        );
      }

      case "MCB_1P":
      case "MCB_2P":
      case "MCB_3P":
      case "MCB_4P": {
        const count =
          type === "MCB_1P"
            ? 1
            : type === "MCB_2P"
              ? 2
              : type === "MCB_3P"
                ? 3
                : 4;
        const xs = getXs(count);
        return (
          <>
            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={6}
                  x2={x}
                  y2={14}
                  stroke={color}
                  strokeWidth={sw}
                />
                {/* Trip X cross */}
                <line
                  x1={x - 2.5}
                  y1={11.5}
                  x2={x + 2.5}
                  y2={16.5}
                  stroke={color}
                  strokeWidth={1.3}
                />
                <line
                  x1={x + 2.5}
                  y1={11.5}
                  x2={x - 2.5}
                  y2={16.5}
                  stroke={color}
                  strokeWidth={1.3}
                />
                <line
                  x1={x - 5}
                  y1={17}
                  x2={x}
                  y2={33}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x}
                  y1={33}
                  x2={x}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
              </g>
            ))}
            {count > 1 && (
              <line
                x1={xs[0] - 3}
                y1={24}
                x2={xs[xs.length - 1] - 2}
                y2={24}
                stroke={color}
                strokeWidth={1.2}
                strokeDasharray="2,2"
              />
            )}
          </>
        );
      }

      case "MCCB_1P":
      case "MCCB_2P":
      case "MCCB_3P":
      case "MCCB_4P": {
        const count =
          type === "MCCB_1P"
            ? 1
            : type === "MCCB_2P"
              ? 2
              : type === "MCCB_3P"
                ? 3
                : 4;
        const xs = getXs(count);
        return (
          <>
            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={6}
                  x2={x}
                  y2={14}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x - 2.5}
                  y1={11.5}
                  x2={x + 2.5}
                  y2={16.5}
                  stroke={color}
                  strokeWidth={1.3}
                />
                <line
                  x1={x + 2.5}
                  y1={11.5}
                  x2={x - 2.5}
                  y2={16.5}
                  stroke={color}
                  strokeWidth={1.3}
                />
                <line
                  x1={x - 5}
                  y1={17}
                  x2={x}
                  y2={33}
                  stroke={color}
                  strokeWidth={sw}
                />
                {/* Thermal step */}
                <polyline
                  points={`${x - 6},20 ${x - 8},20 ${x - 8},23 ${x - 4},23`}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.1}
                />
                {/* Magnetic > */}
                <polyline
                  points={`${x - 6},26 ${x - 3},28 ${x - 6},30`}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.2}
                />
                <line
                  x1={x}
                  y1={33}
                  x2={x}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
              </g>
            ))}
            {count > 1 && (
              <line
                x1={xs[0] - 3}
                y1={24}
                x2={xs[xs.length - 1] - 2}
                y2={24}
                stroke={color}
                strokeWidth={1.2}
                strokeDasharray="2,2"
              />
            )}
          </>
        );
      }

      case "MAG_CB_1P":
      case "MAG_CB_2P":
      case "MAG_CB_3P":
      case "MAG_CB_4P": {
        const count =
          type === "MAG_CB_1P"
            ? 1
            : type === "MAG_CB_2P"
              ? 2
              : type === "MAG_CB_3P"
                ? 3
                : 4;
        const xs = getXs(count);
        return (
          <>
            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={6}
                  x2={x}
                  y2={14}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x - 2.5}
                  y1={11.5}
                  x2={x + 2.5}
                  y2={16.5}
                  stroke={color}
                  strokeWidth={1.3}
                />
                <line
                  x1={x + 2.5}
                  y1={11.5}
                  x2={x - 2.5}
                  y2={16.5}
                  stroke={color}
                  strokeWidth={1.3}
                />
                <line
                  x1={x - 5}
                  y1={17}
                  x2={x}
                  y2={33}
                  stroke={color}
                  strokeWidth={sw}
                />
                {/* Magnetic > only */}
                <polyline
                  points={`${x - 6},25 ${x - 3},27 ${x - 6},29`}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.3}
                />
                <line
                  x1={x}
                  y1={33}
                  x2={x}
                  y2={44}
                  stroke={color}
                  strokeWidth={sw}
                />
              </g>
            ))}
            {count > 1 && (
              <line
                x1={xs[0] - 3}
                y1={24}
                x2={xs[xs.length - 1] - 2}
                y2={24}
                stroke={color}
                strokeWidth={1.2}
                strokeDasharray="2,2"
              />
            )}
          </>
        );
      }

      case "CONTACTOR_1P":
      case "CONTACTOR_2P":
      case "CONTACTOR_3P":
      case "CONTACTOR_4P": {
        const count =
          type === "CONTACTOR_1P"
            ? 1
            : type === "CONTACTOR_2P"
              ? 2
              : type === "CONTACTOR_3P"
                ? 3
                : 4;
        const xs = getXs(count);
        return (
          <>
            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={5}
                  x2={x}
                  y2={15}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x - 5}
                  y1={15}
                  x2={x}
                  y2={32}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x}
                  y1={32}
                  x2={x}
                  y2={43}
                  stroke={color}
                  strokeWidth={sw}
                />
              </g>
            ))}
            {count > 1 && (
              <line
                x1={xs[0] - 3}
                y1={23}
                x2={xs[xs.length - 1] - 2}
                y2={23}
                stroke={color}
                strokeWidth={1.2}
                strokeDasharray="2,2"
              />
            )}
          </>
        );
      }

      case "SWITCH_2P":
      case "SWITCH_3P": {
        const count = type === "SWITCH_2P" ? 2 : 3;
        const xs = getXs(count);
        return (
          <>
            {xs.map((x, i) => (
              <g key={i}>
                <line
                  x1={x}
                  y1={5}
                  x2={x}
                  y2={15}
                  stroke={color}
                  strokeWidth={sw}
                />
                <circle cx={x} cy={15} r={1.8} fill={color} />
                <line
                  x1={x - 5}
                  y1={17}
                  x2={x}
                  y2={32}
                  stroke={color}
                  strokeWidth={sw}
                />
                <line
                  x1={x}
                  y1={32}
                  x2={x}
                  y2={43}
                  stroke={color}
                  strokeWidth={sw}
                />
              </g>
            ))}
            <line
              x1={xs[0] - 3}
              y1={24}
              x2={xs[xs.length - 1] - 2}
              y2={24}
              stroke={color}
              strokeWidth={1.2}
              strokeDasharray="2,2"
            />
          </>
        );
      }

    default:
      return null;
  }
}
