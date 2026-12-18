import { lazy, Suspense, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useScene } from "../../context/SceneContext";
import { ErrorBoundary } from "../ui/ErrorBoundary";

const LaptopView = lazy(() =>
  import("./LaptopView").then((m) => ({ default: m.LaptopView }))
);
const CalendarView = lazy(() =>
  import("./CalendarView").then((m) => ({ default: m.CalendarView }))
);
const PhotoFrameView = lazy(() =>
  import("./PhotoFrameView").then((m) => ({ default: m.PhotoFrameView }))
);
const NotebookView = lazy(() =>
  import("./NotebookView").then((m) => ({ default: m.NotebookView }))
);
const BookshelfView = lazy(() =>
  import("./BookshelfView").then((m) => ({ default: m.BookshelfView }))
);
const PostcardView = lazy(() =>
  import("./PostcardView").then((m) => ({ default: m.PostcardView }))
);

function StageFallback({ isDark }: { isDark: boolean }) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center rounded-2xl border text-xs backdrop-blur-md ${
        isDark
          ? "border-[#5CEBFF]/25 bg-[#121638]/90 text-[#DCE6FF]"
          : "border-[#3A4E7A]/25 bg-[#FAF6EE]/92 text-[#232F52]"
      }`}
    >
      <Loader2
        className={`mr-2 h-4 w-4 animate-spin ${
          isDark ? "text-[#5CEBFF]" : "text-[#D95B6A]"
        }`}
      />
      Focusing object...
    </div>
  );
}

export function DiegeticStage() {
  const { isDark, activeObject, closeObject } = useScene();

  useEffect(() => {
    if (!activeObject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeObject]);

  return (
    <AnimatePresence>
      {activeObject && (
        <motion.div
          key="diegetic-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeObject}
          role="dialog"
          aria-modal="true"
          aria-label={`Focused room object: ${activeObject}`}
          className={`perspective-1600 fixed inset-0 z-40 flex items-center justify-center p-2 pt-14 pb-18 backdrop-blur-md transition-colors duration-500 sm:p-5 sm:pt-15 sm:pb-18 ${
            isDark ? "bg-[#070A20]/76" : "bg-[#223254]/38"
          }`}
        >
          {/* Exact 16:9 stage on desktop so painted objects & interactive content align pixel-for-pixel */}
          <motion.div
            key={activeObject}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="h-[80vh] w-full max-w-[1160px] md:h-auto md:aspect-[16/9] md:w-[min(94vw,calc(82vh*16/9))]"
          >
            <ErrorBoundary>
              <Suspense fallback={<StageFallback isDark={isDark} />}>
                {activeObject === "laptop" && <LaptopView />}
                {activeObject === "calendar" && <CalendarView />}
                {activeObject === "photoFrame" && <PhotoFrameView />}
                {activeObject === "notebook" && <NotebookView />}
                {activeObject === "bookshelf" && <BookshelfView />}
                {activeObject === "contact" && <PostcardView />}
              </Suspense>
            </ErrorBoundary>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
