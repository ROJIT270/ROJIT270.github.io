import { useScene } from "../../context/SceneContext";

export function TopBar() {
  const { activeObject, showTutorial, startTutorial } = useScene();

  // Hide while zoomed into an object or while the tutorial is already open
  if (activeObject || showTutorial) return null;

  return (
    <button
      type="button"
      onClick={startTutorial}
      title="Room Guide"
      aria-label="Open interactive room guide"
      className="fixed right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#232B52]/25 bg-[#F7FAFF]/88 font-mono-code text-sm font-bold text-[#1A2142] shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-[#FF6B7A] hover:text-[#FF6B7A] cursor-pointer dark:border-[#7E8CE0]/45 dark:bg-[#121638]/85 dark:text-[#EEF2FF] dark:hover:border-[#5CEBFF] dark:hover:text-[#5CEBFF]"
    >
      ?
    </button>
  );
}
