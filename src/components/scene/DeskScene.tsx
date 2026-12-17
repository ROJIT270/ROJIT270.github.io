import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useScene } from "../../context/SceneContext";
import type { DeskObjectId } from "../../types/portfolio";
import { WindowSky } from "./WindowSky";
import { DeskLamp } from "./DeskLamp";
import { RoomProps } from "./RoomProps";

const CAMERA_FOCAL_POINTS: Record<DeskObjectId, { x: string; y: string; scale: number }> = {
  photoFrame: { x: "35%", y: "23%", scale: 1.48 },
  bookshelf: { x: "56%", y: "24%", scale: 1.45 },
  calendar: { x: "80%", y: "25%", scale: 1.48 },
  laptop: { x: "52%", y: "51%", scale: 1.42 },
  contact: { x: "32%", y: "58%", scale: 1.52 },
  notebook: { x: "70%", y: "57%", scale: 1.52 }
};

type HoverId = DeskObjectId | "lamp" | "speaker" | null;

interface PropLabel {
  id: Exclude<HoverId, null>;
  objectName: string;
  sectionName: string;
  left: string;
  top: string;
}

const PROP_LABELS: PropLabel[] = [
  { id: "photoFrame", objectName: "Frame", sectionName: "About Me", left: "35.2%", top: "8.5%" },
  { id: "bookshelf", objectName: "Shelf", sectionName: "Skills", left: "55.8%", top: "14%" },
  { id: "calendar", objectName: "Calendar", sectionName: "Education", left: "79.8%", top: "8.5%" },
  { id: "laptop", objectName: "Laptop", sectionName: "Projects", left: "52.1%", top: "33.5%" },
  { id: "lamp", objectName: "Lamp", sectionName: "Light", left: "17.2%", top: "66%" },
  { id: "speaker", objectName: "Speaker", sectionName: "Audio", left: "25.0%", top: "49.5%" },
  { id: "contact", objectName: "Postcard", sectionName: "Contact", left: "33.0%", top: "66%" },
  { id: "notebook", objectName: "Notebook", sectionName: "Experience & CV", left: "69.8%", top: "66%" }
];

export function DeskScene() {
  const {
    isDark,
    activeObject,
    showLabels,
    wishToast,
    ambientSound,
    lampOn,
    openObject,
    toggleLamp,
    cycleAmbientSound
  } = useScene();

  const sceneRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [hovered, setHovered] = useState<HoverId>(null);
  const [celestialTooltip, setCelestialTooltip] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Updates CSS variables directly via rAF so mouse movement causes 0 React re-renders
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDark || activeObject || !sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      sceneRef.current?.style.setProperty("--px", nx.toFixed(3));
      sceneRef.current?.style.setProperty("--py", ny.toFixed(3));
    });
  };

  const handleLabelClick = (id: Exclude<HoverId, null>) => {
    if (id === "lamp") {
      toggleLamp();
    } else if (id === "speaker") {
      cycleAmbientSound();
    } else {
      openObject(id);
    }
  };

  const focal = activeObject ? CAMERA_FOCAL_POINTS[activeObject] : null;

  return (
    <div
      ref={sceneRef}
      onMouseMove={handleMouseMove}
      className="relative mx-auto w-full max-w-[1120px] select-none overflow-hidden rounded-2xl border border-black/10 shadow-2xl shadow-black/15 dark:border-white/10 dark:shadow-black/60"
    >
      {/* Pure GPU transform zoom — depth-of-field blur handled by DiegeticStage backdrop */}
      <motion.div
        animate={focal ? { scale: focal.scale } : { scale: 1 }}
        style={{
          transformOrigin: focal ? `${focal.x} ${focal.y}` : "50% 50%",
          willChange: "transform"
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[5/3] w-full"
      >
        <svg
          viewBox="0 0 1200 720"
          className="h-full w-full"
          role="img"
          aria-label="Interactive desk room portfolio. Click the window sun or moon to change time of day, or click any desk object to zoom in."
        >
          <defs>
            <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? "#151A29" : "#F5EFE6"} style={{ transition: "stop-color 1s ease" }} />
              <stop offset="100%" stopColor={isDark ? "#0F1320" : "#E8DFD0"} style={{ transition: "stop-color 1s ease" }} />
            </linearGradient>

            <linearGradient id="room-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? "#0D101A" : "#DECAB3"} />
              <stop offset="100%" stopColor={isDark ? "#090B12" : "#CCAE8D"} />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1200" height="528" fill="url(#room-wall)" />
          <rect x="0" y="512" width="1200" height="16" fill={isDark ? "#1A2030" : "#E0D4C2"} />
          <rect x="0" y="528" width="1200" height="192" fill="url(#room-floor)" />

          {[568, 616, 668].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="1200"
              y2={y}
              stroke={isDark ? "rgba(186,204,242,0.04)" : "rgba(95,69,44,0.12)"}
              strokeWidth="1.2"
            />
          ))}

          <ellipse
            cx="600"
            cy="648"
            rx="340"
            ry="50"
            fill={isDark ? "#192030" : "#D2C0AA"}
            stroke={isDark ? "#28324A" : "#BCA58A"}
            strokeWidth="2"
          />
          <ellipse
            cx="600"
            cy="648"
            rx="294"
            ry="36"
            fill="none"
            stroke={isDark ? "rgba(232,184,92,0.16)" : "rgba(200,109,68,0.22)"}
            strokeDasharray="6 6"
            strokeWidth="1.5"
          />

          <WindowSky onCelestialHover={setCelestialTooltip} />

          <g>
            <ellipse cx="600" cy="634" rx="448" ry="18" fill="rgba(0,0,0,0.2)" />
            <rect x="188" y="458" width="20" height="174" rx="4" fill={isDark ? "#191E2B" : "#A6825E"} />
            <rect x="992" y="458" width="20" height="174" rx="4" fill={isDark ? "#191E2B" : "#A6825E"} />
            <rect x="208" y="458" width="784" height="26" fill={isDark ? "#151926" : "#B8936D"} />

            <rect
              x="816"
              y="458"
              width="164"
              height="108"
              rx="4"
              fill={isDark ? "#1B2130" : "#C9A57E"}
              stroke={isDark ? "#2A3348" : "#AE8B65"}
              strokeWidth="1.5"
            />
            <line x1="816" y1="512" x2="980" y2="512" stroke={isDark ? "#2A3348" : "#AE8B65"} strokeWidth="1.5" />
            <rect x="881" y="481" width="34" height="5" rx="2.5" fill={isDark ? "#76829E" : "#7D6145"} />
            <rect x="881" y="535" width="34" height="5" rx="2.5" fill={isDark ? "#76829E" : "#7D6145"} />

            <rect
              x="148"
              y="434"
              width="904"
              height="26"
              rx="6"
              fill={isDark ? "#232A3C" : "#D6B795"}
              stroke={isDark ? "#333D56" : "#BE9B74"}
              strokeWidth="1.5"
            />
          </g>

          <g pointerEvents="none">
            <g className="animate-plant-sway">
              <path d="M 982 392 C 956 370, 952 336, 974 326 C 986 344, 988 368, 982 392 Z" fill={isDark ? "#4D806A" : "#4E7A66"} />
              <path d="M 986 392 C 992 356, 1008 324, 1024 330 C 1024 356, 1004 378, 986 392 Z" fill={isDark ? "#649E84" : "#62947D"} />
              <path d="M 984 390 C 976 352, 988 314, 1002 312 C 1004 342, 996 368, 984 390 Z" fill={isDark ? "#76B598" : "#75A68E"} />
            </g>
            <path d="M 958 390 L 1010 390 L 1002 435 L 966 435 Z" fill={isDark ? "#9E593C" : "#C86D44"} />
            <rect x="954" y="384" width="60" height="10" rx="3" fill={isDark ? "#B56A4A" : "#D97F56"} />
          </g>

          <DeskLamp onHoverChange={(v) => setHovered(v ? "lamp" : null)} />
          <RoomProps hoveredTarget={hovered} onHover={setHovered} />
        </svg>

        <AnimatePresence>
          {!activeObject && celestialTooltip && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              style={{ left: "19.8%", top: "9.5%" }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#151A28]/90 px-3 py-1 text-xs font-medium text-[#F5EFE6] shadow-lg backdrop-blur-md"
            >
              {celestialTooltip}
            </motion.div>
          )}
        </AnimatePresence>

        {!activeObject &&
          PROP_LABELS.map((item) => {
            const isHighlighted = hovered === item.id;
            const visible = showLabels || isHighlighted;

            const dynamicStatus =
              item.id === "lamp"
                ? lampOn
                  ? "On"
                  : "Off"
                : item.id === "speaker"
                  ? ambientSound
                  : null;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLabelClick(item.id)}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ left: item.left, top: item.top }}
                className={`absolute hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium shadow-md backdrop-blur-md transition-all duration-200 cursor-pointer sm:inline-flex ${
                  visible
                    ? "opacity-100 scale-100"
                    : "pointer-events-none opacity-0 scale-95"
                } ${
                  isHighlighted
                    ? "border-[#C86D44] bg-[#C86D44] text-[#FFFDF9] dark:border-[#E8B85C] dark:bg-[#E8B85C] dark:text-[#151822]"
                    : "border-black/10 bg-[#FFFDF9]/85 text-[#1E222B] hover:border-[#C86D44] dark:border-white/15 dark:bg-[#151A28]/85 dark:text-[#F5EFE6] dark:hover:border-[#E8B85C]"
                }`}
              >
                <span className="opacity-70">{item.objectName}</span>
                <span aria-hidden="true" className="opacity-45">
                  &rarr;
                </span>
                <span className="font-semibold">{item.sectionName}</span>
                {dynamicStatus && (
                  <span className="font-mono-code text-[10px] capitalize opacity-80">
                    ({dynamicStatus})
                  </span>
                )}
              </button>
            );
          })}
      </motion.div>

      <AnimatePresence>
        {wishToast && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            className="pointer-events-none absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded-full border border-[#E8B85C]/40 bg-[#151A28]/92 px-4 py-1.5 text-xs font-semibold text-[#FDE68A] shadow-xl backdrop-blur-md"
          >
            {wishToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
