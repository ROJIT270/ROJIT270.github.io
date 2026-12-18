import { lazy, Suspense, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, MoveHorizontal } from "lucide-react";
import { useScene } from "../../context/SceneContext";
import type { DeskObjectId } from "../../types/portfolio";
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

// Initial horizontal scroll ratio on vertical phones so each painted object opens right on its main content
const MOBILE_INITIAL_FOCUS: Record<DeskObjectId, number> = {
  notebook: 0.22, // Lands cleanly on Page 1 (Experience); swipe right for Page 2 (CV)
  contact: 0.25, // Lands on the message form; swipe right for Stamp & Direct Channels
  calendar: 0.5, // Centered on the spiral calendar sheet
  photoFrame: 0.5, // Centered on the walnut picture frame
  bookshelf: 0.5, // Centered on the wooden shelf & books
  laptop: 0.5 // Centered on the monitor display
};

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
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeObject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeObject]);

  // Auto-position the painted 16:9 object cleanly on vertical phone screens when opened
  useEffect(() => {
    if (!activeObject) return;
    const el = mobileScrollRef.current;
    if (!el || window.innerWidth >= 768) return;

    const raf = window.requestAnimationFrame(() => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const ratio = MOBILE_INITIAL_FOCUS[activeObject];
      el.scrollLeft = Math.round(maxScroll * ratio);
    });

    return () => window.cancelAnimationFrame(raf);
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
          className={`perspective-1600 fixed inset-0 z-40 flex flex-col items-center justify-center pt-15 pb-18 backdrop-blur-md transition-colors duration-500 md:p-5 md:pt-15 md:pb-18 ${
            isDark ? "bg-[#070A20]/76" : "bg-[#223254]/38"
          }`}
        >
          {/* Subtle Mobile Swipe Cue */}
          <div className="pointer-events-none mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121638]/80 px-3 py-0.5 font-mono-code text-[10px] text-[#DCE5FC] backdrop-blur-md md:hidden">
            <MoveHorizontal className="h-3 w-3 text-[#5CEBFF]" />
            <span>Swipe left / right to explore object</span>
          </div>

          {/* Horizontal Scroll Wrapper on Phone, Centered Flex Box on Desktop */}
          <div
            ref={mobileScrollRef}
            onClick={(e) => e.stopPropagation()}
            style={{ WebkitOverflowScrolling: "touch" }}
            className="no-scrollbar overscroll-x-none flex w-full items-center overflow-x-auto px-3 md:justify-center md:overflow-visible md:px-0"
          >
            {/* Identical 16:9 Painted Object Stage on BOTH Phone and PC */}
            <motion.div
              key={activeObject}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-[16/9] h-[72dvh] min-h-[450px] max-h-[600px] shrink-0 md:h-auto md:max-h-none md:min-h-0 md:w-[min(94vw,calc(82vh*16/9))] md:max-w-[1160px]"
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
