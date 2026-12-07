import React from "react";
import { Label } from "@fluentui/react-components";
import {
  WIRE_COLOR_PRESETS,
  WIRE_THICKNESS_PRESETS,
} from "../../utils/wireGeometry";
import styles from "./PropertiesPanel.module.css";

interface WireStyleEditorProps {
  color: string;
  width: number;
  onColorChange: (color: string) => void;
  onWidthChange: (width: number) => void;
}

export const WireStyleEditor: React.FC<WireStyleEditorProps> = ({
  color,
  width,
  onColorChange,
  onWidthChange,
}) => (
  <>
    <div className={styles.fieldGroup}>
      <Label size="small" weight="semibold">
        Wire Color
      </Label>
      <div className={styles.wireColorOptions}>
        {WIRE_COLOR_PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            className={`${styles.wireColorSwatch} ${preset.value ? "" : styles.wireColorDefault} ${color === preset.value ? styles.wireColorActive : ""}`}
            style={preset.value ? { backgroundColor: preset.value } : undefined}
            title={preset.name}
            aria-label={preset.name}
            aria-pressed={color === preset.value}
            onClick={() => onColorChange(preset.value)}
          >
            {!preset.value ? "Auto" : ""}
          </button>
        ))}
        <input
          className={styles.customWireColor}
          type="color"
          aria-label="Custom wire color"
          title="Custom color"
          value={color || "#24292f"}
          onChange={(event) => onColorChange(event.target.value)}
        />
      </div>
    </div>
    <div className={styles.fieldGroup}>
      <Label size="small" weight="semibold">
        Wire Thickness
      </Label>
      <div className={styles.wireWidthOptions}>
        {WIRE_THICKNESS_PRESETS.map((preset) => (
          <button
            key={preset.value}
            type="button"
            className={`${styles.wireWidthChip} ${width === preset.value ? styles.wireWidthActive : ""}`}
            title={preset.title}
            aria-pressed={width === preset.value}
            onClick={() => onWidthChange(preset.value)}
          >
            <span style={{ height: Math.max(2, preset.value) }} />
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  </>
);
