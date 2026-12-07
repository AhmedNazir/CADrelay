import { create } from 'zustand';
import type { RotationAngle } from './canvasStore';
import { DEFAULT_WIRE_WIDTH } from '../utils/wireGeometry';
import type { FerruleStandard } from '../utils/ferruleNumbering';

export type ActiveTool = 'select' | 'wire' | 'place';
export type Theme = 'light' | 'dark';

interface UIState {
  activeTool: ActiveTool;
  placingComponent: string | null;
  placingRotation: RotationAngle;
  placingFlipX: boolean;
  placingFlipY: boolean;
  zoom: number;
  showGrid: boolean;
  theme: Theme;
  examplesModalOpen: boolean;
  helpModalOpen: boolean;
  displayModalOpen: boolean;
  defaultWireColor: string; // '' = theme default
  defaultWireWidth: number;
  defaultWireFerrule: string; // '' = auto-number
  soundEnabled: boolean;
  buzzerSoundEnabled: boolean;
  ferruleStandard: FerruleStandard;
  showFerrules: boolean;
  showSymbolIds: boolean;
  showSymbolNames: boolean;
  showTerminalNumbers: boolean;
  showJunctionDots: boolean;

  setActiveTool: (tool: ActiveTool) => void;
  setPlacingComponent: (type: string | null) => void;
  setPlacingRotation: (rot: RotationAngle) => void;
  rotatePlacing: () => void;
  togglePlacingFlipX: () => void;
  togglePlacingFlipY: () => void;
  setZoom: (zoom: number) => void;
  toggleGrid: () => void;
  toggleTheme: () => void;
  setExamplesModalOpen: (open: boolean) => void;
  setHelpModalOpen: (open: boolean) => void;
  setDisplayModalOpen: (open: boolean) => void;
  setDefaultWireColor: (color: string) => void;
  setDefaultWireWidth: (width: number) => void;
  setDefaultWireFerrule: (ferrule: string) => void;
  toggleSound: () => void;
  toggleBuzzerSound: () => void;
  setFerruleStandard: (std: FerruleStandard) => void;
  toggleFerrules: () => void;
  setDisplayOption: (
    key:
      | 'showFerrules'
      | 'showSymbolIds'
      | 'showSymbolNames'
      | 'showTerminalNumbers'
      | 'showJunctionDots'
      | 'showGrid',
    visible: boolean,
  ) => void;
  setAllDisplayOptions: (visible: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeTool: 'select',
  placingComponent: null,
  placingRotation: 0,
  placingFlipX: false,
  placingFlipY: false,
  zoom: 1,
  showGrid: true,
  theme: 'light',
  examplesModalOpen: false,
  helpModalOpen: false,
  displayModalOpen: false,
  defaultWireColor: '',
  defaultWireWidth: DEFAULT_WIRE_WIDTH,
  defaultWireFerrule: '',
  soundEnabled: true,
  buzzerSoundEnabled: true,
  ferruleStandard: 'IEEE',
  showFerrules: false,
  showSymbolIds: true,
  showSymbolNames: true,
  showTerminalNumbers: true,
  showJunctionDots: true,

  setActiveTool: (tool) => set({ activeTool: tool, placingComponent: null }),
  setPlacingComponent: (type) =>
    set({
      placingComponent: type,
      activeTool: type ? 'place' : 'select',
      placingRotation: 0,
      placingFlipX: false,
      placingFlipY: false,
    }),
  setPlacingRotation: (rot) => set({ placingRotation: rot }),
  rotatePlacing: () =>
    set((s) => ({
      placingRotation: (((s.placingRotation + 90) % 360) as RotationAngle),
    })),
  togglePlacingFlipX: () => set((s) => ({ placingFlipX: !s.placingFlipX })),
  togglePlacingFlipY: () => set((s) => ({ placingFlipY: !s.placingFlipY })),
  setZoom: (zoom) => set({ zoom: Math.min(3, Math.max(0.2, zoom)) }),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
  setExamplesModalOpen: (open) => set({ examplesModalOpen: open }),
  setHelpModalOpen: (open) => set({ helpModalOpen: open }),
  setDisplayModalOpen: (open) => set({ displayModalOpen: open }),
  setDefaultWireColor: (color) => set({ defaultWireColor: color }),
  setDefaultWireWidth: (width) => set({ defaultWireWidth: Math.max(1, Math.min(12, width)) }),
  setDefaultWireFerrule: (ferrule) => set({ defaultWireFerrule: ferrule }),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  toggleBuzzerSound: () =>
    set((s) => ({ buzzerSoundEnabled: !s.buzzerSoundEnabled })),
  setFerruleStandard: (ferruleStandard) => set({ ferruleStandard }),
  toggleFerrules: () => set((s) => ({ showFerrules: !s.showFerrules })),
  setDisplayOption: (key, visible) => set({ [key]: visible }),
  setAllDisplayOptions: (visible) =>
    set({
      showFerrules: visible,
      showSymbolIds: visible,
      showSymbolNames: visible,
      showTerminalNumbers: visible,
      showJunctionDots: visible,
    }),
}));
