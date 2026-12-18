import { SceneProvider } from "./context/SceneContext";
import { TopBar } from "./components/ui/TopBar";
import { DeskScene } from "./components/scene/DeskScene";
import { MobileDeskGrid } from "./components/ui/MobileDeskGrid";
import { DiegeticStage } from "./components/objects/DiegeticStage";
import { ZoomNavigation } from "./components/ui/ZoomNavigation";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";

function PortfolioWorkspace() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#DCE8FA] text-[#1A2142] transition-colors duration-700 md:h-dvh md:overflow-hidden dark:bg-[#0B0E24] dark:text-[#EEF2FF]">
      <TopBar />

      <main className="flex flex-1 flex-col md:h-full md:w-full">
        <DeskScene />
        <MobileDeskGrid />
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
