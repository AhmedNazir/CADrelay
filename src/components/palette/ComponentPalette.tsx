import React, { useEffect, useRef, useState } from "react";
import { Text, Input } from "@fluentui/react-components";
import { Search16Regular } from "@fluentui/react-icons";
import { useUIStore } from "../../store/uiStore";
import { useSimStore } from "../../store/simStore";
import { ProtectionIcon } from "../symbols/ProtectionIcons";
import { CATEGORIES } from "./paletteCatalog";
import styles from "./ComponentPalette.module.css";

export const ComponentPalette: React.FC = () => {
  const {
    placingComponent,
    setPlacingComponent,
    theme,
    rotatePlacing,
    togglePlacingFlipX,
    togglePlacingFlipY,
    placingRotation,
    placingFlipX,
    placingFlipY,
  } = useUIStore();
  const simState = useSimStore((state) => state.simState);
  const [filter, setFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[role="dialog"]')) return;

      const isSlash =
        e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey;
      const isCtrlK =
        (e.ctrlKey || e.metaKey) &&
        (e.key.toLowerCase() === "k" || e.code === "KeyK");

      if (isSlash) {
        const tag = target?.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target?.isContentEditable
        ) {
          return;
        }
      }

      if (isSlash || isCtrlK) {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);

  const q = filter.trim().toLowerCase();

  return (
    <div className={`${styles.palette} ${theme === "dark" ? styles.dark : ""}`}>
      <div className={styles.header}>
        <Text size={200} weight="semibold">
          Component Library
        </Text>
        <div className={styles.filters}>
          <div className={styles.searchRow}>
            <Input
              ref={searchInputRef}
              className={styles.searchBox}
              size="small"
              placeholder="Search symbols... (/)"
              contentBefore={<Search16Regular />}
              value={filter}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  e.stopPropagation();
                  if (filter) {
                    setFilter("");
                    setCategoryFilter("ALL");
                  }
                  searchInputRef.current?.blur();
                }
              }}
              onChange={(_, data) => {
                setFilter(data.value);
                if (data.value.trim()) setCategoryFilter("ALL");
              }}
            />
            <button
              type="button"
              className={styles.clearSearch}
              aria-label="Clear symbol search"
              title="Clear search"
              disabled={!filter}
              onClick={() => {
                setFilter("");
                setCategoryFilter("ALL");
              }}
            >
              ×
            </button>
          </div>
          <select
            className={styles.categorySelect}
            aria-label="Filter symbols by category"
            value={q ? "ALL" : categoryFilter}
            disabled={Boolean(q)}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option value="ALL">ALL</option>
            {CATEGORIES.map((category) => (
              <option key={category.title} value={category.title}>
                {category.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.scroll}>
        {CATEGORIES.map((cat) => {
          if (categoryFilter !== "ALL" && categoryFilter !== cat.title && !q) {
            return null;
          }
          const items = cat.items.filter(
            (it) =>
              !q ||
              it.label.toLowerCase().includes(q) ||
              it.desc.toLowerCase().includes(q),
          );
          if (items.length === 0) return null;

          return (
            <div key={cat.title} className={styles.category}>
              <Text size={100} className={styles.catTitle}>
                {cat.title}
              </Text>

              <div className={styles.iconGrid}>
                {items.map((item) => {
                  const active = placingComponent === item.type;
                  return (
                    <button
                      key={item.type}
                      className={`${styles.gridTile} ${active ? styles.gridTileActive : ""}`}
                      disabled={simState !== "stopped"}
                      onClick={() =>
                        active
                          ? setPlacingComponent(null)
                          : setPlacingComponent(item.type)
                      }
                      title={`${item.label} — ${item.desc}`}
                    >
                      <ProtectionIcon type={item.type} size={32} />
                      <span className={styles.tileLabel}>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {placingComponent && (
        <div className={styles.placingBar}>
          <Text size={100} weight="semibold" style={{ color: "#0078d4" }}>
            {placingRotation}°{placingFlipX ? " H" : ""}
            {placingFlipY ? " V" : ""}
          </Text>
          <div style={{ display: "flex", gap: 3 }}>
            <button
              className={styles.rotBtn}
              onClick={rotatePlacing}
              title="Rotate 90° (R)"
            >
              R
            </button>
            <button
              className={styles.rotBtn}
              onClick={togglePlacingFlipX}
              title="Mirror Horizontal (H)"
            >
              H
            </button>
            <button
              className={styles.rotBtn}
              onClick={togglePlacingFlipY}
              title="Mirror Vertical (V)"
            >
              V
            </button>
          </div>
        </div>
      )}

      <div className={styles.footer}>
        <Text size={100} style={{ color: "#888", fontSize: 10 }}>
          R: Rotate • H/V: Mirror
        </Text>
      </div>
    </div>
  );
};

