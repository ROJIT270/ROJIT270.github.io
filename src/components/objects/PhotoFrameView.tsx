import { useState } from "react";
import { ChevronLeft, ChevronRight, Code2, Dumbbell, RotateCw } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";

export function PhotoFrameView() {
  const { isDark } = useScene();
  const prefersReduced = useReducedMotion();
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const cards = portfolioData.polaroids;
  const active = cards[cardIdx];

  const shuffle = (dir: 1 | -1) => {
    setFlipped(false);
    setCardIdx((prev) => (prev + dir + cards.length) % cards.length);
  };

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateZ: -4, y: -26, scale: 0.9 }}
      animate={{ opacity: 1, rotateZ: 0, y: 0, scale: 1 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "top center" }}
      className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-[#161938] bg-[#1E224A] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
    >
      {/* Painted Walnut Gallery Frame on Bedroom Wall */}
      <img
        src="./assets/obj-frame.jpg"
        alt="Hand-painted walnut wooden gallery picture frame on bedroom wall"
        draggable={false}
        style={{
          filter: isDark ? "brightness(0.96) contrast(1.03)" : "brightness(1.08) saturate(0.88)"
        }}
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-fill md:block"
      />

      {/* ---------- INTERACTIVE CONTENT INSIDE THE RECESSED TWILIGHT CANVAS (left: 26.8% -> 73.2%, top: 22.2% -> 78%) ---------- */}
      <div className="relative flex h-full flex-col justify-between overflow-y-auto bg-[#232752] p-5 text-[#F1F5FF] md:absolute md:left-[27.2%] md:top-[22.6%] md:h-[55%] md:w-[45.6%] md:bg-transparent md:p-3 lg:p-4">
        {/* Compact Top Bar */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <div>
            <span className="font-mono-code text-[9.5px] font-bold uppercase tracking-wider text-[#5CEBFF]">
              Snapshot {cardIdx + 1} / {cards.length}
            </span>
            <h2 className="text-sm font-extrabold leading-tight text-white lg:text-base">
              About {portfolioData.profile.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="inline-flex items-center gap-1 rounded-full border border-[#7E8CE0]/45 bg-[#121638]/80 px-2.5 py-1 text-[10.5px] font-semibold text-[#EEF2FF] transition hover:border-[#5CEBFF] cursor-pointer"
          >
            <RotateCw className="h-3 w-3" />
            {flipped ? "Front" : "Flip"}
          </button>
        </div>

        {/* Split Layout inside Frame: Flippable 3D Polaroid + Bio */}
        <div className="grid flex-1 grid-cols-1 items-center gap-3 md:grid-cols-12">
          {/* 3D Flippable Polaroid */}
          <div className="perspective-1200 flex flex-col items-center md:col-span-5">
            <div
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Polaroid card: ${active.caption}. Click to flip.`}
              className={`preserve-3d relative aspect-[4/4.5] w-full max-w-[200px] cursor-pointer transition-transform duration-700 ${
                flipped ? "rotate-y-180" : ""
              }`}
            >
              {/* FRONT */}
              <div className="backface-hidden absolute inset-0 flex flex-col rounded-xs bg-[#FAF6EE] p-2 pb-3 text-[#1A2138] shadow-xl">
                <div className="relative flex-1 overflow-hidden rounded-xs bg-[#181D3D]">
                  {active.variant === "portrait" && !imgFailed ? (
                    <img
                      src={portfolioData.profile.portraitPath}
                      alt={`Portrait of ${portfolioData.profile.name}`}
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : active.variant === "linux" ? (
                    <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#141A3B] to-[#263B6B] p-3 text-center text-white">
                      <Code2 className="h-8 w-8 text-[#5CEBFF]" />
                      <span className="font-mono-code text-[9.5px] text-[#FFE08A]">
                        cachyos ~ $ zed
                      </span>
                    </div>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2B1F47] to-[#6B2D5C] p-3 text-center text-white">
                      <Dumbbell className="h-8 w-8 text-[#FF79A8]" />
                      <span className="font-mono-code text-[9.5px] text-[#FFE08A]">
                        3rd · Hackathon 3.0
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-1.5 flex items-baseline justify-between gap-1">
                  <span className="truncate text-[10.5px] font-bold">{active.caption}</span>
                  <span className="font-mono-code text-[9px] text-[#5B6482]">
                    {active.dateLabel}
                  </span>
                </div>
              </div>

              {/* BACK */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-xs bg-[#FAF4E8] p-3 text-[#1A2138] shadow-xl">
                <div>
                  <span className="font-mono-code text-[9px] font-bold uppercase text-[#C44958]">
                    Note
                  </span>
                  <h3 className="mt-0.5 text-xs font-extrabold">{active.backTitle}</h3>
                  <p className="mt-1.5 text-[10px] leading-snug text-[#2E3754]">
                    {active.backText}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {active.tags.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="font-mono-code rounded bg-[#EAE0CE] px-1.5 py-0.5 text-[8.5px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Shuffle Buttons */}
            <div className="mt-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => shuffle(-1)}
                aria-label="Previous snapshot"
                className="rounded border border-white/20 bg-[#121638]/75 p-1 text-white/85 hover:border-[#5CEBFF] cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => shuffle(1)}
                aria-label="Next snapshot"
                className="rounded border border-white/20 bg-[#121638]/75 p-1 text-white/85 hover:border-[#5CEBFF] cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Bio & Principles */}
          <div className="space-y-2 overflow-y-auto pr-1 text-[11px] leading-snug text-[#D6E0FA] md:col-span-7">
            {portfolioData.profile.bioParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div className="rounded-lg border border-white/15 bg-[#121638]/65 p-2.5">
              <div className="font-mono-code mb-1 text-[9.5px] font-bold uppercase tracking-wider text-[#5CEBFF]">
                Core Principles
              </div>
              <ul className="space-y-1 text-[10.5px]">
                {portfolioData.profile.values.map((v, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FF79A8]" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
