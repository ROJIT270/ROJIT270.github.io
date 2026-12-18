import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type RefObject
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useScene } from "../../context/SceneContext";
import type { AmbientSoundMode, DeskObjectId } from "../../types/portfolio";
import { SceneCanvasVfx, type SceneCanvasVfxHandle } from "./SceneCanvasVfx";
import { RoomTutorial } from "./RoomTutorial";

const CAMERA_FOCAL_POINTS: Record<DeskObjectId, { x: string; y: string; scale: number }> = {
  photoFrame: { x: "14%", y: "34%", scale: 1.55 },
  calendar: { x: "29%", y: "49%", scale: 1.62 },
  bookshelf: { x: "14%", y: "62%", scale: 1.58 },
  laptop: { x: "94%", y: "74%", scale: 1.55 },
  notebook: { x: "85%", y: "94%", scale: 1.65 },
  contact: { x: "94%", y: "96%", scale: 1.65 }
};

type HoverId = DeskObjectId | "lamp" | "speaker" | "mode" | null;

interface PropLabel {
  id: Exclude<HoverId, null>;
  objectName: string;
  sectionName: string;
  left?: string;
  right?: string;
  top: string;
  nightOnly?: boolean;
}

const PROP_LABELS: PropLabel[] = [
  { id: "photoFrame", objectName: "Frame", sectionName: "About Me", left: "14.2%", top: "9.5%" },
  { id: "calendar", objectName: "Calendar", sectionName: "Education", left: "28.8%", top: "36.8%" },
  { id: "bookshelf", objectName: "Shelf", sectionName: "Skills", left: "14.5%", top: "71.5%" },
  { id: "lamp", objectName: "Lamp", sectionName: "Light", left: "38.5%", top: "41.5%", nightOnly: true },
  { id: "mode", objectName: "Sky", sectionName: "Mode", left: "78.8%", top: "25.5%" },
  { id: "laptop", objectName: "Monitor", sectionName: "Projects", right: "1.4%", top: "55.5%" },
  { id: "speaker", objectName: "Speaker", sectionName: "Music", left: "84.2%", top: "72.5%" },
  { id: "notebook", objectName: "Notebook", sectionName: "CV", left: "82.5%", top: "88.5%" },
  { id: "contact", objectName: "Postcard", sectionName: "Contact", right: "1.2%", top: "92.8%" }
];

function keyActivate(e: KeyboardEvent<SVGElement>, fn: () => void) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
}

function getViewportSize() {
  if (typeof window === "undefined") return { width: 1280, height: 720 };
  return { width: window.innerWidth, height: window.innerHeight };
}

function computeDesktopStageStyle(vw: number, vh: number): CSSProperties {
  const ratio = vw / Math.max(vh, 1);

  if (ratio >= 1.38 && ratio <= 2.02) {
    return { width: "100%", height: "100%" };
  }
  if (ratio > 2.02) {
    return { width: `${Math.round(vh * 2.0)}px`, height: "100%" };
  }
  return { width: "100%", height: `${Math.round(vw / 1.45)}px` };
}

interface RoomPanelProps {
  vfxRef: RefObject<SceneCanvasVfxHandle | null>;
  isDark: boolean;
  isRaining: boolean;
  lampOn: boolean;
  isTransitioningTheme: boolean;
  activeObject: DeskObjectId | null;
  showLabels: boolean;
  showTutorial: boolean;
  ambientSound: AmbientSoundMode;
  hovered: HoverId;
  setHovered: (id: HoverId) => void;
  openObject: (id: DeskObjectId) => void;
  toggleLamp: () => void;
  transitionTheme: () => void;
  cycleAmbientSound: () => void;
  triggerWish: () => void;
  onLabelClick: (id: Exclude<HoverId, null>) => void;
  onTutorialStepFocus?: (cx: number) => void;
}

function RoomPanel({
  vfxRef,
  isDark,
  isRaining,
  lampOn,
  isTransitioningTheme,
  activeObject,
  showLabels,
  showTutorial,
  ambientSound,
  hovered,
  setHovered,
  openObject,
  toggleLamp,
  transitionTheme,
  cycleAmbientSound,
  triggerWish,
  onLabelClick,
  onTutorialStepFocus
}: RoomPanelProps) {
  return (
    <div className="relative h-full w-full shrink-0 overflow-hidden">
      {/* LAYER 1A: HAND-PAINTED DAYTIME ROOM */}
      <img
        src="./assets/room-day.jpg"
        alt="Daytime Japanese lo-fi anime room with morning sunlight, blue sky, and desk workspace"
        draggable={false}
        style={{
          filter: isRaining ? "brightness(0.92) saturate(0.9)" : "none"
        }}
        className="absolute inset-0 h-full w-full object-fill transition-[filter] duration-700"
      />

      {/* LAYER 1B: HAND-PAINTED NIGHTTIME ROOM */}
      <img
        src="./assets/room-night.jpg"
        alt="Nighttime Japanese lo-fi anime room with glowing cyan globe lamp, full moon, and city lights"
        draggable={false}
        style={{
          opacity: isDark ? 1 : 0,
          filter: lampOn
            ? "brightness(1) contrast(1.02)"
            : "brightness(0.8) contrast(1.04) saturate(0.94)"
        }}
        className="absolute inset-0 h-full w-full object-fill transition-[opacity,filter] duration-1000 ease-in-out"
      />

      {/* LAYER 2: PRACTICAL LIGHTING */}
      <div
        aria-hidden="true"
        style={{
          opacity: !isDark && !isRaining ? 0.24 : 0,
          background:
            "linear-gradient(122deg, rgba(255,248,218,0) 26%, rgba(255,246,214,0.34) 50%, rgba(255,248,220,0) 76%)",
          mixBlendMode: "screen"
        }}
        className="animate-godray pointer-events-none absolute inset-0 transition-opacity duration-1000"
      />

      <div
        aria-hidden="true"
        style={{
          opacity: isTransitioningTheme ? 0.28 : 0,
          background:
            "linear-gradient(135deg, rgba(255, 146, 114, 0.45), rgba(126, 72, 186, 0.4))",
          mixBlendMode: "soft-light"
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
      />

      {/* Night-Only Globe Floor Lamp Cyan Glow */}
      <div
        aria-hidden="true"
        style={{
          left: "38.5%",
          top: "49%",
          width: "32%",
          height: "52%",
          transform: "translate(-50%, -50%)",
          opacity: isDark && lampOn ? 0.88 : 0,
          background:
            "radial-gradient(circle, rgba(118, 245, 255, 0.52) 0%, rgba(48, 194, 255, 0.22) 38%, rgba(48, 194, 255, 0) 70%)",
          mixBlendMode: "screen"
        }}
        className="animate-lamp-breathe pointer-events-none absolute transition-opacity duration-500"
      />

      {/* Night-Only Localized Shadow when Globe Lamp is OFF */}
      <div
        aria-hidden="true"
        style={{
          left: "38.5%",
          top: "49%",
          width: "26%",
          height: "42%",
          transform: "translate(-50%, -50%)",
          opacity: isDark && !lampOn ? 0.74 : 0,
          background:
            "radial-gradient(circle, rgba(12, 14, 38, 0.88) 0%, rgba(12, 14, 38, 0.45) 45%, rgba(12, 14, 38, 0) 75%)",
          mixBlendMode: "multiply"
        }}
        className="pointer-events-none absolute transition-opacity duration-500"
      />

      {/* Night-Only Monitor Screen Glow */}
      <div
        aria-hidden="true"
        style={{
          right: "-2%",
          bottom: "6%",
          width: "22%",
          height: "36%",
          opacity: isDark ? 0.62 : 0,
          background:
            "radial-gradient(circle, rgba(96, 224, 255, 0.42) 0%, rgba(120, 152, 255, 0.14) 52%, rgba(96, 224, 255, 0) 76%)",
          mixBlendMode: "screen"
        }}
        className="animate-screen-flicker pointer-events-none absolute transition-opacity duration-700"
      />

      {/* LAYER 3: 60FPS WINDOW-CLIPPED RAIN, GLASS BEADS & STARS */}
      <SceneCanvasVfx
        ref={vfxRef}
        isDark={isDark}
        lampOn={lampOn}
        ambientSound={ambientSound}
        paused={activeObject !== null}
        onWishTriggered={triggerWish}
      />

      {/* LAYER 4: PIXEL-LOCKED INTERACTIVE HOTSPOTS */}
      <svg
        viewBox="0 0 1280 720"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        role="group"
        aria-label="Interactive objects inside the room"
      >
        <polygon
          points="66,82 298,165 298,405 66,384"
          className="scene-hotspot"
          data-active={hovered === "photoFrame" || activeObject === "photoFrame"}
          role="button"
          tabIndex={showTutorial ? -1 : 0}
          aria-label="Wall Frame: Open About Me and real portrait"
          onClick={() => openObject("photoFrame")}
          onKeyDown={(e) => keyActivate(e, () => openObject("photoFrame"))}
          onMouseEnter={() => setHovered("photoFrame")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("photoFrame")}
          onBlur={() => setHovered(null)}
        />

        <polygon
          points="40,406 328,412 328,494 40,492"
          className="scene-hotspot"
          data-active={hovered === "bookshelf" || activeObject === "bookshelf"}
          role="button"
          tabIndex={showTutorial ? -1 : 0}
          aria-label="Bookshelf: Open Skills and Tech Stack"
          onClick={() => openObject("bookshelf")}
          onKeyDown={(e) => keyActivate(e, () => openObject("bookshelf"))}
          onMouseEnter={() => setHovered("bookshelf")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("bookshelf")}
          onBlur={() => setHovered(null)}
        />

        <polygon
          points="330,288 404,306 404,426 330,420"
          className="scene-hotspot"
          data-active={hovered === "calendar" || activeObject === "calendar"}
          role="button"
          tabIndex={showTutorial ? -1 : 0}
          aria-label="Wall Calendar: Open Education, Graduation and GPAs"
          onClick={() => openObject("calendar")}
          onKeyDown={(e) => keyActivate(e, () => openObject("calendar"))}
          onMouseEnter={() => setHovered("calendar")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("calendar")}
          onBlur={() => setHovered(null)}
        />

        {isDark && (
          <circle
            cx="493"
            cy="353"
            r="34"
            className="scene-hotspot"
            data-active={hovered === "lamp"}
            role="button"
            tabIndex={showTutorial ? -1 : 0}
            aria-pressed={lampOn}
            aria-label={`Globe Floor Lamp: Turn lamp ${lampOn ? "off" : "on"}`}
            onClick={toggleLamp}
            onKeyDown={(e) => keyActivate(e, toggleLamp)}
            onMouseEnter={() => setHovered("lamp")}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered("lamp")}
            onBlur={() => setHovered(null)}
          />
        )}

        <circle
          cx="1009"
          cy="258"
          r="46"
          className="scene-hotspot scene-hotspot-warm"
          data-active={hovered === "mode"}
          role="button"
          tabIndex={showTutorial ? -1 : 0}
          aria-label={`Window ${isDark ? "Moon" : "Sun"}: Switch to ${isDark ? "Day" : "Night"} mode`}
          onClick={transitionTheme}
          onKeyDown={(e) => keyActivate(e, transitionTheme)}
          onMouseEnter={() => setHovered("mode")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("mode")}
          onBlur={() => setHovered(null)}
        />

        <polygon
          points="1162,434 1280,428 1280,668 1160,616"
          className="scene-hotspot"
          data-active={hovered === "laptop" || activeObject === "laptop"}
          role="button"
          tabIndex={showTutorial ? -1 : 0}
          aria-label="Desk Monitor: Open Projects and Interactive Terminal"
          onClick={() => openObject("laptop")}
          onKeyDown={(e) => keyActivate(e, () => openObject("laptop"))}
          onMouseEnter={() => setHovered("laptop")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("laptop")}
          onBlur={() => setHovered(null)}
        />

        <polygon
          points="1092,540 1164,548 1164,644 1092,636"
          className="scene-hotspot"
          data-active={hovered === "speaker"}
          role="button"
          tabIndex={showTutorial ? -1 : 0}
          aria-label={`Desk Speaker: Music is ${ambientSound}. Click to cycle Off, Lo-Fi, and Rain.`}
          onClick={cycleAmbientSound}
          onKeyDown={(e) => keyActivate(e, cycleAmbientSound)}
          onMouseEnter={() => setHovered("speaker")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("speaker")}
          onBlur={() => setHovered(null)}
        />

        {ambientSound !== "off" && (
          <g transform="translate(1110, 514)" pointerEvents="none">
            {[0, 9, 18, 27].map((x, idx) => (
              <motion.rect
                key={x}
                x={x}
                y="0"
                width="4.5"
                height="18"
                rx="2"
                fill={idx % 2 === 0 ? "#5CEBFF" : "#FF79A8"}
                style={{ transformOrigin: `${x + 2.25}px 18px` }}
                animate={{ scaleY: [0.3, 1, 0.3] }}
                transition={{
                  duration: 0.85,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.16
                }}
              />
            ))}
          </g>
        )}

        <polygon
          points="1028,650 1144,646 1156,712 1026,704"
          className="scene-hotspot"
          data-active={hovered === "notebook" || activeObject === "notebook"}
          role="button"
          tabIndex={showTutorial ? -1 : 0}
          aria-label="Desk Notebook: Open Experience and Resume"
          onClick={() => openObject("notebook")}
          onKeyDown={(e) => keyActivate(e, () => openObject("notebook"))}
          onMouseEnter={() => setHovered("notebook")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("notebook")}
          onBlur={() => setHovered(null)}
        />

        <polygon
          points="1156,674 1278,686 1274,720 1152,714"
          className="scene-hotspot"
          data-active={hovered === "contact" || activeObject === "contact"}
          role="button"
          tabIndex={showTutorial ? -1 : 0}
          aria-label="Desk Postcard: Open Contact and Socials"
          onClick={() => openObject("contact")}
          onKeyDown={(e) => keyActivate(e, () => openObject("contact"))}
          onMouseEnter={() => setHovered("contact")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("contact")}
          onBlur={() => setHovered(null)}
        />
      </svg>

      {/* LAYER 5: FLOATING OBJECT LABELS */}
      {!activeObject &&
        !showTutorial &&
        PROP_LABELS.map((item) => {
          if (item.nightOnly && !isDark) return null;

          const isHighlighted = hovered === item.id;
          const visible = showLabels || isHighlighted;

          const objectLabel =
            item.id === "mode" ? (isDark ? "Moon" : "Sun") : item.objectName;

          const dynamicStatus =
            item.id === "lamp"
              ? lampOn
                ? "On"
                : "Off"
              : item.id === "speaker"
                ? ambientSound
                : item.id === "mode"
                  ? isDark
                    ? "Night"
                    : "Day"
                  : null;

          const isRightAnchored = item.right !== undefined;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onLabelClick(item.id)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                left: item.left,
                right: item.right,
                top: item.top
              }}
              className={`absolute inline-flex -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium shadow-lg backdrop-blur-md transition-all duration-200 cursor-pointer ${
                isRightAnchored ? "" : "-translate-x-1/2"
              } ${
                visible
                  ? "opacity-100 scale-100"
                  : "pointer-events-none opacity-0 scale-95"
              } ${
                isHighlighted
                  ? isDark
                    ? "border-[#5CEBFF] bg-[#5CEBFF] text-[#111430]"
                    : "border-[#FF6B7A] bg-[#FF6B7A] text-white"
                  : isDark
                    ? "border-[#7E8CE0]/45 bg-[#121536]/84 text-[#EEF2FF] hover:border-[#5CEBFF]"
                    : "border-[#232B52]/25 bg-[#F7FAFF]/90 text-[#1A2142] hover:border-[#FF6B7A]"
              }`}
            >
              <span className="opacity-70">{objectLabel}</span>
              <span aria-hidden="true" className="opacity-45">
                &middot;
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

      {/* LAYER 6: CLASH OF CLANS–STYLE SPOTLIGHT TUTORIAL */}
      <RoomTutorial onStepFocus={onTutorialStepFocus} />
    </div>
  );
}

export function DeskScene() {
  const {
    isDark,
    isTransitioningTheme,
    activeObject,
    showLabels,
    showTutorial,
    wishToast,
    ambientSound,
    lampOn,
    openObject,
    toggleLamp,
    transitionTheme,
    cycleAmbientSound,
    triggerWish
  } = useScene();

  const stageOuterRef = useRef<HTMLDivElement>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);
  const mobileScrollerRef = useRef<HTMLDivElement>(null);
  const vfxRef = useRef<SceneCanvasVfxHandle>(null);
  const rafRef = useRef<number | null>(null);

  const dragStateRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const mobileInitRef = useRef(false);

  const [viewport, setViewport] = useState(getViewportSize);
  const [hovered, setHovered] = useState<HoverId>(null);

  const isMobile = viewport.width < 768;
  // Single full-height 16:9 panoramic room (clamps cleanly at left & right edges, never duplicates)
  const mobilePanelWidth = Math.max(
    Math.round(viewport.height * (16 / 9)),
    viewport.width
  );

  useEffect(() => {
    const onResize = () => setViewport(getViewportSize());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Start mobile camera cleanly in the middle of the room
  useEffect(() => {
    const el = mobileScrollerRef.current;
    if (!isMobile || !el) {
      mobileInitRef.current = false;
      return;
    }
    if (!mobileInitRef.current) {
      el.scrollLeft = Math.max(0, Math.round((mobilePanelWidth - viewport.width) / 2));
      mobileInitRef.current = true;
    }
  }, [isMobile, mobilePanelWidth, viewport.width]);

  useEffect(() => {
    if (showTutorial && parallaxLayerRef.current) {
      parallaxLayerRef.current.style.transform = "translate3d(0px, 0px, 0) scale(1)";
    }
  }, [showTutorial]);

  // Smoothly pan the single mobile room to center each spotlighted tutorial object
  const handleTutorialStepFocus = useCallback(
    (cx: number) => {
      const el = mobileScrollerRef.current;
      if (!isMobile || !el) return;

      const targetX = (cx / 1280) * mobilePanelWidth;
      const maxScroll = Math.max(0, mobilePanelWidth - viewport.width);
      const targetScroll = Math.max(0, Math.min(maxScroll, targetX - viewport.width / 2));

      el.scrollTo({ left: targetScroll, behavior: "smooth" });
    },
    [isMobile, mobilePanelWidth, viewport.width]
  );

  // Mouse drag-to-pan when testing mobile layout on desktop (clamped strictly to edges)
  const handleMobilePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!isMobile || e.pointerType === "touch" || showTutorial || activeObject) return;
    const el = mobileScrollerRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false
    };
  };

  const handleMobilePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const el = mobileScrollerRef.current;
    if (!drag.active || !el) return;

    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) drag.moved = true;
    if (drag.moved) {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      el.scrollLeft = Math.max(0, Math.min(maxScroll, drag.startScroll - dx));
    }
  };

  const handleMobilePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const handleMobileClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.moved) {
      e.stopPropagation();
      e.preventDefault();
      dragStateRef.current.moved = false;
    }
  };

  const handleDesktopMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isMobile || activeObject || showTutorial || !stageOuterRef.current || !parallaxLayerRef.current) {
      return;
    }
    const rect = stageOuterRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      if (!parallaxLayerRef.current) return;
      const tx = (-nx * 10).toFixed(2);
      const ty = (-ny * 6).toFixed(2);
      parallaxLayerRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.022)`;
    });
  };

  const handleDesktopMouseLeave = () => {
    if (!parallaxLayerRef.current) return;
    parallaxLayerRef.current.style.transform = "translate3d(0px, 0px, 0) scale(1.01)";
  };

  const handleStageClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDark || activeObject || showTutorial) return;
    vfxRef.current?.tryHitShootingStar(e.clientX, e.clientY);
  };

  const handleLabelClick = useCallback(
    (id: Exclude<HoverId, null>) => {
      if (id === "lamp") {
        if (isDark) toggleLamp();
      } else if (id === "speaker") {
        cycleAmbientSound();
      } else if (id === "mode") {
        transitionTheme();
      } else {
        openObject(id);
      }
    },
    [isDark, toggleLamp, cycleAmbientSound, transitionTheme, openObject]
  );

  const focal = activeObject ? CAMERA_FOCAL_POINTS[activeObject] : null;
  const isRaining = ambientSound === "rain";
  const desktopStageStyle = computeDesktopStageStyle(viewport.width, viewport.height);

  const panelProps: RoomPanelProps = {
    vfxRef,
    isDark,
    isRaining,
    lampOn,
    isTransitioningTheme,
    activeObject,
    showLabels,
    showTutorial,
    ambientSound,
    hovered,
    setHovered,
    openObject,
    toggleLamp,
    transitionTheme: () => transitionTheme(),
    cycleAmbientSound,
    triggerWish,
    onLabelClick: handleLabelClick,
    onTutorialStepFocus: handleTutorialStepFocus
  };

  // ---------- MOBILE FULLSCREEN EDGE-CLAMPED PANORAMIC ROOM (< 768px) ----------
  if (isMobile) {
    return (
      <div
        onClick={handleStageClick}
        className="relative h-dvh w-screen select-none overflow-hidden bg-[#0D1026]"
      >
        <div
          ref={mobileScrollerRef}
          onPointerDown={handleMobilePointerDown}
          onPointerMove={handleMobilePointerMove}
          onPointerUp={handleMobilePointerUp}
          onPointerCancel={handleMobilePointerUp}
          onClickCapture={handleMobileClickCapture}
          style={{
            touchAction: showTutorial ? "none" : "pan-x",
            WebkitOverflowScrolling: "touch"
          }}
          className={`no-scrollbar overscroll-x-none flex h-full w-full overflow-y-hidden ${
            showTutorial ? "overflow-x-hidden" : "overflow-x-auto cursor-grab active:cursor-grabbing"
          }`}
        >
          {/* Single Room Panel — stops cleanly at left and right walls with zero duplication */}
          <div style={{ width: `${mobilePanelWidth}px`, height: "100%" }} className="relative shrink-0">
            <RoomPanel {...panelProps} />
          </div>
        </div>

        <AnimatePresence>
          {wishToast && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              className="pointer-events-none fixed left-1/2 top-5 z-30 -translate-x-1/2 rounded-full border border-[#FFE08A]/50 bg-[#121536]/92 px-4 py-1.5 text-xs font-semibold text-[#FFF4C2] shadow-xl backdrop-blur-md"
            >
              {wishToast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ---------- DESKTOP FULLSCREEN ROOM VIEW (>= 768px) ----------
  return (
    <div
      ref={stageOuterRef}
      onMouseMove={handleDesktopMouseMove}
      onMouseLeave={handleDesktopMouseLeave}
      onClick={handleStageClick}
      className="relative flex h-dvh w-screen select-none items-center justify-center overflow-hidden bg-[#0D1026]"
    >
      <img
        src={isDark ? "./assets/room-night.jpg" : "./assets/room-day.jpg"}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl"
      />

      <motion.div
        animate={focal ? { scale: focal.scale } : { scale: 1 }}
        style={{
          ...desktopStageStyle,
          transformOrigin: focal ? `${focal.x} ${focal.y}` : "50% 50%",
          willChange: "transform"
        }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden"
      >
        <div
          ref={parallaxLayerRef}
          style={{
            transform: showTutorial
              ? "translate3d(0px, 0px, 0) scale(1)"
              : "translate3d(0px, 0px, 0) scale(1.01)",
            transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform"
          }}
          className="relative h-full w-full"
        >
          <RoomPanel {...panelProps} />
        </div>
      </motion.div>

      <AnimatePresence>
        {wishToast && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            className="pointer-events-none absolute left-1/2 top-5 z-30 -translate-x-1/2 rounded-full border border-[#FFE08A]/50 bg-[#121536]/92 px-4 py-1.5 text-xs font-semibold text-[#FFF4C2] shadow-xl backdrop-blur-md"
          >
            {wishToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
