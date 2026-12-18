import { useState } from "react";
import { Award, ChevronLeft, ChevronRight, GraduationCap, Pin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";

export function CalendarView() {
  const { isDark } = useScene();
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  const milestones = portfolioData.education;
  const current = milestones[index];

  const step = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + milestones.length) % milestones.length);
  };

  return (
    <div className="perspective-1600 relative h-full w-full overflow-hidden rounded-2xl border-2 border-[#161938] bg-[#242854] shadow-[0_30px_90px_rgba(0,0,0,0.72)]">
      {/* Painted Spiral Wall Calendar Close-Up */}
      <img
        src="./assets/obj-calendar.jpg"
        alt="Hand-painted spiral wall calendar hanging on bedroom wall"
        draggable={false}
        style={{
          filter: isDark ? "brightness(0.96) contrast(1.03)" : "brightness(1.06) saturate(0.9)"
        }}
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-fill md:block"
      />

      {/* Opening Cover Page Flipping Up Over the Spiral Wire Rings */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ rotateX: 0, opacity: 1 }}
          animate={{ rotateX: 168, opacity: 0 }}
          transition={{
            rotateX: { duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.22, delay: 0.62 }
          }}
          style={{
            left: "20%",
            top: "25.5%",
            width: "60%",
            height: "62%",
            transformOrigin: "top center"
          }}
          className="pointer-events-none absolute z-30 hidden rounded-b-lg border border-[#3A4E7A]/20 bg-[#FAF6EC] shadow-2xl md:flex md:items-center md:justify-center"
        >
          <span className="font-mono-code text-2xl font-extrabold tracking-[0.2em] text-[#C44958]/70">
            JAN 2027
          </span>
        </motion.div>
      )}

      {/* ---------- HEADER CONTROLS INSIDE THE PAINTED CORAL BAND (top: 14.5% -> 25%) ---------- */}
      <div className="relative flex items-center justify-between gap-2 bg-[#E06D6E] px-5 py-3 text-white md:absolute md:left-[21.5%] md:top-[15.2%] md:h-[9.8%] md:w-[57%] md:bg-transparent md:px-2 md:py-0">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-[#FFF4CC] lg:h-5 lg:w-5" />
          <div>
            <div className="font-mono-code text-[9.5px] font-bold uppercase tracking-wider text-white/90">
              Academic Calendar · Sheet {index + 1} / {milestones.length}
            </div>
            <h2 className="text-sm font-extrabold leading-tight lg:text-base">
              Graduation &amp; Qualifications
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous milestone"
            className="rounded-md bg-black/20 p-1 transition hover:bg-black/35 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next milestone"
            className="rounded-md bg-black/20 p-1 transition hover:bg-black/35 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ---------- MAIN CALENDAR SHEET (left: 21% -> 79%, top: 27% -> 87%) ---------- */}
      <div className="relative flex flex-1 flex-col overflow-y-auto bg-[#FAF6EC] p-5 text-[#1F253E] md:absolute md:left-[21.2%] md:top-[27.2%] md:h-[59.5%] md:w-[57.6%] md:bg-transparent md:p-3 lg:p-4">
        {/* Quick Milestone Tabs */}
        <div className="mb-3 flex flex-wrap gap-1.5">
          {milestones.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`font-mono-code rounded-md border px-2.5 py-1 text-[10.5px] font-bold transition cursor-pointer ${
                idx === index
                  ? "border-[#C44958] bg-[#C44958] text-white shadow-xs"
                  : "border-[#5A4C3E]/25 bg-white/70 text-[#3F4B6E] hover:border-[#C44958]"
              }`}
            >
              {m.institution.split(" ")[0]} · {m.statusBadge}
            </button>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-1 gap-3.5 md:grid-cols-12">
          {/* Left: Animated Flippable Milestone Details */}
          <div className="perspective-1200 md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: -32, y: -12 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: 28, y: 10 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "top center" }}
                className="h-full rounded-lg border border-[#7E6B58]/22 bg-[#FFFDF8]/85 p-3.5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#C44958]">
                      {current.period}
                    </span>
                    <h3 className="mt-0.5 text-base font-extrabold text-[#1A2138]">
                      {current.degree}
                    </h3>
                    <p className="text-xs font-semibold text-[#4E5A7B]">
                      {current.institution} · {current.level}
                    </p>
                  </div>

                  {/* Hand-Circled Red Ink Date / GPA Stamp */}
                  <div className="flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#C44958] bg-[#C44958]/10 text-center">
                    <span className="font-mono-code text-[8.5px] font-bold uppercase text-[#C44958]">
                      {current.gpa ? "GPA" : current.monthLabel}
                    </span>
                    <span className="font-mono-code text-sm font-extrabold leading-none text-[#1A2138]">
                      {current.circledDay}
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#2C3552]">
                  {current.summary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1 border-t border-[#7E6B58]/18 pt-2.5">
                  {current.coursework.map((cw) => (
                    <span
                      key={cw}
                      className="font-mono-code rounded bg-[#EFE7D8] px-2 py-0.5 text-[10px] font-medium text-[#242F52]"
                    >
                      {cw}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Pinned Sticky Notes */}
          <div className="space-y-2.5 md:col-span-5">
            <div className="flex items-center gap-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#556080]">
              <Award className="h-3.5 w-3.5 text-[#C44958]" />
              Pinned Achievements
            </div>

            {portfolioData.achievements.map((note, idx) => (
              <div
                key={note.id}
                className={`relative rounded-md border p-2.5 shadow-sm transition hover:rotate-0 ${
                  idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                } ${
                  note.color === "amber"
                    ? "border-[#E0BC5E] bg-[#FEF2BD] text-[#3B2A0A]"
                    : "border-[#7FC4B0] bg-[#DDF6ED] text-[#14362C]"
                }`}
              >
                <Pin className="absolute right-2 top-2 h-3 w-3 opacity-60" />
                <span className="font-mono-code text-[9px] font-bold uppercase opacity-75">
                  {note.tag}
                </span>
                <h4 className="mt-0.5 text-xs font-extrabold">{note.title}</h4>
                <p className="mt-1 text-[10.5px] leading-snug opacity-90">{note.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
