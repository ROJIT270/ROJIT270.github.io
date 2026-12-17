import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Mail,
  Moon,
  Sun,
  User,
  Volume2,
  VolumeX
} from "lucide-react";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";
import type { DeskObjectId } from "../../types/portfolio";

interface TopBarProps {
  liveTime: string;
}

const QUICK_LINKS: { id: DeskObjectId; label: string; icon: typeof User }[] = [
  { id: "photoFrame", label: "About Me (Photo Frame)", icon: User },
  { id: "laptop", label: "Projects (Laptop)", icon: Briefcase },
  { id: "calendar", label: "Education & GPAs (Calendar)", icon: GraduationCap },
  { id: "notebook", label: "Experience & CV (Notebook)", icon: FileText },
  { id: "bookshelf", label: "Skills & Stack (Bookshelf)", icon: BookOpen },
  { id: "contact", label: "Contact (Postcard)", icon: Mail }
];

export function TopBar({ liveTime }: TopBarProps) {
  const {
    isDark,
    showLabels,
    transitionTheme,
    toggleLabels,
    openObject,
    ambientSound,
    cycleAmbientSound
  } = useScene();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <header className="relative z-30 mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
      {/* Brand + Kathmandu Live Time */}
      <div className="flex items-center gap-3">
        <div className="font-mono-code flex h-9 w-9 items-center justify-center rounded-xl border border-[#C86D44]/40 bg-[#FFFDF9] text-sm font-bold text-[#C86D44] shadow-xs dark:border-[#E8B85C]/40 dark:bg-[#1C2130] dark:text-[#E8B85C]">
          {portfolioData.profile.shortMark}
        </div>
        <div>
          <h1 className="text-base font-bold leading-tight tracking-tight">
            {portfolioData.profile.name}
          </h1>
          <p className="font-mono-code flex items-center gap-1.5 text-[11px] text-[#5B6270] dark:text-[#9FA8BE]">
            <span>{portfolioData.profile.location}</span>
            <span aria-hidden="true">&middot;</span>
            <Clock className="h-3 w-3" />
            <span>{liveTime}</span>
          </p>
        </div>
      </div>

      {/* Discreet Utility & Recruiter Fast-Track Controls */}
      <div className="flex items-center gap-2">
        {/* Object Labels Toggle (Desktop / Tablet) */}
        <button
          type="button"
          onClick={toggleLabels}
          aria-pressed={showLabels}
          title="Toggle floating object labels on the desk"
          className="hidden items-center gap-1.5 rounded-full border border-black/10 bg-[#FFFDF9]/85 px-3 py-1.5 text-xs font-medium text-[#1E222B] transition hover:border-[#C86D44] cursor-pointer sm:inline-flex dark:border-white/12 dark:bg-[#1C2130]/90 dark:text-[#EEF0F6] dark:hover:border-[#E8B85C]"
        >
          {showLabels ? (
            <Eye className="h-3.5 w-3.5 text-[#C86D44] dark:text-[#E8B85C]" />
          ) : (
            <EyeOff className="h-3.5 w-3.5 opacity-60" />
          )}
          <span>Labels: {showLabels ? "On" : "Off"}</span>
        </button>

        {/* Ambient Audio Quick Indicator */}
        <button
          type="button"
          onClick={cycleAmbientSound}
          title="Toggle ambient room audio (Off / Lo-Fi / Rain)"
          aria-label={`Ambient sound: ${ambientSound}. Click to cycle.`}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FFFDF9]/85 px-3 py-1.5 text-xs font-medium text-[#1E222B] transition hover:border-[#C86D44] cursor-pointer dark:border-white/12 dark:bg-[#1C2130]/90 dark:text-[#EEF0F6] dark:hover:border-[#E8B85C]"
        >
          {ambientSound === "off" ? (
            <VolumeX className="h-3.5 w-3.5 opacity-60" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#C86D44] dark:text-[#E8B85C]" />
          )}
          <span className="hidden capitalize sm:inline">{ambientSound}</span>
        </button>

        {/* Accessible Sun/Moon mirror button */}
        <button
          type="button"
          onClick={() => transitionTheme()}
          aria-label={`Switch to ${isDark ? "Day" : "Night"} sky`}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FFFDF9]/85 px-3 py-1.5 text-xs font-medium text-[#1E222B] transition hover:border-[#C86D44] cursor-pointer dark:border-white/12 dark:bg-[#1C2130]/90 dark:text-[#EEF0F6] dark:hover:border-[#E8B85C]"
        >
          {isDark ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[#E8B85C]" />
              <span className="hidden sm:inline">Day</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[#C86D44]" />
              <span className="hidden sm:inline">Night</span>
            </>
          )}
        </button>

        {/* Recruiter Fast-Track Menu */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C86D44] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:brightness-110 cursor-pointer dark:bg-[#E8B85C] dark:text-[#151822]"
          >
            <span>Quick Links</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-64 rounded-xl border border-black/10 bg-[#FFFDF9] p-1.5 shadow-2xl dark:border-white/12 dark:bg-[#1B202E]"
            >
              {QUICK_LINKS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    openObject(id);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#1E222B] transition hover:bg-black/5 cursor-pointer dark:text-[#EEF0F6] dark:hover:bg-white/10"
                >
                  <Icon className="h-3.5 w-3.5 text-[#C86D44] dark:text-[#E8B85C]" />
                  <span>{label}</span>
                </button>
              ))}

              <div className="my-1 border-t border-black/8 dark:border-white/10" />

              <a
                href={portfolioData.profile.resumePath}
                download={portfolioData.profile.resumeFileName}
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#C86D44] transition hover:bg-[#C86D44]/10 dark:text-[#E8B85C] dark:hover:bg-[#E8B85C]/10"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
