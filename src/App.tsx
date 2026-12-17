import { SceneProvider } from "./context/SceneContext";
import { portfolioData } from "./data/portfolioData";
import { useKathmanduClock } from "./hooks/useKathmanduClock";
import { TopBar } from "./components/ui/TopBar";
import { DeskScene } from "./components/scene/DeskScene";
import { MobileDeskGrid } from "./components/ui/MobileDeskGrid";
import { DiegeticStage } from "./components/objects/DiegeticStage";
import { ZoomNavigation } from "./components/ui/ZoomNavigation";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";

function PortfolioWorkspace() {
  const liveTime = useKathmanduClock(portfolioData.profile.timezone);

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#ECE5D8] text-[#1E222B] transition-colors duration-700 dark:bg-[#0D111C] dark:text-[#F3F1EC]">
      <TopBar liveTime={liveTime} />

      <main className="flex flex-1 flex-col items-center justify-center px-4 pb-6 sm:px-6">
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
