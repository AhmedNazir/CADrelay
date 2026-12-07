import React, {
  useRef,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { Stage, Layer, Line, Rect, Circle, Group, Text } from "react-konva";
import { useCanvasStore } from "../../store/canvasStore";
import { useUIStore } from "../../store/uiStore";
import { useSimStore } from "../../store/simStore";
import { snapPoint, GRID_SIZE } from "../../utils/snapGrid";
import {
  getComponentTerminals,
  computeAuxTerminalNumbers,
} from "../../engine/graph";
import { getDefaultComponentTag } from "../../utils/componentTags";
import {
  buildOrthogonalPoints,
  computeJunctionDots,
  findConnectedTerminalKeys,
  findNearestWireSnap,
  simplifyPolyline,
} from "../../utils/wireGeometry";
import { getWireFerruleAnchor } from "../../utils/ferruleNumbering";
import { ElectricalSymbol } from "../symbols/ElectricalSymbol";
import type { ComponentType } from "../../store/canvasStore";
import { setGlobalStageRef } from "./stageRef";
import { useCanvasShortcuts, type WireShortcutState } from "./useCanvasShortcuts";
import styles from "./Canvas.module.css";

const ACTIVE_COLOR = "#00e676";
const SEL_COLOR = "#0078d4";

export const SchematicCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<any>(null);
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });
  const [offset, setOffset] = useState({ x: 80, y: 80 });
  const [wireRoute, setWireRoute] = useState<[number, number][] | null>(null);
  const [wireSegmentOrientations, setWireSegmentOrientations] = useState<
    boolean[]
  >([]);
  const [activeHorizontalFirst, setActiveHorizontalFirst] = useState(true);
  const [mouse, setMouse] = useState<[number, number]>([0, 0]);
  const [hoverTerminal, setHoverTerminal] = useState<[number, number] | null>(
    null,
  );
  const [hoverWirePoint, setHoverWirePoint] = useState<[number, number] | null>(
    null,
  );
  const [simTick, setSimTick] = useState(0);

  const wireStateRef = useRef<WireShortcutState>({
    wireRoute,
    hoverTerminal,
    hoverWirePoint,
    mouse,
    finishWireAt: (_pt: [number, number]) => {},
  });

  const {
    components,
    wires,
    selectedIds,
    pressedButtons,
    toggledSwitches,
    addComponent,
    addWires,
    moveWire,
    setSelected,
    moveComponent,
    setButtonState,
    toggleSwitch,
  } = useCanvasStore();

  const {
    activeTool,
    placingComponent,
    placingRotation,
    placingFlipX,
    placingFlipY,
    zoom,
    showGrid,
    theme,
    defaultWireColor,
    defaultWireWidth,
    defaultWireFerrule,
    showFerrules,
    showSymbolIds,
    showSymbolNames,
    showTerminalNumbers,
    showJunctionDots,
    setActiveTool,
    setPlacingComponent,
  } = useUIStore();

  const {
    simState,
    energizedWires,
    neutralWires,
    energizedComponents,
    activeTimers,
    faultWireIds,
    tripPending,
    trippedComponentIds,
    clearTrippedComponent,
  } = useSimStore();
  const isEditing = simState === "stopped";

  const finishWireAt = useCallback(
    (endPoint: [number, number]) => {
      if (!wireRoute?.length) return;
      const route = [...wireRoute, endPoint].filter(
        (point, index, points) =>
          index === 0 ||
          point[0] !== points[index - 1][0] ||
          point[1] !== points[index - 1][1],
      );
      const routePoints: number[] = [];

      for (let i = 0; i + 1 < route.length; i += 1) {
        const [x1, y1] = route[i];
        const [x2, y2] = route[i + 1];
        const horizontalFirst =
          i < wireSegmentOrientations.length
            ? wireSegmentOrientations[i]
            : activeHorizontalFirst;
        const routedPoints = buildOrthogonalPoints(
          x1,
          y1,
          x2,
          y2,
          horizontalFirst,
        );
        for (let p = 0; p + 1 < routedPoints.length; p += 2) {
          const x = routedPoints[p];
          const y = routedPoints[p + 1];
          if (
            routePoints.length >= 2 &&
            routePoints[routePoints.length - 2] === x &&
            routePoints[routePoints.length - 1] === y
          ) {
            continue;
          }
          routePoints.push(x, y);
        }
      }

      const points = simplifyPolyline(routePoints);
      if (points.length >= 4) {
        const manualFerrule = defaultWireFerrule.trim();
        addWires([
          {
            id: `wire-${Date.now()}`,
            points,
            ...(defaultWireColor ? { color: defaultWireColor } : {}),
            strokeWidth: defaultWireWidth,
            ...(manualFerrule
              ? { ferrule: manualFerrule, ferruleManual: true }
              : {}),
          },
        ]);
      }
      setWireRoute(null);
      setWireSegmentOrientations([]);
    },
    [
      activeHorizontalFirst,
      addWires,
      defaultWireColor,
      defaultWireFerrule,
      defaultWireWidth,
      wireRoute,
      wireSegmentOrientations,
    ],
  );

  // Keep ref in sync so global keydown handler never goes stale or re-binds on mousemove
  useEffect(() => {
    wireStateRef.current = {
      wireRoute,
      hoverTerminal,
      hoverWirePoint,
      mouse,
      finishWireAt,
    };
  }, [wireRoute, hoverTerminal, hoverWirePoint, mouse, finishWireAt]);

  // Clear in-progress wire if tool changes away from wire
  useEffect(() => {
    if (activeTool !== "wire") {
      setWireRoute(null);
      setWireSegmentOrientations([]);
      setHoverTerminal(null);
      setHoverWirePoint(null);
    }
  }, [activeTool]);

  // Keep global ref updated
  useEffect(() => {
    setGlobalStageRef(stageRef.current);
  });

  // Animation ticker for spinning motors and buzzing indicators
  useEffect(() => {
    if (simState !== "running") return;
    let frameId: number;
    const loop = () => {
      setSimTick((t) => (t + 1) % 3600);
      frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [simState]);

  // Resize observer
  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(([e]) =>
      setStageSize({
        width: e.contentRect.width,
        height: e.contentRect.height,
      }),
    );
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const clearWireRoute = useCallback(() => {
    setWireRoute(null);
    setWireSegmentOrientations([]);
  }, []);

  const toggleBendDirection = useCallback(() => {
    setActiveHorizontalFirst((prev) => !prev);
  }, []);

  useCanvasShortcuts({
    wireStateRef,
    clearWireRoute,
    toggleBendDirection,
  });

  // Coordinate transforms
  const getRawWorldPointer = (e: any): [number, number] => {
    const pt = e.target.getStage().getPointerPosition();
    return [(pt.x - offset.x) / zoom, (pt.y - offset.y) / zoom];
  };

  const findNearestTerminal = (
    rawX: number,
    rawY: number,
    maxDist = 18,
  ): [number, number] | null => {
    let nearest: [number, number] | null = null;
    let bestDist = maxDist;
    for (const c of components) {
      const terms = getComponentTerminals(c);
      for (const t of terms) {
        const d = Math.hypot(rawX - t.x, rawY - t.y);
        if (d < bestDist) {
          bestDist = d;
          nearest = [t.x, t.y];
        }
      }
    }
    return nearest;
  };

  // Mouse move handler
  const onMouseMove = (e: any) => {
    const [rawX, rawY] = getRawWorldPointer(e);
    const [wx, wy] = snapPoint(rawX, rawY);

    // Check if near any component terminal or wire for magnetic snap
    if (activeTool === "wire") {
      const nearest = findNearestTerminal(rawX, rawY);
      setHoverTerminal(nearest);
      if (nearest) {
        setHoverWirePoint(null);
        setMouse(nearest);
      } else {
        const wireHit = findNearestWireSnap(rawX, rawY, wires, 14);
        const wirePoint: [number, number] | null = wireHit
          ? [wireHit.x, wireHit.y]
          : null;
        setHoverWirePoint(wirePoint);
        setMouse(wirePoint ?? [wx, wy]);
      }
    } else {
      setHoverTerminal(null);
      setHoverWirePoint(null);
      setMouse([wx, wy]);
    }
  };

  // Stage click handler
  const onStageClick = (e: any) => {
    if (e.evt && e.evt.button !== 0) return;
    if (e.target !== e.target.getStage() && activeTool !== "wire") return;
    if (!isEditing) return;

    const [rawX, rawY] = getRawWorldPointer(e);
    const [wx, wy] = snapPoint(rawX, rawY);

    // Place new component
    if (activeTool === "place" && placingComponent) {
      const defaultLabel = getDefaultComponentTag(
        placingComponent as ComponentType,
        components,
      );

      addComponent({
        id: `comp-${Date.now()}`,
        type: placingComponent as ComponentType,
        x: wx,
        y: wy,
        label: defaultLabel,
        rotation: placingRotation,
        flipX: placingFlipX,
        flipY: placingFlipY,
        timerDelay: 2000,
        color: placingComponent === "LAMP" ? "#00e676" : undefined,
      });
      return;
    }

    // Modern wire drawing:
    // - Click any terminal, wire, or grid point to start.
    // - Click another terminal or wire point to immediately make contact (no Enter needed).
    // - Click empty grid space to add an orthogonal corner waypoint; double-click or press Enter to end in empty space.
    if (activeTool === "wire") {
      const snapTarget =
        findNearestTerminal(rawX, rawY) ??
        (() => {
          const hit = findNearestWireSnap(rawX, rawY, wires, 14);
          return hit ? ([hit.x, hit.y] as [number, number]) : null;
        })();
      const point: [number, number] = snapTarget ?? [wx, wy];

      if (!wireRoute) {
        setWireRoute([point]);
        setWireSegmentOrientations([]);
        setActiveHorizontalFirst(true);
        return;
      }

      const last = wireRoute[wireRoute.length - 1];
      const isSameAsLast = last[0] === point[0] && last[1] === point[1];
      if (isSameAsLast) {
        if (wireRoute.length >= 2) {
          finishWireAt(point);
        }
        return;
      }

      if (snapTarget) {
        finishWireAt(point);
        return;
      }

      setWireRoute([...wireRoute, point]);
      setWireSegmentOrientations((prev) => [...prev, activeHorizontalFirst]);
      return;
    }

    if (e.target === e.target.getStage()) setSelected([]);
  };

  const onStageDblClick = (e: any) => {
    if (isEditing && activeTool === "wire" && wireRoute) {
      const [rawX, rawY] = getRawWorldPointer(e);
      const [wx, wy] = snapPoint(rawX, rawY);
      const snapTarget =
        findNearestTerminal(rawX, rawY) ??
        (() => {
          const hit = findNearestWireSnap(rawX, rawY, wires, 14);
          return hit ? ([hit.x, hit.y] as [number, number]) : null;
        })();
      finishWireAt(snapTarget ?? [wx, wy]);
    }
  };

  const onRightClick = (e: any) => {
    e.evt.preventDefault();
    if (activeTool === "wire" && wireRoute) {
      setWireRoute(null);
      setWireSegmentOrientations([]);
      return;
    }
    setPlacingComponent(null);
    if (activeTool !== "select") setActiveTool("select");
  };

  // Zoom with wheel
  const onWheel = (e: any) => {
    e.evt.preventDefault();
    const stage = e.target.getStage();
    const pointer = stage.getPointerPosition();
    const factor = e.evt.deltaY < 0 ? 1.08 : 0.92;
    const newZoom = Math.min(3.5, Math.max(0.2, zoom * factor));
    const mouseWorldX = (pointer.x - offset.x) / zoom;
    const mouseWorldY = (pointer.y - offset.y) / zoom;
    setOffset({
      x: pointer.x - mouseWorldX * newZoom,
      y: pointer.y - mouseWorldY * newZoom,
    });
    useUIStore.getState().setZoom(newZoom);
  };

  // Grid lines
  const gridLines = useCallback(() => {
    if (!showGrid) return null;
    const color = theme === "dark" ? "#252538" : "#e9ecef";
    const lines: React.ReactElement[] = [];
    const startX =
      Math.floor(-offset.x / zoom / GRID_SIZE) * GRID_SIZE - GRID_SIZE;
    const startY =
      Math.floor(-offset.y / zoom / GRID_SIZE) * GRID_SIZE - GRID_SIZE;
    const endX = startX + stageSize.width / zoom + GRID_SIZE * 3;
    const endY = startY + stageSize.height / zoom + GRID_SIZE * 3;

    for (let x = startX; x <= endX; x += GRID_SIZE) {
      lines.push(
        <Line
          key={`gx${x}`}
          points={[x, startY, x, endY]}
          stroke={color}
          strokeWidth={0.5}
          listening={false}
        />,
      );
    }
    for (let y = startY; y <= endY; y += GRID_SIZE) {
      lines.push(
        <Line
          key={`gy${y}`}
          points={[startX, y, endX, y]}
          stroke={color}
          strokeWidth={0.5}
          listening={false}
        />,
      );
    }
    return lines;
  }, [showGrid, offset, zoom, stageSize, theme]);

  // Show a junction marker wherever separate wires electrically meet.
  const { junctionDots, connectedTerminalKeys, auxTerminalMap } =
    useMemo(() => {
      const allTerminals = components.flatMap((component) =>
        getComponentTerminals(component),
      );
      const terminalKeys = new Set(
        allTerminals.map((terminal) => terminal.key),
      );
      return {
        junctionDots: computeJunctionDots(wires, terminalKeys, energizedWires),
        connectedTerminalKeys: findConnectedTerminalKeys(wires, allTerminals),
        auxTerminalMap: computeAuxTerminalNumbers(components),
      };
    }, [components, wires, energizedWires]);

  const bgColor = theme === "dark" ? "#161b22" : "#ffffff";
  const wireDef = theme === "dark" ? "#d0d7de" : "#24292f";

  let cursor = "default";
  if (activeTool === "wire") cursor = "crosshair";
  else if (activeTool === "place") cursor = "copy";

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onMouseDown={() => containerRef.current?.focus({ preventScroll: true })}
      className={styles.canvasContainer}
      style={{ cursor }}
    >
      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        x={offset.x}
        y={offset.y}
        scaleX={zoom}
        scaleY={zoom}
        onMouseMove={onMouseMove}
        onClick={onStageClick}
        onDblClick={onStageDblClick}
        onContextMenu={onRightClick}
        onWheel={onWheel}
        draggable={activeTool === "select"}
        onDragEnd={(e) => {
          if (e.target === e.target.getStage()) {
            setOffset({ x: e.target.x(), y: e.target.y() });
          }
        }}
      >
        <Layer>
          {/* Canvas Background */}
          <Rect
            x={-offset.x / zoom}
            y={-offset.y / zoom}
            width={stageSize.width / zoom}
            height={stageSize.height / zoom}
            fill={bgColor}
            listening={false}
          />

          {/* Grid lines */}
          {gridLines()}

          {/* Wires */}
          {wires.map((wire) => {
            const fault = faultWireIds.has(wire.id);
            const energized = energizedWires.has(wire.id);
            const neutral = neutralWires.has(wire.id);
            const selected = selectedIds.includes(wire.id);
            const neutralGlowColor = "#00b0ff";
            return (
              <Line
                key={wire.id}
                name="wire-segment"
                points={wire.points}
                stroke={
                  fault
                    ? "#ff1744"
                    : energized
                      ? ACTIVE_COLOR
                      : neutral
                        ? neutralGlowColor
                        : wire.color || wireDef
                }
                strokeWidth={wire.strokeWidth ?? 2}
                lineCap="round"
                shadowColor={
                  fault
                    ? "#ff1744"
                    : energized
                      ? "#00e676"
                      : neutral
                        ? neutralGlowColor
                        : selected
                          ? SEL_COLOR
                          : undefined
                }
                shadowBlur={
                  fault ? 16 : energized || neutral ? 7 : selected ? 4 : 0
                }
                onMouseDown={(e) => {
                  if (isEditing && activeTool !== "wire" && e.evt.button === 0) {
                    e.cancelBubble = true;
                    setSelected([wire.id]);
                  }
                }}
                onClick={(e) => {
                  if (isEditing && activeTool !== "wire") {
                    e.cancelBubble = true;
                    setSelected([wire.id]);
                  }
                }}
                onContextMenu={(e) => {
                  if (isEditing && activeTool !== "wire") {
                    e.evt.preventDefault();
                    e.cancelBubble = true;
                    setSelected([wire.id]);
                  }
                }}
                onMouseEnter={(e) => {
                  if (isEditing && activeTool !== "wire") {
                    const container = e.target.getStage()?.container();
                    if (container) container.style.cursor = "pointer";
                  }
                }}
                onMouseLeave={(e) => {
                  const container = e.target.getStage()?.container();
                  if (container) {
                    container.style.cursor =
                      activeTool === "wire" && isEditing
                        ? "crosshair"
                        : activeTool === "place" && isEditing
                          ? "copy"
                          : "default";
                  }
                }}
                hitStrokeWidth={Math.max(wire.strokeWidth ?? 2, 16 / zoom)}
                draggable={activeTool === "select" && isEditing}
                onDragMove={(e) => {
                  const [x, y] = snapPoint(e.target.x(), e.target.y());
                  e.target.position({ x, y });
                }}
                onDragEnd={(e) => {
                  e.cancelBubble = true;
                  const deltaX = e.target.x();
                  const deltaY = e.target.y();
                  e.target.position({ x: 0, y: 0 });
                  moveWire(wire.id, deltaX, deltaY);
                }}
              />
            );
          })}

          {/* Wire Ferrule Numbers (italic, beside wire) */}
          {showFerrules &&
            wires.map((wire) => {
              const label = wire.ferrule?.trim();
              if (!label) return null;
              const anchor = getWireFerruleAnchor(wire.points);
              const isVerticalWire = anchor.angleDeg === 90;
              return (
                <Text
                  key={`ferrule-${wire.id}`}
                  x={isVerticalWire ? anchor.x + 5 : anchor.x - 20}
                  y={isVerticalWire ? anchor.y - 6 : anchor.y - 13}
                  width={40}
                  text={label}
                  fontSize={9.5}
                  fontStyle="italic"
                  align={isVerticalWire ? "left" : "center"}
                  fill={
                    wire.ferruleManual
                      ? theme === "dark"
                        ? "#fbbf24"
                        : "#b45309"
                      : theme === "dark"
                        ? "#93c5fd"
                        : "#0369a1"
                  }
                  fontFamily="'Segoe UI', system-ui, sans-serif"
                  listening={false}
                />
              );
            })}

          {/* Junction Dots */}
          {showJunctionDots &&
            junctionDots.map((dot, idx) => (
            <Circle
              key={`dot-${idx}`}
              x={dot.x}
              y={dot.y}
              radius={dot.radius}
              fill={dot.live ? ACTIVE_COLOR : "#000000"}
              stroke={
                dot.live
                  ? undefined
                  : theme === "dark"
                    ? "#e6edf3"
                    : "#ffffff"
              }
              strokeWidth={dot.live ? 0 : 1.2}
              shadowColor={dot.live ? "#00e676" : undefined}
              shadowBlur={dot.live ? 6 : 0}
              listening={false}
            />
          ))}

          {/* Active Wire Preview being drawn */}
          {wireRoute && (
            <>
              {wireRoute.slice(0, -1).map((point, index) => (
                <Line
                  key={`route-${index}`}
                  points={buildOrthogonalPoints(
                    point[0],
                    point[1],
                    wireRoute[index + 1][0],
                    wireRoute[index + 1][1],
                    wireSegmentOrientations[index] ?? true,
                  )}
                  stroke={defaultWireColor || SEL_COLOR}
                  strokeWidth={defaultWireWidth}
                  dash={[8, 4]}
                  lineCap="round"
                  listening={false}
                />
              ))}
              <Line
                points={buildOrthogonalPoints(
                  wireRoute[wireRoute.length - 1][0],
                  wireRoute[wireRoute.length - 1][1],
                  mouse[0],
                  mouse[1],
                  activeHorizontalFirst,
                )}
                stroke={defaultWireColor || SEL_COLOR}
                strokeWidth={defaultWireWidth}
                dash={[8, 4]}
                lineCap="round"
                listening={false}
              />
              {wireRoute.map((pt, idx) => (
                <Circle
                  key={`route-pt-${idx}`}
                  x={pt[0]}
                  y={pt[1]}
                  radius={idx === 0 ? 4.5 : 3}
                  fill={SEL_COLOR}
                  listening={false}
                />
              ))}
            </>
          )}

          {/* Terminal / Wire Snap Highlight */}
          {(hoverTerminal || hoverWirePoint) &&
            activeTool === "wire" &&
            (() => {
              const snapPt = (hoverTerminal ?? hoverWirePoint)!;
              const isContactTarget =
                !!wireRoute &&
                (wireRoute[0][0] !== snapPt[0] ||
                  wireRoute[0][1] !== snapPt[1]);
              const ringColor = isContactTarget ? "#00c853" : SEL_COLOR;
              return (
                <Group listening={false}>
                  <Circle
                    x={snapPt[0]}
                    y={snapPt[1]}
                    radius={7}
                    stroke={ringColor}
                    strokeWidth={2}
                    fill={ringColor + "30"}
                  />
                  {isContactTarget && (
                    <Circle x={snapPt[0]} y={snapPt[1]} radius={3} fill={ringColor} />
                  )}
                </Group>
              );
            })()}

          {/* Electrical Components */}
          {components.map((comp) => (
            <ElectricalSymbol
              key={comp.id}
              component={comp}
              isSelected={selectedIds.includes(comp.id)}
              isActive={energizedComponents.has(comp.id)}
              isPressed={pressedButtons.has(comp.id)}
              isToggled={toggledSwitches.has(comp.id)}
              timerStatus={activeTimers[comp.label]}
              theme={theme}
              simState={simState}
              simTick={simTick}
              isWireTool={activeTool === "wire"}
              interactionsDisabled={tripPending}
              connectedTerminalKeys={connectedTerminalKeys}
              terminalNames={auxTerminalMap.get(comp.id)}
              showSymbolId={showSymbolIds}
              showSymbolName={showSymbolNames}
              showTerminalNumbers={showTerminalNumbers}
              showJunctionDots={showJunctionDots}
              onClick={() => {
                if (isEditing && activeTool !== "wire") setSelected([comp.id]);
              }}
              onContextMenu={() => {
                if (isEditing) setSelected([comp.id]);
              }}
              onDragEnd={(x, y) => moveComponent(comp.id, x, y)}
              onToggleInteractive={() => {
                toggleSwitch(comp.id);
                if (trippedComponentIds.has(comp.id)) {
                  clearTrippedComponent(comp.id);
                }
              }}
              onMomentaryChange={(pressed) => setButtonState(comp.id, pressed)}
            />
          ))}

          {/* Ghost Component Placement Preview with Rotation */}
          {activeTool === "place" && placingComponent && (
            <Group opacity={0.45} listening={false}>
              <ElectricalSymbol
                component={{
                  id: "ghost-preview",
                  type: placingComponent as ComponentType,
                  x: mouse[0],
                  y: mouse[1],
                  label: "",
                  rotation: placingRotation,
                  flipX: placingFlipX,
                  flipY: placingFlipY,
                  timerDelay: 2000,
                }}
                isSelected={false}
                isActive={false}
                theme={theme}
                simState="stopped"
                onClick={() => {}}
                onDragEnd={() => {}}
              />
            </Group>
          )}
        </Layer>
      </Stage>
    </div>
  );
};
