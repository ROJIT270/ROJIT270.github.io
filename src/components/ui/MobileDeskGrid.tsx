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
  { id: "laptop", title: "Projects & Terminal", prop: "Laptop", icon: Briefcase },
  { id: "photoFrame", title: "About Me & Portrait", prop: "Photo Frame", icon: User },
  { id: "calendar", title: "Education & GPAs", prop: "Calendar", icon: GraduationCap },
  { id: "bookshelf", title: "Skills & Tech Stack", prop: "Bookshelf", icon: BookOpen },
  { id: "notebook", title: "Experience & Resume", prop: "Notebook", icon: FileText },
  { id: "contact", title: "Contact Postcard", prop: "Postcard", icon: Mail }
];

export function MobileDeskGrid() {
  const { openObject, lampOn, toggleLamp } = useScene();

  return (
    <section aria-label="Desk objects" className="mx-auto mt-4 w-full max-w-[1120px] md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        {CARDS.map(({ id, title, prop, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => openObject(id)}
            className="flex flex-col items-start gap-1.5 rounded-xl border border-black/10 bg-[#FFFDF9]/90 p-3.5 text-left shadow-xs transition active:scale-[0.98] cursor-pointer dark:border-white/10 dark:bg-[#1B2030]/90"
          >
            <div className="flex w-full items-center justify-between">
              <Icon className="h-4 w-4 text-[#C86D44] dark:text-[#E8B85C]" />
              <span className="font-mono-code text-[10px] text-[#5B6270] dark:text-[#9FA8BE]">
                {prop}
              </span>
            </div>
            <span className="text-xs font-semibold">{title}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={toggleLamp}
        className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 bg-[#FFFDF9]/85 py-2.5 text-xs font-medium cursor-pointer dark:border-white/10 dark:bg-[#1B2030]/85"
      >
        <LampDesk className="h-4 w-4 text-[#C86D44] dark:text-[#E8B85C]" />
        Desk Lamp: {lampOn ? "On" : "Off"}
      </button>
    </section>
  );
}
