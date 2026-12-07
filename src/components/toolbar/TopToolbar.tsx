import React from "react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  Tooltip,
  Badge,
  Popover,
  PopoverTrigger,
  PopoverSurface,
  Slider,
  Text,
  Button,
  Switch,
} from "@fluentui/react-components";
import {
  New20Regular,
  Open20Regular,
  Save20Regular,
  ArrowUndo20Regular,
  ArrowRedo20Regular,
  BookOpen20Regular,
  Warning20Regular,
  ArrowReset20Regular,
  Play20Regular,
  Pause20Regular,
  Stop20Regular,
  Next20Regular,
  CursorClick20Regular,
  Line20Regular,
  ArrowRotateClockwise20Regular,
  FlipHorizontal20Regular,
  FlipVertical20Regular,
  Copy20Regular,
  SelectAllOn20Regular,
  Delete20Regular,
  Image20Regular,
  ZoomIn20Regular,
  ZoomOut20Regular,
  ArrowMaximize20Regular,
  GridDots20Regular,
  WeatherMoon20Regular,
  WeatherSunny20Regular,
  Speaker220Regular,
  SpeakerMute20Regular,
  Settings20Regular,
  NumberSymbol20Regular,
  Eye20Regular,
} from "@fluentui/react-icons";
import { useUIStore } from "../../store/uiStore";
import { useSimStore } from "../../store/simStore";
import { useCanvasStore } from "../../store/canvasStore";
import { globalStageRef } from "../canvas/stageRef";
import {
  saveProjectJSON,
  loadProjectJSON,
  exportToPNG,
} from "../../utils/fileIO";
import styles from "./TopToolbar.module.css";

export const TopToolbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    showGrid,
    toggleGrid,
    zoom,
    setZoom,
    activeTool,
    setActiveTool,
    soundEnabled,
    buzzerSoundEnabled,
    toggleSound,
    toggleBuzzerSound,
    ferruleStandard,
    setFerruleStandard,
    showFerrules,
    toggleFerrules,
    setExamplesModalOpen,
    setHelpModalOpen,
    setDisplayModalOpen,
  } = useUIStore();

  const {
    components,
    wires,
    selectedIds,
    setSelected,
    undo,
    redo,
    clearAll,
    resetToNormal,
    removeSelected,
    rotateSelected,
    mirrorSelected,
    duplicateSelected,
    autoNumberFerrules,
    clearFerrules,
  } = useCanvasStore();

  const {
    simState,
    speed,
    setSpeed,
    isShortCircuit,
    faultType,
    faultElapsedMs,
    tripDelayMs,
    setTripDelayMs,
    tripPending,
    trippedComponentIds,
    play,
    pause,
    stop,
    step,
  } = useSimStore();

  const isEditing = simState === "stopped";

  const handleNew = () => {
    if (
      components.length === 0 ||
      window.confirm("Start a new project? Unsaved changes will be lost.")
    ) {
      clearAll();
    }
  };

  const handleOpen = async () => {
    try {
      const data = await loadProjectJSON();
      const s = data.settings;
      if (s) {
        const ui = useUIStore.getState();
        if (s.ferruleStandard) ui.setFerruleStandard(s.ferruleStandard);
        if (s.showFerrules !== undefined)
          ui.setDisplayOption("showFerrules", s.showFerrules);
        if (s.showSymbolIds !== undefined)
          ui.setDisplayOption("showSymbolIds", s.showSymbolIds);
        if (s.showSymbolNames !== undefined)
          ui.setDisplayOption("showSymbolNames", s.showSymbolNames);
        if (s.showTerminalNumbers !== undefined)
          ui.setDisplayOption("showTerminalNumbers", s.showTerminalNumbers);
        if (s.showJunctionDots !== undefined)
          ui.setDisplayOption("showJunctionDots", s.showJunctionDots);
        if (s.showGrid !== undefined)
          ui.setDisplayOption("showGrid", s.showGrid);
        if (s.theme && s.theme !== ui.theme) ui.toggleTheme();
        if (s.zoom !== undefined) ui.setZoom(s.zoom);
        if (s.defaultWireColor !== undefined)
          ui.setDefaultWireColor(s.defaultWireColor);
        if (s.defaultWireWidth !== undefined)
          ui.setDefaultWireWidth(s.defaultWireWidth);
        if (s.defaultWireFerrule !== undefined)
          ui.setDefaultWireFerrule(s.defaultWireFerrule);
        if (s.soundEnabled !== undefined && s.soundEnabled !== ui.soundEnabled)
          ui.toggleSound();
        if (
          s.buzzerSoundEnabled !== undefined &&
          s.buzzerSoundEnabled !== ui.buzzerSoundEnabled
        )
          ui.toggleBuzzerSound();

        const sim = useSimStore.getState();
        if (s.tripDelayMs !== undefined) sim.setTripDelayMs(s.tripDelayMs);
        if (s.speed !== undefined) sim.setSpeed(s.speed);
      }

      useCanvasStore.getState().loadCircuit(data.components, data.wires);

      if (s?.toggledSwitches?.length) {
        const canvas = useCanvasStore.getState();
        for (const id of s.toggledSwitches) {
          canvas.setSwitchState(id, true);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSave = () => {
    const ui = useUIStore.getState();
    const sim = useSimStore.getState();
    const canvas = useCanvasStore.getState();
    saveProjectJSON("CADrelay_Circuit", components, wires, {
      ferruleStandard: ui.ferruleStandard,
      showFerrules: ui.showFerrules,
      showSymbolIds: ui.showSymbolIds,
      showSymbolNames: ui.showSymbolNames,
      showTerminalNumbers: ui.showTerminalNumbers,
      showJunctionDots: ui.showJunctionDots,
      showGrid: ui.showGrid,
      theme: ui.theme,
      zoom: ui.zoom,
      defaultWireColor: ui.defaultWireColor,
      defaultWireWidth: ui.defaultWireWidth,
      defaultWireFerrule: ui.defaultWireFerrule,
      tripDelayMs: sim.tripDelayMs,
      speed: sim.speed,
      soundEnabled: ui.soundEnabled,
      buzzerSoundEnabled: ui.buzzerSoundEnabled,
      toggledSwitches: Array.from(canvas.toggledSwitches),
    });
  };

  const handleExportPNG = () => {
    if (globalStageRef) {
      exportToPNG(globalStageRef, "cadrelay-circuit.png");
    }
  };

  const handleSelectAll = () => {
    setSelected([...components.map((c) => c.id), ...wires.map((w) => w.id)]);
  };

  const handleResetToNormal = () => {
    resetToNormal();
    stop();
  };

  return (
    <header
      className={`${styles.toolbarContainer} ${theme === "dark" ? styles.dark : ""}`}
    >
      {/* Compact Title & Simulation Bar */}
      <div className={styles.titleBar}>
        <div className={styles.brand}>
          <span className={styles.appTitle}>⚡ CADrelay</span>
          <span className={styles.projectName}>
            Industrial Circuit CAD & Simulator
          </span>
        </div>

        <div className={styles.simulationControls}>
          <Tooltip content="Start Simulation (F5)" relationship="label">
            <ToolbarButton
              className={styles.simButton}
              icon={<Play20Regular />}
              onClick={play}
              disabled={simState === "running"}
            >
              Play
            </ToolbarButton>
          </Tooltip>
          <Tooltip content="Pause / Resume" relationship="label">
            <ToolbarButton
              className={styles.simButton}
              icon={<Pause20Regular />}
              onClick={pause}
              disabled={simState === "stopped"}
            >
              {simState === "paused" ? "Resume" : "Pause"}
            </ToolbarButton>
          </Tooltip>
          <Tooltip content="Stop Simulation" relationship="label">
            <ToolbarButton
              className={styles.simButton}
              icon={<Stop20Regular />}
              onClick={stop}
              disabled={simState === "stopped"}
            >
              Stop
            </ToolbarButton>
          </Tooltip>
          <Tooltip content="Single Step" relationship="label">
            <ToolbarButton
              className={styles.simButton}
              icon={<Next20Regular />}
              onClick={step}
              disabled={simState === "running"}
            >
              Step
            </ToolbarButton>
          </Tooltip>
          <Tooltip
            content="Stop simulation and return contacts, coils, and breakers to normal states"
            relationship="label"
          >
            <ToolbarButton
              className={styles.simButton}
              icon={<ArrowReset20Regular />}
              onClick={handleResetToNormal}
            >
              Reset
            </ToolbarButton>
          </Tooltip>

          {(isShortCircuit || faultType) && (
            <>
              <div className={styles.controlSeparator} />
              <Badge
                appearance="filled"
                color="danger"
                icon={<Warning20Regular />}
                className={styles.faultBadge}
              >
                {faultType === "overload" ? "OVERLOAD" : "SHORT CIRCUIT"}
                {tripPending
                  ? ` — ${Math.max(0, tripDelayMs - faultElapsedMs).toFixed(0)}ms TO TRIP`
                  : trippedComponentIds.size > 0
                    ? " — TRIPPED (PATH HIGHLIGHTED)"
                    : " — NO PROTECTION FOUND"}
              </Badge>
            </>
          )}

          {simState === "running" && (
            <>
              <div className={styles.controlSeparator} />
              <Badge
                appearance="filled"
                color="success"
                className={styles.liveBadge}
              >
                ● LIVE
              </Badge>
            </>
          )}

          <div className={styles.controlSeparator} />

          <Tooltip
            content="Keyboard Shortcuts & User Guide"
            relationship="label"
          >
            <button
              type="button"
              className={styles.titleHelpBtn}
              onClick={() => setHelpModalOpen(true)}
            >
              Help
            </button>
          </Tooltip>
        </div>
      </div>

      {/* Single Compact Action Toolbar */}
      <div className={styles.actionBar}>
        <Toolbar size="small" className={styles.actionGroup}>
          <Tooltip content="New Project" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<New20Regular />}
              onClick={handleNew}
              disabled={!isEditing}
            />
          </Tooltip>
          <Tooltip content="Open .cdr Project File" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<Open20Regular />}
              onClick={handleOpen}
              disabled={!isEditing}
            />
          </Tooltip>
          <Tooltip content="Save Project (.cdr)" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<Save20Regular />}
              onClick={handleSave}
            />
          </Tooltip>
          <Tooltip content="Export PNG" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<Image20Regular />}
              onClick={handleExportPNG}
            />
          </Tooltip>
          <Tooltip content="Browse Pre-built Example Circuits" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<BookOpen20Regular />}
              onClick={() => setExamplesModalOpen(true)}
              disabled={!isEditing}
            >
              Templates
            </ToolbarButton>
          </Tooltip>

          {isEditing && (
            <>
              <ToolbarDivider />
              <Tooltip content="Undo (Ctrl+Z)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<ArrowUndo20Regular />}
                  onClick={undo}
                />
              </Tooltip>
              <Tooltip content="Redo (Ctrl+Y)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<ArrowRedo20Regular />}
                  onClick={redo}
                />
              </Tooltip>

              <ToolbarDivider />
              <Tooltip content="Select & Move (S)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<CursorClick20Regular />}
                  appearance={activeTool === "select" ? "primary" : "subtle"}
                  onClick={() => setActiveTool("select")}
                >
                  Select
                </ToolbarButton>
              </Tooltip>
              <Tooltip content="Draw Wire (W)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<Line20Regular />}
                  appearance={activeTool === "wire" ? "primary" : "subtle"}
                  onClick={() => setActiveTool("wire")}
                >
                  Wire
                </ToolbarButton>
              </Tooltip>

              <ToolbarDivider />
              <Tooltip content="Rotate 90° (R)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<ArrowRotateClockwise20Regular />}
                  disabled={selectedIds.length === 0}
                  onClick={rotateSelected}
                />
              </Tooltip>
              <Tooltip content="Mirror Horizontally (H)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<FlipHorizontal20Regular />}
                  disabled={selectedIds.length === 0}
                  onClick={() => mirrorSelected("x")}
                />
              </Tooltip>
              <Tooltip content="Mirror Vertically (V)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<FlipVertical20Regular />}
                  disabled={selectedIds.length === 0}
                  onClick={() => mirrorSelected("y")}
                />
              </Tooltip>
              <Tooltip content="Duplicate (Ctrl+D)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<Copy20Regular />}
                  disabled={selectedIds.length === 0}
                  onClick={duplicateSelected}
                />
              </Tooltip>
              <Tooltip content="Select All (Ctrl+A)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<SelectAllOn20Regular />}
                  onClick={handleSelectAll}
                />
              </Tooltip>
              <Tooltip content="Delete Selected (Del)" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<Delete20Regular />}
                  disabled={selectedIds.length === 0}
                  onClick={removeSelected}
                />
              </Tooltip>

              <ToolbarDivider />
              <Popover positioning="below-start">
                <PopoverTrigger disableButtonEnhancement>
                  <Tooltip
                    content={`Ferrule Numbering (${ferruleStandard})`}
                    relationship="label"
                  >
                    <ToolbarButton
                      className={styles.compactBtn}
                      icon={<NumberSymbol20Regular />}
                    >
                      Ferrule ({ferruleStandard})
                    </ToolbarButton>
                  </Tooltip>
                </PopoverTrigger>
                <PopoverSurface>
                  <div className={styles.popoverBody}>
                    <div className={styles.popoverField}>
                      <Text size={100} weight="semibold">
                        Standard
                      </Text>
                      <div style={{ display: "flex", gap: 6 }}>
                        <Button
                          size="small"
                          appearance={
                            ferruleStandard === "IEC" ? "primary" : "secondary"
                          }
                          onClick={() => {
                            setFerruleStandard("IEC");
                            autoNumberFerrules("IEC", false);
                          }}
                        >
                          IEC (1, 2, 3...)
                        </Button>
                        <Button
                          size="small"
                          appearance={
                            ferruleStandard === "IEEE" ? "primary" : "secondary"
                          }
                          onClick={() => {
                            setFerruleStandard("IEEE");
                            autoNumberFerrules("IEEE", false);
                          }}
                        >
                          IEEE (101, 201...)
                        </Button>
                      </div>
                    </div>
                    <Switch
                      label="Show Ferrules"
                      checked={showFerrules}
                      onChange={toggleFerrules}
                    />
                    <Button
                      size="small"
                      appearance="primary"
                      disabled={wires.length === 0}
                      onClick={() => autoNumberFerrules(ferruleStandard, false)}
                    >
                      Auto Number ({ferruleStandard})
                    </Button>
                    <Button
                      size="small"
                      appearance="secondary"
                      disabled={wires.length === 0}
                      onClick={() => autoNumberFerrules(ferruleStandard, true)}
                    >
                      Renumber All (Overwrite Manual)
                    </Button>
                    <Button
                      size="small"
                      appearance="subtle"
                      disabled={wires.length === 0}
                      onClick={clearFerrules}
                    >
                      Clear All Ferrules
                    </Button>
                  </div>
                </PopoverSurface>
              </Popover>
            </>
          )}
        </Toolbar>

        {/* Right: View & Simulation Settings */}
        <Toolbar size="small" className={styles.actionGroup}>
          <Tooltip content="Zoom Out (-)" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<ZoomOut20Regular />}
              onClick={() => setZoom(zoom - 0.1)}
            />
          </Tooltip>
          <Tooltip content="Reset Zoom (100%)" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<ArrowMaximize20Regular />}
              onClick={() => setZoom(1)}
            >
              {Math.round(zoom * 100)}%
            </ToolbarButton>
          </Tooltip>
          <Tooltip content="Zoom In (+)" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<ZoomIn20Regular />}
              onClick={() => setZoom(zoom + 0.1)}
            />
          </Tooltip>

          <ToolbarDivider />
          <Tooltip
            content="Display & Visibility (Ferrules, Symbol ID/Name, Terminals, Joints)"
            relationship="label"
          >
            <ToolbarButton
              className={styles.compactBtn}
              icon={<Eye20Regular />}
              onClick={() => setDisplayModalOpen(true)}
            >
              Display
            </ToolbarButton>
          </Tooltip>
          <Tooltip content="Toggle Grid" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={<GridDots20Regular />}
              appearance={showGrid ? "primary" : "subtle"}
              onClick={toggleGrid}
            />
          </Tooltip>
          <Tooltip content="Toggle Dark / Light Theme" relationship="label">
            <ToolbarButton
              className={styles.compactBtn}
              icon={
                theme === "dark" ? (
                  <WeatherSunny20Regular />
                ) : (
                  <WeatherMoon20Regular />
                )
              }
              onClick={toggleTheme}
            />
          </Tooltip>
          <Tooltip
            content={soundEnabled ? "Mute Audio" : "Unmute Audio"}
            relationship="label"
          >
            <ToolbarButton
              className={styles.compactBtn}
              icon={
                soundEnabled ? <Speaker220Regular /> : <SpeakerMute20Regular />
              }
              appearance={soundEnabled ? "subtle" : "transparent"}
              onClick={toggleSound}
            />
          </Tooltip>

          <Popover positioning="below-end">
            <PopoverTrigger disableButtonEnhancement>
              <Tooltip content="Simulation Settings" relationship="label">
                <ToolbarButton
                  className={styles.compactBtn}
                  icon={<Settings20Regular />}
                >
                  Sim
                </ToolbarButton>
              </Tooltip>
            </PopoverTrigger>
            <PopoverSurface>
              <div className={styles.popoverBody}>
                <div className={styles.popoverField}>
                  <Text size={100} weight="semibold">
                    Protection Trip Delay ({tripDelayMs}ms)
                  </Text>
                  <Slider
                    min={0}
                    max={10000}
                    step={500}
                    value={tripDelayMs}
                    onChange={(_, d) => setTripDelayMs(d.value)}
                  />
                </div>
                <div className={styles.popoverField}>
                  <Text size={100} weight="semibold">
                    Scan Rate ({speed}ms)
                  </Text>
                  <Slider
                    min={30}
                    max={800}
                    step={30}
                    value={speed}
                    onChange={(_, d) => setSpeed(d.value)}
                  />
                </div>
                <Button
                  size="small"
                  icon={
                    soundEnabled ? (
                      <Speaker220Regular />
                    ) : (
                      <SpeakerMute20Regular />
                    )
                  }
                  appearance={soundEnabled ? "primary" : "secondary"}
                  onClick={toggleSound}
                >
                  {soundEnabled
                    ? "Simulation Audio: On"
                    : "Simulation Audio: Muted"}
                </Button>
                <Button
                  size="small"
                  appearance={buzzerSoundEnabled ? "primary" : "secondary"}
                  disabled={!soundEnabled}
                  onClick={toggleBuzzerSound}
                >
                  {buzzerSoundEnabled ? "Buzzer Sound: On" : "Buzzer Sound: Off"}
                </Button>
              </div>
            </PopoverSurface>
          </Popover>
        </Toolbar>
      </div>
    </header>
  );
};
