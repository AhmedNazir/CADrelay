import React from "react";
import { Tooltip, Text } from "@fluentui/react-components";
import { useUIStore } from "../../../store/uiStore";
import { useSimStore } from "../../../store/simStore";
import { CATEGORIES } from "../../palette/ComponentPalette";
import { ProtectionIcon } from "../../symbols/ProtectionIcons";
import styles from "./Tab.module.css";

export const InsertTab: React.FC = () => {
  const { placingComponent, setPlacingComponent, theme } = useUIStore();
  const simState = useSimStore((state) => state.simState);
  const iconColor = theme === "dark" ? "#c9d1d9" : "#24292f";

  return (
    <div className={styles.insertViewport} aria-label="Insert components">
      <div className={styles.insertCatalog}>
        {CATEGORIES.map((category) => (
          <section className={styles.insertCategory} key={category.title}>
            <Text size={100} className={styles.groupLabel}>
              {category.title}
            </Text>
            <div className={styles.insertItems}>
              {category.items.map((item) => {
                const active = placingComponent === item.type;
                return (
                  <Tooltip
                    key={item.type}
                    content={`${item.label} — ${item.desc}`}
                    relationship="label"
                  >
                    <button
                      type="button"
                      className={`${styles.insertItem} ${active ? styles.insertItemActive : ""}`}
                      aria-label={item.label}
                      aria-pressed={active}
                      title={`${item.label} — ${item.desc}`}
                      disabled={simState !== "stopped"}
                      onClick={() =>
                        setPlacingComponent(active ? null : item.type)
                      }
                    >
                      <ProtectionIcon
                        type={item.type}
                        size={22}
                        color={iconColor}
                      />
                      <span className={styles.insertItemLabel}>
                        {item.label}
                      </span>
                    </button>
                  </Tooltip>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
