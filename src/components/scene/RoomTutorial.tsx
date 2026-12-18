import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronLeft, Sparkles, X } from "lucide-react";
import { useScene } from "../../context/SceneContext";

interface RoomTutorialProps {
  onStepFocus?: (cx: number) => void;
}

interface TutorialStep {
  id: string;
  tag: string;
  title: string;
  description: string;
  actionHint: string;
  cx: number;
  cy: number;
  r: number;
  cardStyle: {
    left: string;
    top: string;
  };
  accent: string;
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: "frame",
    tag: "STEP 1 OF 4 · EXPLORE THE ROOM",
    title: "Swipe & Tap Objects",
    description:
      "Swipe left or right to explore across the room on mobile, and tap any labeled object to open it inside its close-up view. Tap the Wall Frame for About Me & Rojit's real portrait, or the Bookshelf and Calendar for Skills, GPAs, and awards.",
    actionHint: "Tap the lit Frame or Next to continue",
    cx: 182,
    cy: 245,
    r: 146,
    cardStyle: { left: "34%", top: "24%" },
    accent: "#5CEBFF"
  },
  {
    id: "monitor",
    tag: "STEP 2 OF 4 · PROJECTS & MUSIC",
    title: "Monitor & Desk Speaker",
    description:
      "Tap the Desk Monitor to browse all 9 projects and use the built-in terminal. Tap the wooden Speaker labeled Music right beside it to cycle between Off, Lo-Fi beats, and live Window Rain.",
    actionHint: "Tap the lit area or Next to continue",
    cx: 1184,
    cy: 556,
    r: 122,
    cardStyle: { left: "44%", top: "40%" },
    accent: "#5CEBFF"
  },
  {
    id: "sky",
    tag: "STEP 3 OF 4 · DAY / NIGHT MODE",
    title: "Switch Day, Night & Lamp",
    description:
      "The room syncs with real-world time automatically. Tap the Sun or Moon labeled Mode outside the window anytime to switch between Day and Night—and at night, tap the glowing Globe Lamp to toggle it.",
    actionHint: "Tap the lit Sun/Moon or Next to continue",
    cx: 1009,
    cy: 258,
    r: 72,
    cardStyle: { left: "38%", top: "20%" },
    accent: "#FFE08A"
  },
  {
    id: "notebook",
    tag: "STEP 4 OF 4 · CV & CONTACT",
    title: "Resume, Postcard & Guide",
    description:
      "Tap the Notebook to read experience and preview or download the PDF CV, and tap the Postcard beside it to send a message. Tap '?' in the top-right anytime to replay this guide.",
    actionHint: "Tap the lit Notebook or Start Exploring",
    cx: 1088,
    cy: 678,
    r: 82,
    cardStyle: { left: "42%", top: "46%" },
    accent: "#FF79A8"
  }
];

export function RoomTutorial({ onStepFocus }: RoomTutorialProps) {
  const { showTutorial, finishTutorial } = useScene();
  const [stepIndex, setStepIndex] = useState(0);

  const step = TUTORIAL_STEPS[stepIndex];
  const isLast = stepIndex === TUTORIAL_STEPS.length - 1;

  useEffect(() => {
    if (showTutorial) setStepIndex(0);
  }, [showTutorial]);

  useEffect(() => {
    if (!showTutorial) return;
    onStepFocus?.(step.cx);
  }, [showTutorial, step.cx, onStepFocus]);

  useEffect(() => {
    if (!showTutorial) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finishTutorial();
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        setStepIndex((prev) => {
          if (prev >= TUTORIAL_STEPS.length - 1) {
            finishTutorial();
            return prev;
          }
          return prev + 1;
        });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showTutorial, finishTutorial]);

  const handleNext = () => {
    if (isLast) {
      finishTutorial();
    } else {
      setStepIndex((s) => s + 1);
    }
  };

  const mobileDialog =
    showTutorial && typeof document !== "undefined"
      ? createPortal(
          <motion.div
            key={`mobile-card-${step.id}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-x-3 bottom-4 z-50 rounded-2xl border border-[#7E8CE0]/55 bg-[#121638]/96 p-4 text-[#F1F5FF] shadow-2xl shadow-black/80 backdrop-blur-md md:hidden"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono-code inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider"
                style={{ color: step.accent }}
              >
                <Sparkles className="h-3 w-3" />
                {step.tag}
              </span>
              <button
                type="button"
                onClick={finishTutorial}
                aria-label="Skip tutorial"
                className="rounded-md p-1 text-white/60 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="mt-1.5 text-base font-bold text-white">{step.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#D0D9F2]">{step.description}</p>

            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <div className="flex items-center gap-1.5">
                {TUTORIAL_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to step ${idx + 1}`}
                    onClick={() => setStepIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === stepIndex ? "w-5 bg-[#5CEBFF]" : "w-2 bg-white/25"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                {stepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStepIndex((s) => s - 1)}
                    className="inline-flex items-center gap-0.5 rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-medium text-white/80 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishTutorial}
                    className="px-2 py-1.5 text-xs font-medium text-white/60 cursor-pointer"
                  >
                    Skip
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#5CEBFF] px-3 py-1.5 text-xs font-bold text-[#0F1330] cursor-pointer"
                >
                  <span>{isLast ? "Start" : "Next"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>,
          document.body
        )
      : null;

  return (
    <>
      <AnimatePresence>
        {showTutorial && (
          <motion.div
            key="room-tutorial-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Room Guide"
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 z-40"
          >
            <svg
              viewBox="0 0 1280 720"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <mask id="tutorial-spotlight-mask">
                  <rect x="0" y="0" width="1280" height="720" fill="white" />
                  <motion.circle
                    key={`cutout-${step.id}`}
                    cx={step.cx}
                    cy={step.cy}
                    initial={{ r: step.r * 3.1 }}
                    animate={{ r: step.r }}
                    transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                    fill="black"
                  />
                </mask>
              </defs>

              <rect
                x="0"
                y="0"
                width="1280"
                height="720"
                fill="rgba(7, 10, 28, 0.78)"
                mask="url(#tutorial-spotlight-mask)"
              />

              <circle
                cx={step.cx}
                cy={step.cy}
                r={step.r + 4}
                fill="none"
                stroke={step.accent}
                strokeWidth="2.5"
                className="animate-tutorial-pulse"
                pointerEvents="none"
              />

              <motion.circle
                key={`ring-${step.id}`}
                cx={step.cx}
                cy={step.cy}
                initial={{ r: step.r * 2.8, opacity: 0, strokeWidth: 6 }}
                animate={{ r: step.r, opacity: 1, strokeWidth: 3.2 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                fill="none"
                stroke={step.accent}
                strokeDasharray="12 7"
                style={{ filter: `drop-shadow(0 0 10px ${step.accent})` }}
                pointerEvents="none"
              />

              <circle
                cx={step.cx}
                cy={step.cy}
                r={step.r}
                fill="transparent"
                onClick={handleNext}
                className="cursor-pointer"
              />
            </svg>

            <div
              style={{
                left: `${(step.cx / 1280) * 100}%`,
                top: `${Math.max(8, ((step.cy - step.r) / 720) * 100 - 4)}%`
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full"
            >
              <div
                className="animate-tutorial-bounce flex h-9 w-9 items-center justify-center rounded-full border-2 bg-[#111536]/95 shadow-xl"
                style={{
                  borderColor: step.accent,
                  color: step.accent,
                  boxShadow: `0 0 18px ${step.accent}66`
                }}
              >
                <ArrowDown className="h-4 w-4 stroke-[2.6]" />
              </div>
            </div>

            <motion.div
              key={`card-${step.id}`}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={step.cardStyle}
              className="absolute hidden w-[360px] max-w-[90vw] rounded-2xl border border-[#7E8CE0]/50 bg-[#121638]/95 p-5 text-[#F1F5FF] shadow-2xl shadow-black/70 backdrop-blur-md md:block"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-code inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider"
                  style={{ color: step.accent }}
                >
                  <Sparkles className="h-3 w-3" />
                  {step.tag}
                </span>

                <button
                  type="button"
                  onClick={finishTutorial}
                  aria-label="Skip tutorial"
                  className="rounded-md p-1 text-white/55 transition hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="mt-2 text-lg font-bold tracking-tight text-white">
                {step.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#D0D9F2]">
                {step.description}
              </p>

              <p className="font-mono-code mt-2.5 text-[11px] text-[#8E9DC9]">
                {step.actionHint}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                <div className="flex items-center gap-1.5">
                  {TUTORIAL_STEPS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Go to step ${idx + 1}`}
                      onClick={() => setStepIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === stepIndex ? "w-5 bg-[#5CEBFF]" : "w-2 bg-white/25 hover:bg-white/45"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {stepIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStepIndex((s) => s - 1)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Back
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={finishTutorial}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-white/60 transition hover:text-white cursor-pointer"
                    >
                      Skip
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#5CEBFF] px-3.5 py-1.5 text-xs font-bold text-[#0F1330] shadow-sm transition hover:brightness-110 cursor-pointer"
                  >
                    <span>{isLast ? "Start Exploring" : "Next"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {mobileDialog}
    </>
  );
}
