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

  useEffect(() => {
    if (!activeObject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeObject();
        return;
      }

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
      <motion.button
        type="button"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        onClick={closeObject}
        className="fixed left-4 top-4 z-50 inline-flex items-center gap-2 rounded-full border border-[#3A4E7A]/25 bg-[#FAF6EE]/92 px-4 py-2 text-xs font-semibold text-[#1D243D] shadow-xl backdrop-blur-md transition hover:border-[#D95B6A] hover:text-[#C44958] cursor-pointer sm:left-6 sm:top-5 dark:border-[#7E8CE0]/45 dark:bg-[#141838]/92 dark:text-[#EEF2FF] dark:hover:border-[#5CEBFF] dark:hover:text-[#5CEBFF]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Room</span>
        <kbd className="font-mono-code hidden rounded bg-[#3A4E7A]/10 px-1.5 py-0.5 text-[10px] text-[#4A587E] sm:inline dark:bg-white/10 dark:text-white/75">
          Esc
        </kbd>
      </motion.button>

      <motion.nav
        aria-label="Switch focused room object"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
      >
        <div className="flex items-center gap-1 rounded-full border border-[#3A4E7A]/25 bg-[#FAF6EE]/94 px-2 py-1.5 shadow-2xl backdrop-blur-md dark:border-[#7E8CE0]/45 dark:bg-[#141838]/92">
          <button
            type="button"
            onClick={() => cycleObject(-1)}
            aria-label="Previous object"
            title="Previous (Left Arrow)"
            className="hidden rounded-full p-1.5 text-[#4A587E] transition hover:bg-[#3A4E7A]/10 hover:text-[#1D243D] cursor-pointer sm:inline-flex dark:text-white/65 dark:hover:bg-white/10 dark:hover:text-white"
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
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#2C3F73] text-white shadow-xs dark:bg-[#5CEBFF] dark:text-[#0E122B]"
                    : "text-[#3A4A73] hover:bg-[#3A4E7A]/10 hover:text-[#1D243D] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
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
            aria-label="Next object"
            title="Next (Right Arrow)"
            className="hidden rounded-full p-1.5 text-[#4A587E] transition hover:bg-[#3A4E7A]/10 hover:text-[#1D243D] cursor-pointer sm:inline-flex dark:text-white/65 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </motion.nav>
    </>
  );
}
