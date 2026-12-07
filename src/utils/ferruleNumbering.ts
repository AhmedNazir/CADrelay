import { buildGraph, getComponentTerminals } from "../engine/graph";
import type { CanvasComponent, WireSegment } from "../store/canvasStore";

export type FerruleStandard = "IEC" | "IEEE";

/**
 * Computes midpoint and longest-segment midpoint for a polyline wire.
 */
export function getWireFerruleAnchor(points: number[]): {
  x: number;
  y: number;
  angleDeg: number;
} {
  if (points.length < 4) {
    return { x: points[0] ?? 0, y: points[1] ?? 0, angleDeg: 0 };
  }

  let bestLen = -1;
  let bestX = (points[0] + points[2]) / 2;
  let bestY = (points[1] + points[3]) / 2;
  let bestAngle = 0;

  for (let i = 0; i + 3 < points.length; i += 2) {
    const ax = points[i];
    const ay = points[i + 1];
    const bx = points[i + 2];
    const by = points[i + 3];
    const len = Math.hypot(bx - ax, by - ay);
    if (len > bestLen) {
      bestLen = len;
      bestX = (ax + bx) / 2;
      bestY = (ay + by) / 2;
      bestAngle = Math.abs(by - ay) > Math.abs(bx - ax) ? 90 : 0;
    }
  }

  return { x: bestX, y: bestY, angleDeg: bestAngle };
}

function getSourcePotentialLabel(
  comp: CanvasComponent,
  terminalName: string,
  standard: FerruleStandard,
): string | null {
  switch (comp.type) {
    case "POWER_RAIL_L1":
      return "L1";
    case "POWER_RAIL_L2":
      return "L2";
    case "POWER_RAIL_L3":
      return "L3";
    case "POWER_AC_N":
      return "N";
    case "POWER_RAIL_PE":
    case "POWER_DC_PE":
      return standard === "IEEE" ? "GND" : "PE";
    case "POWER_DC_POS":
      return standard === "IEEE" ? "DC+" : "+";
    case "POWER_DC_NEG":
      return standard === "IEEE" ? "DC-" : "-";
    case "POWER_AC_1P_N":
    case "POWER_AC_3P":
    case "POWER_AC_3P_N":
    case "POWER_AC_3P_N_PE":
    case "INVERTER_1P":
    case "INVERTER_3P":
    case "GENERATOR_3P":
      if (terminalName === "PE") return standard === "IEEE" ? "GND" : "PE";
      if (["L1", "L2", "L3", "N", "+", "-"].includes(terminalName)) {
        return terminalName;
      }
      return null;
    case "DC_BATTERY":
      if (terminalName === "+") return standard === "IEEE" ? "DC+" : "+";
      if (terminalName === "-") return standard === "IEEE" ? "DC-" : "-";
      return null;
    default:
      return null;
  }
}

/**
 * Generates IEC (sequential equipotential: L1, N, 1, 2, 3...) or
 * IEEE/NEMA (rung-based: L1, N, 101, 102, 201...) ferrule numbers
 * across electrically connected wire nets.
 */
export function computeAutoFerrules(
  components: CanvasComponent[],
  wires: WireSegment[],
  standard: FerruleStandard,
): Map<string, string> {
  const result = new Map<string, string>();
  if (wires.length === 0) return result;

  const graph = buildGraph(components, wires);

  // Map each node key to any fixed source potential label attached to it
  const nodePotential = new Map<string, string>();
  for (const comp of components) {
    if (
      comp.type.startsWith("POWER_") ||
      comp.type === "DC_BATTERY" ||
      comp.type.startsWith("INVERTER_") ||
      comp.type === "GENERATOR_3P"
    ) {
      for (const t of getComponentTerminals(comp)) {
        const lbl = getSourcePotentialLabel(comp, t.name, standard);
        if (lbl) nodePotential.set(t.key, lbl);
      }
    }
  }

  // Group wireIds into connected equipotential nets using wireEdges
  const nodeToWires = new Map<string, string[]>();
  for (const [wireId, [a, b]] of graph.wireNodeMap) {
    if (!nodeToWires.has(a)) nodeToWires.set(a, []);
    if (!nodeToWires.has(b)) nodeToWires.set(b, []);
    nodeToWires.get(a)!.push(wireId);
    nodeToWires.get(b)!.push(wireId);
  }

  const visitedNodes = new Set<string>();
  interface WireNet {
    wireIds: string[];
    minY: number;
    minX: number;
    potential: string | null;
  }
  const nets: WireNet[] = [];
  const wireById = new Map(wires.map((w) => [w.id, w]));

  for (const [startNode] of graph.wireNodeMap.size ? nodeToWires : []) {
    if (visitedNodes.has(startNode)) continue;
    const queue = [startNode];
    visitedNodes.add(startNode);
    const netWireIds = new Set<string>();
    let potential: string | null = null;
    let minY = Infinity;
    let minX = Infinity;

    while (queue.length > 0) {
      const curr = queue.shift()!;
      if (!potential && nodePotential.has(curr)) {
        potential = nodePotential.get(curr)!;
      }
      for (const wid of nodeToWires.get(curr) ?? []) {
        netWireIds.add(wid);
        const w = wireById.get(wid);
        if (w) {
          for (let i = 0; i + 1 < w.points.length; i += 2) {
            minX = Math.min(minX, w.points[i]);
            minY = Math.min(minY, w.points[i + 1]);
          }
        }
      }
      for (const next of graph.wireEdges.get(curr) ?? []) {
        if (!visitedNodes.has(next)) {
          visitedNodes.add(next);
          queue.push(next);
        }
      }
    }

    if (netWireIds.size > 0) {
      nets.push({
        wireIds: Array.from(netWireIds),
        minY,
        minX,
        potential,
      });
    }
  }

  // Sort non-potential nets top-to-bottom, then left-to-right
  const branchNets = nets
    .filter((n) => !n.potential)
    .sort((a, b) =>
      Math.abs(a.minY - b.minY) > 30 ? a.minY - b.minY : a.minX - b.minX,
    );

  // Assign potential labels first
  for (const net of nets) {
    if (net.potential) {
      for (const wid of net.wireIds) {
        result.set(wid, net.potential);
      }
    }
  }

  if (standard === "IEC") {
    branchNets.forEach((net, idx) => {
      const label = String(idx + 1);
      for (const wid of net.wireIds) {
        result.set(wid, label);
      }
    });
  } else {
    // IEEE / NEMA rung-based numbering: 101, 102... per vertical rung band
    let rungIndex = 0;
    let lastRungY = -Infinity;
    let rungSeq = 0;

    for (const net of branchNets) {
      if (net.minY - lastRungY > 60) {
        rungIndex += 1;
        lastRungY = net.minY;
        rungSeq = 1;
      } else {
        rungSeq += 1;
      }
      const label = `${rungIndex}${String(rungSeq).padStart(2, "0")}`;
      for (const wid of net.wireIds) {
        result.set(wid, label);
      }
    }
  }

  return result;
}
