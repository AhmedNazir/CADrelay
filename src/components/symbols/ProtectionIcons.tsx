import React from "react";
import type { ComponentType } from "../../store/canvasStore";
import { renderPowerSourceIcons } from "./icons/PowerSourceIcons";
import { renderControlAndOutputIcons } from "./icons/ControlAndOutputIcons";
import { renderProtectionSwitchIcons } from "./icons/ProtectionSwitchIcons";
import { renderMotorAndRcdIcons } from "./icons/MotorAndRcdIcons";

interface Props {
  type: ComponentType;
  size?: number;
  color?: string;
}

export const ProtectionIcon: React.FC<Props> = ({
  type,
  size = 36,
  color = "currentColor",
}) => {
  const sw = 1.6;
  const props = { type, color, sw };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      style={{ display: "block" }}
    >
      {renderPowerSourceIcons(props) ??
        renderControlAndOutputIcons(props) ??
        renderProtectionSwitchIcons(props) ??
        renderMotorAndRcdIcons(props)}
    </svg>
  );
};
