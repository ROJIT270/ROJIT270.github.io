import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode
} from "react";
import type { AmbientSoundMode, DeskObjectId, ThemeMode } from "../types/portfolio";
import { useAmbientAudio } from "../hooks/useAmbientAudio";

export const OBJECT_ORDER: DeskObjectId[] = [
  "photoFrame",
  "laptop",
  "calendar",
  "bookshelf",
  "notebook",
  "contact"
];

const TOUR_STORAGE_KEY = "rojit-room-tour-seen-v1";

/** Returns 'day' between 6:00 AM and 5:59 PM local time, 'night' otherwise. */
function getRealTimeTheme(): ThemeMode {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? "day" : "night";
}

interface SceneContextValue {
  theme: ThemeMode;
  isDark: boolean;
  isTransitioningTheme: boolean;
  lampOn: boolean;
  showLabels: boolean;
  showTutorial: boolean;
  activeObject: DeskObjectId | null;
  ambientSound: AmbientSoundMode;
  highlightedSkill: string | null;
  wishToast: string | null;
  transitionTheme: (target?: ThemeMode) => void;
  toggleLamp: () => void;
  toggleLabels: () => void;
  startTutorial: () => void;
  finishTutorial: () => void;
  openObject: (obj: DeskObjectId) => void;
  closeObject: () => void;
  cycleObject: (direction: 1 | -1) => void;
  cycleAmbientSound: () => void;
  setHighlightedSkill: (skill: string | null) => void;
  highlightSkillAndOpenLaptop: (skill: string) => void;
  triggerWish: () => void;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export function SceneProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => getRealTimeTheme());
  const [manualOverride, setManualOverride] = useState(false);
  const [isTransitioningTheme, setIsTransitioningTheme] = useState(false);
  const [lampOn, setLampOn] = useState<boolean>(() => getRealTimeTheme() === "night");
  const [showLabels, setShowLabels] = useState(true);
  const [showTutorial, setShowTutorial] = useState(false);
  const [activeObject, setActiveObject] = useState<DeskObjectId | null>(null);
  const [ambientSound, setAmbientSound] = useState<AmbientSoundMode>("off");
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);
  const [wishToast, setWishToast] = useState<string | null>(null);

  const transitionTimerRef = useRef<number | null>(null);
  const lampAutoTimerRef = useRef<number | null>(null);
  const wishTimerRef = useRef<number | null>(null);

  useAmbientAudio(ambientSound);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "night");
  }, [theme]);

  // Launch the Clash of Clans-style spotlight tutorial automatically on first visit
  useEffect(() => {
    try {
      if (window.localStorage.getItem(TOUR_STORAGE_KEY) === "done") return;
    } catch {
      // Ignore storage restrictions
    }

    const timer = window.setTimeout(() => {
      setShowTutorial(true);
    }, 600);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      if (lampAutoTimerRef.current) window.clearTimeout(lampAutoTimerRef.current);
      if (wishTimerRef.current) window.clearTimeout(wishTimerRef.current);
    };
  }, []);

  const runThemeTransition = useCallback((next: ThemeMode) => {
    setIsTransitioningTheme(true);
    setTheme(next);

    if (lampAutoTimerRef.current) window.clearTimeout(lampAutoTimerRef.current);
    if (next === "day") {
      // Turn off immediately when entering daylight so lamp never glows during daytime
      setLampOn(false);
    } else {
      lampAutoTimerRef.current = window.setTimeout(() => {
        setLampOn(true);
      }, 550);
    }

    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = window.setTimeout(() => {
      setIsTransitioningTheme(false);
    }, 1350);
  }, []);

  // Automatic real-time sync every 60s (unless visitor manually toggled Sun/Moon)
  useEffect(() => {
    if (manualOverride) return;

    const id = window.setInterval(() => {
      const realTime = getRealTimeTheme();
      if (realTime !== theme && !isTransitioningTheme) {
        runThemeTransition(realTime);
      }
    }, 60_000);

    return () => window.clearInterval(id);
  }, [manualOverride, theme, isTransitioningTheme, runThemeTransition]);

  const transitionTheme = useCallback(
    (target?: ThemeMode) => {
      if (isTransitioningTheme) return;
      const next: ThemeMode = target ?? (theme === "day" ? "night" : "day");
      if (next === theme) return;

      setManualOverride(true);
      runThemeTransition(next);
    },
    [isTransitioningTheme, theme, runThemeTransition]
  );

  // Night-only lamp toggle: cannot be turned on or off during daytime
  const toggleLamp = useCallback(() => {
    if (theme !== "night") return;
    setLampOn((prev) => !prev);
  }, [theme]);

  const toggleLabels = useCallback(() => {
    setShowLabels((prev) => !prev);
  }, []);

  const startTutorial = useCallback(() => {
    setActiveObject(null);
    setShowTutorial(true);
  }, []);

  const finishTutorial = useCallback(() => {
    setShowTutorial(false);
    try {
      window.localStorage.setItem(TOUR_STORAGE_KEY, "done");
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const openObject = useCallback((obj: DeskObjectId) => {
    setShowTutorial(false);
    setActiveObject(obj);
  }, []);

  const closeObject = useCallback(() => {
    setActiveObject(null);
  }, []);

  const cycleObject = useCallback((direction: 1 | -1) => {
    setActiveObject((current) => {
      if (!current) return OBJECT_ORDER[0];
      const idx = OBJECT_ORDER.indexOf(current);
      const nextIdx = (idx + direction + OBJECT_ORDER.length) % OBJECT_ORDER.length;
      return OBJECT_ORDER[nextIdx];
    });
  }, []);

  const cycleAmbientSound = useCallback(() => {
    setAmbientSound((prev) => {
      if (prev === "off") return "lofi";
      if (prev === "lofi") return "rain";
      return "off";
    });
  }, []);

  const highlightSkillAndOpenLaptop = useCallback((skill: string) => {
    setHighlightedSkill(skill);
    setActiveObject("laptop");
  }, []);

  const triggerWish = useCallback(() => {
    setWishToast("Make a wish! ✨");
    if (wishTimerRef.current) window.clearTimeout(wishTimerRef.current);
    wishTimerRef.current = window.setTimeout(() => setWishToast(null), 2800);
  }, []);

  return (
    <SceneContext.Provider
      value={{
        theme,
        isDark: theme === "night",
        isTransitioningTheme,
        lampOn: theme === "night" && lampOn,
        showLabels,
        showTutorial,
        activeObject,
        ambientSound,
        highlightedSkill,
        wishToast,
        transitionTheme,
        toggleLamp,
        toggleLabels,
        startTutorial,
        finishTutorial,
        openObject,
        closeObject,
        cycleObject,
        cycleAmbientSound,
        setHighlightedSkill,
        highlightSkillAndOpenLaptop,
        triggerWish
      }}
    >
      {children}
    </SceneContext.Provider>
  );
}

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) throw new Error("useScene must be used inside SceneProvider");
  return ctx;
}
