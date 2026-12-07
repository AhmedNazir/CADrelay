import React from "react";
import { Button, Switch, Text } from "@fluentui/react-components";
import { Dismiss20Regular } from "@fluentui/react-icons";
import { useUIStore } from "../../store/uiStore";

export const DisplayDialog: React.FC = () => {
  const {
    theme,
    displayModalOpen,
    setDisplayModalOpen,
    showFerrules,
    showSymbolIds,
    showSymbolNames,
    showTerminalNumbers,
    showJunctionDots,
    showGrid,
    setDisplayOption,
    setAllDisplayOptions,
  } = useUIStore();

  if (!displayModalOpen) return null;

  const isDark = theme === "dark";

  const items: Array<{
    key:
      | "showFerrules"
      | "showSymbolIds"
      | "showSymbolNames"
      | "showTerminalNumbers"
      | "showJunctionDots"
      | "showGrid";
    label: string;
    description: string;
    checked: boolean;
  }> = [
    {
      key: "showFerrules",
      label: "Ferrule Numbers",
      description: "Wire ferrule numbers beside each wire",
      checked: showFerrules,
    },
    {
      key: "showSymbolIds",
      label: "Symbol IDs",
      description: "Device tags (KM1, Q1, SB1, etc.)",
      checked: showSymbolIds,
    },
    {
      key: "showSymbolNames",
      label: "Symbol Names",
      description: "Descriptive component names",
      checked: showSymbolNames,
    },
    {
      key: "showTerminalNumbers",
      label: "Terminal Numbers",
      description: "IEC terminal pin numbers (1/2, 13/14, A1/A2)",
      checked: showTerminalNumbers,
    },
    {
      key: "showJunctionDots",
      label: "Wire Joint Points",
      description: "Bold junction and connected terminal dots",
      checked: showJunctionDots,
    },
    {
      key: "showGrid",
      label: "Engineering Grid",
      description: "Background snap grid lines",
      checked: showGrid,
    },
  ];

  return (
    <aside
      aria-label="Display and Visibility"
      style={{
        position: "fixed",
        top: 78,
        right: 14,
        width: 300,
        maxHeight: "calc(100vh - 110px)",
        overflowY: "auto",
        zIndex: 1000,
        borderRadius: 8,
        padding: 14,
        background: isDark ? "#1f242d" : "#ffffff",
        color: isDark ? "#e6edf3" : "#1f2328",
        border: `1px solid ${isDark ? "#30363d" : "#d0d7de"}`,
        boxShadow: isDark
          ? "0 8px 24px rgba(0, 0, 0, 0.5)"
          : "0 8px 24px rgba(0, 0, 0, 0.14)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text size={300} weight="semibold">
          Display & Visibility
        </Text>
        <Button
          size="small"
          appearance="subtle"
          icon={<Dismiss20Regular />}
          aria-label="Close"
          onClick={() => setDisplayModalOpen(false)}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((item) => (
          <div
            key={item.key}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Text size={200} weight="semibold">
                {item.label}
              </Text>
              <Text size={100} style={{ opacity: 0.65 }}>
                {item.description}
              </Text>
            </div>
            <Switch
              checked={item.checked}
              onChange={(_, d) => setDisplayOption(item.key, d.checked)}
            />
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 6,
          paddingTop: 4,
          borderTop: `1px solid ${isDark ? "#30363d" : "#e5e7eb"}`,
        }}
      >
        <Button
          size="small"
          appearance="secondary"
          onClick={() => setAllDisplayOptions(false)}
        >
          Hide All
        </Button>
        <Button
          size="small"
          appearance="secondary"
          onClick={() => setAllDisplayOptions(true)}
        >
          Show All
        </Button>
        <Button
          size="small"
          appearance="primary"
          onClick={() => setDisplayModalOpen(false)}
        >
          Done
        </Button>
      </div>
    </aside>
  );
};
