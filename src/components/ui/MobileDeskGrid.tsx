import {
  BookOpen,
  Briefcase,
  FileText,
  GraduationCap,
  LampDesk,
  Mail,
  User
} from "lucide-react";
import { useScene } from "../../context/SceneContext";
import type { DeskObjectId } from "../../types/portfolio";

const CARDS: { id: DeskObjectId; title: string; prop: string; icon: typeof User }[] = [
  { id: "laptop", title: "Projects & Terminal", prop: "Monitor", icon: Briefcase },
  { id: "photoFrame", title: "About Me & Portrait", prop: "Frame", icon: User },
  { id: "calendar", title: "Education & GPAs", prop: "Calendar", icon: GraduationCap },
  { id: "bookshelf", title: "Skills & Tech Stack", prop: "Bookshelf", icon: BookOpen },
  { id: "notebook", title: "Experience & Resume", prop: "Notebook", icon: FileText },
  { id: "contact", title: "Contact Postcard", prop: "Postcard", icon: Mail }
];

export function MobileDeskGrid() {
  const { isDark, openObject, lampOn, toggleLamp } = useScene();

  return (
    <section aria-label="Room objects" className="mx-auto mt-4 w-full px-3 pb-6 md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        {CARDS.map(({ id, title, prop, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => openObject(id)}
            className="flex flex-col items-start gap-1.5 rounded-xl border border-[#232B52]/15 bg-[#F7FAFF]/90 p-3.5 text-left shadow-xs transition active:scale-[0.98] cursor-pointer dark:border-[#6B7AD6]/25 dark:bg-[#171C3D]/90"
          >
            <div className="flex w-full items-center justify-between">
              <Icon className="h-4 w-4 text-[#FF6B7A] dark:text-[#5CEBFF]" />
              <span className="font-mono-code text-[10px] text-[#4C5880] dark:text-[#9FAAD8]">
                {prop}
              </span>
            </div>
            <span className="text-xs font-semibold">{title}</span>
          </button>
        ))}
      </div>

      {/* Night-only lamp toggle */}
      {isDark && (
        <button
          type="button"
          onClick={toggleLamp}
          className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#6B7AD6]/30 bg-[#171C3D]/90 py-2.5 text-xs font-medium text-[#EEF2FF] cursor-pointer"
        >
          <LampDesk className="h-4 w-4 text-[#5CEBFF]" />
          Floor Lamp: {lampOn ? "On" : "Off"}
        </button>
      )}
    </section>
  );
}
