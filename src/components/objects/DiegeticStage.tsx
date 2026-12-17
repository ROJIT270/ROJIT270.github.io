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

function StageFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-[#151926]/90 text-xs text-white/75">
      <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#E8B85C]" />
      Focusing view...
    </div>
  );
}

export function DiegeticStage() {
  const { activeObject, closeObject } = useScene();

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
          aria-label={`Focused desk object: ${activeObject}`}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#0C101C]/62 p-3 pt-16 pb-20 backdrop-blur-sm sm:p-6 sm:pt-16 sm:pb-20"
        >
          <motion.div
            key={activeObject}
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="h-[78vh] w-full max-w-[960px]"
          >
            <ErrorBoundary>
              <Suspense fallback={<StageFallback />}>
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
