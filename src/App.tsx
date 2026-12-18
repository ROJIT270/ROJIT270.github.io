import { SceneProvider } from "./context/SceneContext";
import { TopBar } from "./components/ui/TopBar";
import { DeskScene } from "./components/scene/DeskScene";
import { DiegeticStage } from "./components/objects/DiegeticStage";
import { ZoomNavigation } from "./components/ui/ZoomNavigation";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";

function PortfolioWorkspace() {
  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-[#0B0E24] text-[#1A2142] dark:text-[#EEF2FF]">
      <TopBar />

      <main className="h-full w-full">
        <DeskScene />
      </main>

      <DiegeticStage />
      <ZoomNavigation />
    </div>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <SceneProvider>
        <PortfolioWorkspace />
      </SceneProvider>
    </ErrorBoundary>
  );
}

export default App;
