import React from "react";
import { Group, Rect, Line, Circle, Text } from "react-konva";
import type { SymbolRenderProps } from "./types";
import { ACTIVE_COLOR } from "./types";
import { getProtectionPoleXs } from "../../../engine/graph";

export function renderProtectionAndLoadSymbols({
  comp,
  sc,
  isDark,
  isActive,
  isToggled,
  simTick,
}: SymbolRenderProps): React.ReactElement | null {
  switch (comp.type) {
      case "PHASE_FAILURE":
        return (
          <>
            <Line points={[20, -20, 20, 0]} stroke={sc} strokeWidth={2} />
            <Line points={[40, -20, 40, 0]} stroke={sc} strokeWidth={2} />
            <Line points={[60, -20, 60, 0]} stroke={sc} strokeWidth={2} />
            <Rect
              x={12}
              y={0}
              width={56}
              height={32}
              stroke={sc}
              strokeWidth={2}
              fill={isActive ? "#00e67620" : isDark ? "#232838" : "#f8fafc"}
              cornerRadius={2}
            />
            {/* Phase triangle */}
            <Line
              points={[40, 6, 30, 24, 50, 24, 40, 6]}
              stroke={sc}
              strokeWidth={2}
              closed
            />
          </>
        );

      case "FUSE_1P":
      case "FUSE_2P":
      case "FUSE_3P":
      case "FUSE_4P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        const blown = isToggled ?? false;
        const c = blown ? "#d32f2f" : sc;
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 6]} stroke={c} strokeWidth={2} />
                <Rect
                  x={x - 6}
                  y={6}
                  width={12}
                  height={28}
                  stroke={c}
                  strokeWidth={2}
                  fill={isDark ? "#1c2128" : "#ffffff"}
                />
                {blown && (
                  <Line
                    points={[x - 5, 15, x + 5, 25]}
                    stroke="#d32f2f"
                    strokeWidth={1.8}
                  />
                )}
                <Line points={[x, 34, x, 60]} stroke={c} strokeWidth={2} />
              </Group>
            ))}
          </>
        );
      }

      case "OVERLOAD_1P":
      case "OVERLOAD_2P":
      case "OVERLOAD_3P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        const tripped = isToggled ?? false;
        const c = tripped ? "#d32f2f" : sc;
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 60]} stroke={c} strokeWidth={2} />
                <Line
                  points={[
                    x - 6,
                    10,
                    x + 7,
                    10,
                    x + 7,
                    17,
                    x - 3,
                    17,
                    x - 3,
                    24,
                    x + 7,
                    24,
                    x + 7,
                    30,
                    x - 6,
                    30,
                  ]}
                  stroke={c}
                  strokeWidth={1.8}
                />
              </Group>
            ))}
            {xs.length > 1 && (
              <Line
                points={[xs[0] - 6, 20, xs[xs.length - 1] + 7, 20]}
                stroke={c}
                strokeWidth={1.5}
                dash={[3, 3]}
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
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        const closed = isToggled ?? false;
        const hasNeutralLast =
          comp.type === "FUSE_DISC_1PN" || comp.type === "FUSE_DISC_3PN";
        return (
          <>
            {xs.map((x, i) => {
              const isN = hasNeutralLast && i === xs.length - 1;
              const topX = closed ? x : x - 11;
              return (
                <Group key={i}>
                  <Line points={[x, -20, x, 4]} stroke={sc} strokeWidth={2} />
                  <Line
                    points={[x - 5, 4, x + 5, 4]}
                    stroke={sc}
                    strokeWidth={2}
                  />
                  <Line points={[topX, 4, x, 38]} stroke={sc} strokeWidth={2} />
                  {!isN && (
                    <Rect
                      x={(topX + x) / 2 - 4}
                      y={12}
                      width={8}
                      height={18}
                      stroke={sc}
                      strokeWidth={1.8}
                      fill={isDark ? "#1c2128" : "#ffffff"}
                      rotation={closed ? 0 : -18}
                    />
                  )}
                  <Line points={[x, 38, x, 60]} stroke={sc} strokeWidth={2} />
                </Group>
              );
            })}
            {xs.length > 1 && (
              <Line
                points={[xs[0] - 4, 21, xs[xs.length - 1] - 2, 21]}
                stroke={sc}
                strokeWidth={1.5}
                dash={[3, 3]}
              />
            )}
          </>
        );
      }

      case "ISOLATOR_1P":
      case "ISOLATOR_2P":
      case "ISOLATOR_3P":
      case "ISOLATOR_4P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        const closed = isToggled ?? false;
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 4]} stroke={sc} strokeWidth={2} />
                <Line
                  points={[x - 5, 4, x + 5, 4]}
                  stroke={sc}
                  strokeWidth={2}
                />
                <Line
                  points={[closed ? x : x - 11, 4, x, 38]}
                  stroke={sc}
                  strokeWidth={2.2}
                />
                <Line points={[x, 38, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
            <Line
              points={[
                xs[0] - 12,
                16,
                xs[0] - 8,
                16,
                xs[0] - 8,
                26,
                xs[0] - 4,
                26,
              ]}
              stroke={sc}
              strokeWidth={1.6}
            />
            <Line
              points={[xs[0] - 6, 21, xs[xs.length - 1] - 2, 21]}
              stroke={sc}
              strokeWidth={1.5}
              dash={[3, 3]}
            />
          </>
        );
      }

      case "MCB_1P":
      case "MCB_2P":
      case "MCB_3P":
      case "MCB_4P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        const closed = isToggled ?? false;
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 4]} stroke={sc} strokeWidth={2} />
                {/* Trip X cross */}
                <Line
                  points={[x - 4, 0, x + 4, 8]}
                  stroke={sc}
                  strokeWidth={1.8}
                />
                <Line
                  points={[x + 4, 0, x - 4, 8]}
                  stroke={sc}
                  strokeWidth={1.8}
                />
                <Line
                  points={[closed ? x : x - 11, 4, x, 38]}
                  stroke={sc}
                  strokeWidth={2.2}
                />
                <Line points={[x, 38, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
            {xs.length > 1 && (
              <Line
                points={[xs[0] - 4, 21, xs[xs.length - 1] - 2, 21]}
                stroke={sc}
                strokeWidth={1.5}
                dash={[3, 3]}
              />
            )}
          </>
        );
      }

      case "MCCB_1P":
      case "MCCB_2P":
      case "MCCB_3P":
      case "MCCB_4P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        const closed = isToggled ?? false;
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 4]} stroke={sc} strokeWidth={2} />
                <Line
                  points={[x - 4, 0, x + 4, 8]}
                  stroke={sc}
                  strokeWidth={1.8}
                />
                <Line
                  points={[x + 4, 0, x - 4, 8]}
                  stroke={sc}
                  strokeWidth={1.8}
                />
                <Line
                  points={[closed ? x : x - 11, 4, x, 38]}
                  stroke={sc}
                  strokeWidth={2.2}
                />
                {/* Thermal + Magnetic */}
                <Line
                  points={[x - 7, 13, x - 10, 13, x - 10, 18, x - 5, 18]}
                  stroke={sc}
                  strokeWidth={1.4}
                />
                <Line
                  points={[x - 8, 23, x - 3, 26, x - 8, 29]}
                  stroke={sc}
                  strokeWidth={1.5}
                />
                <Line points={[x, 38, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
            {xs.length > 1 && (
              <Line
                points={[xs[0] - 4, 21, xs[xs.length - 1] - 2, 21]}
                stroke={sc}
                strokeWidth={1.5}
                dash={[3, 3]}
              />
            )}
          </>
        );
      }

      case "MAG_CB_1P":
      case "MAG_CB_2P":
      case "MAG_CB_3P":
      case "MAG_CB_4P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        const closed = isToggled ?? false;
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 4]} stroke={sc} strokeWidth={2} />
                <Line
                  points={[x - 4, 0, x + 4, 8]}
                  stroke={sc}
                  strokeWidth={1.8}
                />
                <Line
                  points={[x + 4, 0, x - 4, 8]}
                  stroke={sc}
                  strokeWidth={1.8}
                />
                <Line
                  points={[closed ? x : x - 11, 4, x, 38]}
                  stroke={sc}
                  strokeWidth={2.2}
                />
                {/* Magnetic > only */}
                <Line
                  points={[x - 8, 19, x - 3, 22, x - 8, 25]}
                  stroke={sc}
                  strokeWidth={1.6}
                />
                <Line points={[x, 38, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
            {xs.length > 1 && (
              <Line
                points={[xs[0] - 4, 21, xs[xs.length - 1] - 2, 21]}
                stroke={sc}
                strokeWidth={1.5}
                dash={[3, 3]}
              />
            )}
          </>
        );
      }

      case "CONTACTOR_1P":
      case "CONTACTOR_2P":
      case "CONTACTOR_3P":
      case "CONTACTOR_4P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        const closed = isActive;
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 6]} stroke={sc} strokeWidth={2} />
                <Line
                  points={[closed ? x : x - 11, 6, x, 36]}
                  stroke={sc}
                  strokeWidth={2.2}
                />
                <Line points={[x, 36, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
            {xs.length > 1 && (
              <Line
                points={[xs[0] - 4, 21, xs[xs.length - 1] - 2, 21]}
                stroke={sc}
                strokeWidth={1.5}
                dash={[3, 3]}
              />
            )}
          </>
        );
      }

      case "SWITCH_2P":
      case "SWITCH_3P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [-20, 20]).map(
          (px) => 40 + px,
        );
        const closed = isToggled ?? false;
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 6]} stroke={sc} strokeWidth={2} />
                <Circle x={x} y={6} radius={2.5} fill={sc} />
                <Line
                  points={[closed ? x : x - 11, 6, x, 36]}
                  stroke={sc}
                  strokeWidth={2.2}
                />
                <Line points={[x, 36, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
            <Line
              points={[xs[0] - 4, 21, xs[xs.length - 1] - 2, 21]}
              stroke={sc}
              strokeWidth={1.5}
              dash={[3, 3]}
            />
          </>
        );
      }

      case "MOTOR_3P_V":
      case "MOTOR_3P_6T": {
        const angle = isActive ? (simTick * 35) % 360 : 0;
        const is6T = comp.type === "MOTOR_3P_6T";
        return (
          <>
            {/* Top terminals U1, V1, W1 */}
            <Line points={[20, -20, 20, 4]} stroke={sc} strokeWidth={2} />
            <Line points={[40, -20, 40, -2]} stroke={sc} strokeWidth={2} />
            <Line points={[60, -20, 60, 4]} stroke={sc} strokeWidth={2} />
            <Text
              x={10}
              y={-18}
              text="U1"
              fontSize={7}
              fontStyle="bold"
              fill={sc}
            />
            <Text
              x={30}
              y={-18}
              text="V1"
              fontSize={7}
              fontStyle="bold"
              fill={sc}
            />
            <Text
              x={50}
              y={-18}
              text="W1"
              fontSize={7}
              fontStyle="bold"
              fill={sc}
            />

            {/* Motor Housing */}
            <Circle
              x={40}
              y={20}
              radius={22}
              stroke={sc}
              strokeWidth={2.5}
              fill={isActive ? "#2196f330" : isDark ? "#20283c" : "#f0f5ff"}
            />
            <Text
              x={22}
              y={10}
              width={36}
              text="M"
              align="center"
              fontSize={13}
              fontStyle="bold"
              fill={sc}
            />
            <Text
              x={22}
              y={24}
              width={36}
              text="3~"
              align="center"
              fontSize={9}
              fontStyle="bold"
              fill={sc}
            />

            {isActive && (
              <Group x={40} y={20} rotation={angle}>
                <Line
                  points={[0, 0, 0, -14]}
                  stroke={ACTIVE_COLOR}
                  strokeWidth={2}
                />
                <Line
                  points={[0, 0, 12, 7]}
                  stroke={ACTIVE_COLOR}
                  strokeWidth={2}
                />
                <Line
                  points={[0, 0, -12, 7]}
                  stroke={ACTIVE_COLOR}
                  strokeWidth={2}
                />
              </Group>
            )}

            {/* Bottom terminals W2, U2, V2 for 6-terminal Star-Delta motor */}
            {is6T && (
              <>
                <Line points={[20, 36, 20, 60]} stroke={sc} strokeWidth={2} />
                <Line points={[40, 42, 40, 60]} stroke={sc} strokeWidth={2} />
                <Line points={[60, 36, 60, 60]} stroke={sc} strokeWidth={2} />
                <Text
                  x={8}
                  y={48}
                  text="W2"
                  fontSize={7}
                  fontStyle="bold"
                  fill={sc}
                />
                <Text
                  x={29}
                  y={48}
                  text="U2"
                  fontSize={7}
                  fontStyle="bold"
                  fill={sc}
                />
                <Text
                  x={49}
                  y={48}
                  text="V2"
                  fontSize={7}
                  fontStyle="bold"
                  fill={sc}
                />
              </>
            )}
          </>
        );
      }

      case "HEATER_1P":
      case "HEATER_3P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [0]).map((px) => 40 + px);
        return (
          <>
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 4]} stroke={sc} strokeWidth={2} />
                <Rect
                  x={x - 6}
                  y={4}
                  width={12}
                  height={32}
                  stroke={sc}
                  strokeWidth={2}
                  fill={isActive ? "#ff572235" : isDark ? "#1c2128" : "#ffffff"}
                />
                {/* Heating element segments */}
                <Line
                  points={[x - 6, 14, x + 6, 14]}
                  stroke={sc}
                  strokeWidth={1.3}
                />
                <Line
                  points={[x - 6, 26, x + 6, 26]}
                  stroke={sc}
                  strokeWidth={1.3}
                />
                <Line points={[x, 36, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
          </>
        );
      }

      case "RCD_2P":
      case "RCD_4P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [-20, 20]).map(
          (px) => 40 + px,
        );
        const closed = isToggled ?? false;
        const leftX = xs[0] - 14;
        return (
          <>
            {/* Differential trip box */}
            <Rect
              x={leftX - 8}
              y={6}
              width={10}
              height={10}
              stroke={sc}
              strokeWidth={1.5}
              fill="transparent"
            />
            <Line
              points={[leftX - 3, 6, leftX - 3, 16]}
              stroke={sc}
              strokeWidth={1.2}
            />
            <Line
              points={[leftX - 8, 11, leftX + 2, 11]}
              stroke={sc}
              strokeWidth={1.2}
            />
            <Line
              points={[leftX + 2, 11, xs[xs.length - 1] - 4, 11]}
              stroke={sc}
              strokeWidth={1.3}
              dash={[3, 2]}
            />
            <Line
              points={[leftX - 3, 16, leftX - 3, 40, xs[0] - 5, 40]}
              stroke={sc}
              strokeWidth={1.3}
              dash={[3, 2]}
            />
            {/* Toroidal sensor */}
            <Rect
              x={xs[0] - 5}
              y={34}
              width={xs[xs.length - 1] - xs[0] + 10}
              height={12}
              cornerRadius={6}
              stroke={sc}
              strokeWidth={1.8}
              fill="transparent"
            />
            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 4]} stroke={sc} strokeWidth={2} />
                <Line
                  points={[closed ? x : x - 10, 4, x, 30]}
                  stroke={sc}
                  strokeWidth={2.2}
                />
                <Line points={[x, 30, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
          </>
        );
      }

      case "RCBO_1PN":
      case "RCBO_2P":
      case "RCBO_3P":
      case "RCBO_4P": {
        const xs = (getProtectionPoleXs(comp.type) ?? [-20, 20]).map(
          (px) => 40 + px,
        );
        const closed = isToggled ?? false;
        const leftX = xs[0] - 14;
        return (
          <>
            {/* Differential trip box */}
            <Rect
              x={leftX - 8}
              y={5}
              width={10}
              height={10}
              stroke={sc}
              strokeWidth={1.5}
              fill="transparent"
            />
            <Line
              points={[leftX - 3, 5, leftX - 3, 15]}
              stroke={sc}
              strokeWidth={1.2}
            />
            <Line
              points={[leftX - 8, 10, leftX + 2, 10]}
              stroke={sc}
              strokeWidth={1.2}
            />
            <Line
              points={[leftX + 2, 10, xs[xs.length - 1] - 4, 10]}
              stroke={sc}
              strokeWidth={1.3}
              dash={[3, 2]}
            />
            <Line
              points={[leftX - 3, 15, leftX - 3, 38, xs[0] - 6, 38]}
              stroke={sc}
              strokeWidth={1.3}
              dash={[3, 2]}
            />

            {/* [I>] overload/magnetic box */}
            <Rect
              x={xs[0] - 6}
              y={31}
              width={xs[xs.length - 1] - xs[0] + 12}
              height={14}
              stroke={sc}
              strokeWidth={1.6}
              fill={isDark ? "#1c2128" : "#ffffff"}
            />
            <Text
              x={xs[0] - 6}
              y={33}
              width={xs[xs.length - 1] - xs[0] + 12}
              text="I>"
              align="center"
              fontSize={9}
              fontStyle="bold"
              fill={sc}
            />

            {xs.map((x, i) => (
              <Group key={i}>
                <Line points={[x, -20, x, 4]} stroke={sc} strokeWidth={2} />
                <Line
                  points={[closed ? x : x - 10, 4, x, 31]}
                  stroke={sc}
                  strokeWidth={2.2}
                />
                <Line points={[x, 45, x, 60]} stroke={sc} strokeWidth={2} />
              </Group>
            ))}
          </>
        );
      }
    default:
      return null;
  }
}
