import type { ComponentType } from "../store/canvasStore";

const OVERCURRENT_TYPES = new Set<ComponentType>([
  "CIRCUIT_BREAKER",
  "FUSE",
  "FUSE_1P",
  "FUSE_2P",
  "FUSE_3P",
  "FUSE_4P",
  "OVERLOAD_1P",
  "OVERLOAD_2P",
  "OVERLOAD_3P",
  "FUSE_DISC_1P",
  "FUSE_DISC_1PN",
  "FUSE_DISC_2P",
  "FUSE_DISC_3P",
  "FUSE_DISC_3PN",
  "FUSE_DISC_4P",
  "MCB_1P",
  "MCB_2P",
  "MCB_3P",
  "MCB_4P",
  "MCCB_1P",
  "MCCB_2P",
  "MCCB_3P",
  "MCCB_4P",
  "MAG_CB_1P",
  "MAG_CB_2P",
  "MAG_CB_3P",
  "MAG_CB_4P",
  "RCBO_1PN",
  "RCBO_2P",
  "RCBO_3P",
  "RCBO_4P",
]);

const DEFAULT_LOAD_AMPS: Partial<Record<ComponentType, number>> = {
  COIL: 0.1,
  COIL_SET: 0.1,
  COIL_RESET: 0.1,
  TIMER_TON: 0.1,
  TIMER_TOF: 0.1,
  LAMP: 0.1,
  LAMP_AC: 0.1,
  LAMP_DC: 0.1,
  MOTOR_1P: 6,
  MOTOR_3P: 6,
  MOTOR_3P_V: 6,
  MOTOR_3P_6T: 6,
  HEATER_1P: 8,
  HEATER_3P: 12,
  BUZZER: 0.5,
};

export function isOvercurrentProtection(type: ComponentType): boolean {
  return OVERCURRENT_TYPES.has(type);
}

export function getDefaultRatedCurrent(type: ComponentType): number {
  if (type.startsWith("MCCB_")) return 63;
  if (type.startsWith("OVERLOAD_")) return 10;
  return 16;
}

export function getDefaultLoadCurrent(type: ComponentType): number {
  return DEFAULT_LOAD_AMPS[type] ?? 0;
}
