import { useState } from "react";
import { Award, ChevronLeft, ChevronRight, GraduationCap, Pin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";

export function CalendarView() {
  const [index, setIndex] = useState(0);
  const milestones = portfolioData.education;
  const current = milestones[index];

  const step = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + milestones.length) % milestones.length);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/12 bg-[#FFFDF9] text-[#1E222B] shadow-2xl dark:border-white/12 dark:bg-[#1C2130] dark:text-[#F3F1EC]">
      {/* Tactile Spiral Calendar Header */}
      <div className="relative bg-[#C86D44] px-6 py-4 text-white dark:bg-[#B8842E]">
        {/* Decorative spiral wire rings */}
        <div className="mb-2 flex justify-around opacity-65" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <span key={n} className="h-3 w-1.5 rounded-full bg-[#181A20]" />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5" />
            <div>
              <div className="font-mono-code text-[11px] uppercase tracking-wider opacity-85">
                Academic Flip-Calendar · {index + 1} / {milestones.length}
              </div>
              <h2 className="text-lg font-bold">Graduation &amp; Qualifications</h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous milestone"
              className="rounded-lg bg-black/20 p-1.5 transition hover:bg-black/30 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next milestone"
              className="rounded-lg bg-black/20 p-1.5 transition hover:bg-black/30 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Body: Left Calendar Page + Right Pinned Sticky Notes */}
      <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-5 md:grid-cols-12 md:p-6">
        {/* Left: Flippable Milestone Page */}
        <div className="flex flex-col justify-between md:col-span-7">
          {/* Quick Year Tabs */}
          <div className="mb-4 flex flex-wrap gap-2">
            {milestones.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`font-mono-code rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  idx === index
                    ? "border-[#C86D44] bg-[#C86D44]/12 text-[#C86D44] dark:border-[#E8B85C] dark:bg-[#E8B85C]/15 dark:text-[#E8B85C]"
                    : "border-black/10 text-[#5B6270] hover:border-black/25 dark:border-white/10 dark:text-[#A3AAB8]"
                }`}
              >
                {m.institution.split(" ")[0]} · {m.statusBadge}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="flex-1 rounded-xl border border-black/10 bg-[#F7F3EC] p-5 dark:border-white/10 dark:bg-[#232A3C]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-code text-xs uppercase tracking-wider text-[#C86D44] dark:text-[#E8B85C]">
                    {current.period}
                  </span>
                  <h3 className="mt-1 text-xl font-bold">{current.degree}</h3>
                  <p className="text-sm font-medium text-[#5B6270] dark:text-[#A3AAB8]">
                    {current.institution} · {current.level}
                  </p>
                </div>

                {/* Circled Key Date / GPA Stamp */}
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#C86D44] bg-[#C86D44]/10 text-center dark:border-[#E8B85C] dark:bg-[#E8B85C]/15">
                  <span className="font-mono-code text-[10px] font-bold uppercase text-[#C86D44] dark:text-[#E8B85C]">
                    {current.gpa ? "GPA" : current.monthLabel}
                  </span>
                  <span className="font-mono-code text-base font-bold leading-none">
                    {current.circledDay}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#343A46] dark:text-[#D3D8E4]">
                {current.summary}
              </p>

              <div className="mt-4 border-t border-black/8 pt-4 dark:border-white/10">
                <div className="font-mono-code mb-2 text-[11px] uppercase tracking-wider text-[#5B6270] dark:text-[#A3AAB8]">
                  Key Focus &amp; Coursework
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {current.coursework.map((cw) => (
                    <span
                      key={cw}
                      className="font-mono-code rounded-md border border-black/10 bg-white/80 px-2.5 py-1 text-xs dark:border-white/10 dark:bg-[#191E2D]"
                    >
                      {cw}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Pinned Achievement Sticky Notes */}
        <div className="space-y-4 md:col-span-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5B6270] dark:text-[#A3AAB8]">
            <Award className="h-4 w-4 text-[#C86D44] dark:text-[#E8B85C]" />
            Pinned Achievements
          </div>

          {portfolioData.achievements.map((note, idx) => (
            <div
              key={note.id}
              className={`relative rounded-xl border p-4 shadow-md transition hover:rotate-0 ${
                idx % 2 === 0 ? "-rotate-1" : "rotate-1"
              } ${
                note.color === "amber"
                  ? "border-amber-400/50 bg-[#FEF3C7] text-[#3B2608] dark:border-amber-400/35 dark:bg-[#3A2F18] dark:text-[#FEF3C7]"
                  : "border-emerald-500/40 bg-[#DCFCE7] text-[#123322] dark:border-emerald-400/30 dark:bg-[#193228] dark:text-[#D1FAE5]"
              }`}
            >
              <Pin className="absolute right-3 top-3 h-3.5 w-3.5 opacity-60" />
              <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider opacity-75">
                {note.tag}
              </span>
              <h4 className="mt-1 text-sm font-bold">{note.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed opacity-90">{note.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
