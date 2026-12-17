import { useEffect } from "react";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  Mail,
  User
} from "lucide-react";
import { motion } from "framer-motion";
import { useScene } from "../../context/SceneContext";
import type { DeskObjectId } from "../../types/portfolio";

const DOCK_ITEMS: { id: DeskObjectId; label: string; icon: typeof User }[] = [
  { id: "photoFrame", label: "About", icon: User },
  { id: "laptop", label: "Projects", icon: Briefcase },
  { id: "calendar", label: "Education", icon: GraduationCap },
  { id: "bookshelf", label: "Skills", icon: BookOpen },
  { id: "notebook", label: "Experience", icon: FileText },
  { id: "contact", label: "Contact", icon: Mail }
];

export function ZoomNavigation() {
  const { activeObject, openObject, closeObject, cycleObject } = useScene();

  // Global keyboard shortcuts while zoomed into an object
  useEffect(() => {
    if (!activeObject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeObject();
        return;
      }

      // Do not hijack left/right arrows while typing in inputs or terminal
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        cycleObject(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        cycleObject(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeObject, closeObject, cycleObject]);

  if (!activeObject) return null;

  return (
    <>
      {/* Discreet Floating Back to Desk Pill */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        onClick={closeObject}
        className="fixed left-4 top-4 z-50 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#151926]/90 px-4 py-2 text-xs font-semibold text-[#F4F2EC] shadow-xl backdrop-blur-md transition hover:border-[#E8B85C] hover:text-[#E8B85C] cursor-pointer sm:left-6 sm:top-5"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Desk</span>
        <kbd className="font-mono-code hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/75 sm:inline">
          Esc
        </kbd>
      </motion.button>

      {/* Floating Bottom Quick-Switch Object Dock */}
      <motion.nav
        aria-label="Switch focused desk object"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
      >
        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#151926]/92 px-2 py-1.5 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            onClick={() => cycleObject(-1)}
            aria-label="Previous desk object"
            title="Previous (Left Arrow)"
            className="hidden rounded-full p-1.5 text-white/65 transition hover:bg-white/10 hover:text-white cursor-pointer sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {DOCK_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeObject === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => openObject(id)}
                title={label}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#E8B85C] text-[#141720] shadow-xs"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => cycleObject(1)}
            aria-label="Next desk object"
            title="Next (Right Arrow)"
            className="hidden rounded-full p-1.5 text-white/65 transition hover:bg-white/10 hover:text-white cursor-pointer sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </motion.nav>
    </>
  );
}
