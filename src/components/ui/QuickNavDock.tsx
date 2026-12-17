import { Briefcase, GraduationCap, Mail, User, Wrench } from "lucide-react";
import type { SectionId } from "../../types/portfolio";

interface QuickNavDockProps {
  activeSection: SectionId | null;
  onSelect: (section: SectionId) => void;
}

const NAV_ITEMS: {
  id: SectionId;
  label: string;
  objectHint: string;
  icon: typeof User;
}[] = [
  { id: "about", label: "About", objectHint: "Frame", icon: User },
  { id: "projects", label: "Projects", objectHint: "Monitor", icon: Briefcase },
  { id: "education", label: "Education", objectHint: "Calendar", icon: GraduationCap },
  { id: "skills", label: "Skills & CV", objectHint: "Notebook", icon: Wrench },
  { id: "contact", label: "Contact", objectHint: "Envelope", icon: Mail }
];

export function QuickNavDock({ activeSection, onSelect }: QuickNavDockProps) {
  return (
    <nav
      aria-label="Quick section navigation"
      className="mx-auto mt-4 w-full max-w-[1080px] px-4 pb-6 sm:px-6"
    >
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-black/10 bg-[#FFFDF9]/90 p-2 shadow-lg backdrop-blur-md sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2 dark:border-white/10 dark:bg-[#1F232C]/90">
        {NAV_ITEMS.map(({ id, label, objectHint, icon: Icon }) => {
          const active = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer sm:py-2 ${
                active
                  ? "bg-[#C86D44] text-white shadow-sm dark:bg-[#E8B85C] dark:text-[#181A20]"
                  : "text-[#1E222B] hover:bg-black/5 dark:text-[#F3F1EC] dark:hover:bg-white/8"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
              <span
                className={`font-mono-code hidden text-[10px] font-normal md:inline ${
                  active ? "opacity-80" : "opacity-50"
                }`}
              >
                ({objectHint})
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
