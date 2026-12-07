import { FluentProvider, webLightTheme, webDarkTheme } from '@fluentui/react-components';
import { TopToolbar } from './components/toolbar/TopToolbar';
import { SchematicCanvas } from './components/canvas/Canvas';
import { StatusBar } from './components/StatusBar';
import { ComponentPalette } from './components/palette/ComponentPalette';
import { PropertiesPanel } from './components/properties/PropertiesPanel';
import { ExamplesDialog } from './components/dialogs/ExamplesDialog';
import { HelpDialog } from './components/dialogs/HelpDialog';
import { DisplayDialog } from './components/dialogs/DisplayDialog';
import { useUIStore } from './store/uiStore';
import { useSimStore } from './store/simStore';
import { useSimulation } from './hooks/useSimulation';
import './App.css';

function App() {
  const { theme } = useUIStore();
  const simState = useSimStore((s) => s.simState);
  useSimulation(); // Runs the real-time electrical simulation engine loop

  return (
    <FluentProvider theme={theme === 'dark' ? webDarkTheme : webLightTheme}>
      <div className={`app-shell ${theme}`}>
        <TopToolbar />
        <div className="workspace">
          {simState === 'stopped' && <ComponentPalette />}
          <SchematicCanvas />
          <PropertiesPanel />
        </div>
        <StatusBar />
        <ExamplesDialog />
        <HelpDialog />
        <DisplayDialog />
      </div>
    </FluentProvider>
  );
}

export default App;
