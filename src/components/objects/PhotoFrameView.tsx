import { useState } from "react";
import { ChevronLeft, ChevronRight, Code2, Dumbbell, RotateCw } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";

export function PhotoFrameView() {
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
    <div className="flex h-full flex-col justify-between overflow-y-auto rounded-2xl border-8 border-[#5C422E] bg-[#F5EFE6] p-5 text-[#1E222B] shadow-2xl sm:p-7 dark:border-[#30394E] dark:bg-[#191E2B] dark:text-[#F3F1EC]">
      {/* Top Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#C86D44] dark:text-[#E8B85C]">
            Polaroid Stack · {cardIdx + 1} / {cards.length}
          </span>
          <h2 className="text-xl font-bold">About {portfolioData.profile.name}</h2>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold transition hover:border-[#C86D44] cursor-pointer dark:border-white/15 dark:bg-[#232A3C] dark:hover:border-[#E8B85C]"
        >
          <RotateCw className="h-3.5 w-3.5" />
          {flipped ? "Show Photo Front" : "Flip for Bio & Facts"}
        </button>
      </div>

      {/* Main Content: Interactive 3D Flippable Polaroid + Quick Facts */}
      <div className="grid flex-1 grid-cols-1 items-center gap-6 md:grid-cols-12">
        {/* 3D Flippable Polaroid */}
        <div className="perspective-1200 md:col-span-6">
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
            aria-label={`Polaroid card: ${active.caption}. Click to flip for notes on the back.`}
            className={`preserve-3d relative mx-auto aspect-[4/4.6] w-full max-w-[320px] cursor-pointer transition-transform duration-700 ${
              flipped ? "rotate-y-180" : ""
            }`}
          >
            {/* FRONT SIDE: Real Portrait revealed on zoom! */}
            <div className="backface-hidden absolute inset-0 flex flex-col rounded-md border border-black/10 bg-[#FFFDF9] p-3.5 pb-5 shadow-xl dark:border-white/15 dark:bg-[#242B3D]">
              <div className="relative flex-1 overflow-hidden rounded-xs bg-[#222838]">
                {active.variant === "portrait" && !imgFailed ? (
                  <img
                    src={portfolioData.profile.portraitPath}
                    alt={`Portrait of ${portfolioData.profile.name}`}
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : active.variant === "linux" ? (
                  <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#161B2A] to-[#26364D] p-6 text-center text-[#EEF2FA]">
                    <Code2 className="h-12 w-12 text-[#E8B85C]" />
                    <span className="font-mono-code text-xs text-[#86C4A8]">
                      arch@hyprland ~ $ zed .
                    </span>
                    <p className="text-xs text-white/75">
                      Lightweight workflows, clean configs &amp; fast builds.
                    </p>
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#2E2220] to-[#4A3224] p-6 text-center text-[#F5EFE6]">
                    <Dumbbell className="h-12 w-12 text-[#E8B85C]" />
                    <span className="font-mono-code text-xs uppercase tracking-wider text-[#FDE68A]">
                      3rd Place · IIMS Hackathon 3.0
                    </span>
                    <p className="text-xs text-white/80">
                      48-hour sprints, computer vision &amp; boxing discipline.
                    </p>
                  </div>
                )}

                <span className="font-mono-code absolute right-2 top-2 rounded bg-black/55 px-2 py-0.5 text-[10px] text-white backdrop-blur-xs">
                  Click to flip
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold">{active.caption}</span>
                <span className="font-mono-code text-[10px] text-[#5B6270] dark:text-[#A3AAB8]">
                  {active.dateLabel}
                </span>
              </div>
            </div>

            {/* BACK SIDE: Handwritten-style Notes */}
            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-md border border-black/10 bg-[#FCF9F2] p-5 shadow-xl dark:border-white/15 dark:bg-[#232A3C]">
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#C86D44] dark:text-[#E8B85C]">
                  Back of Snapshot
                </span>
                <h3 className="mt-1 text-lg font-bold">{active.backTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#343A46] dark:text-[#D1D6E2]">
                  {active.backText}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-black/8 pt-3 dark:border-white/10">
                {active.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono-code rounded bg-black/5 px-2 py-0.5 text-[11px] dark:bg-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Shuffle Controls */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => shuffle(-1)}
              aria-label="Previous snapshot"
              className="inline-flex items-center gap-1 rounded-lg border border-black/12 px-3 py-1.5 text-xs font-medium hover:bg-black/5 cursor-pointer dark:border-white/12 dark:hover:bg-white/10"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <button
              type="button"
              onClick={() => shuffle(1)}
              aria-label="Next snapshot"
              className="inline-flex items-center gap-1 rounded-lg border border-black/12 px-3 py-1.5 text-xs font-medium hover:bg-black/5 cursor-pointer dark:border-white/12 dark:hover:bg-white/10"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Bio Summary, Core Values & Quick Facts */}
        <div className="space-y-4 md:col-span-6">
          <div className="space-y-2.5 text-sm leading-relaxed text-[#343A46] dark:text-[#D1D6E2]">
            {portfolioData.profile.bioParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="rounded-xl border border-black/8 bg-white/75 p-4 dark:border-white/10 dark:bg-[#232A3C]">
            <div className="font-mono-code mb-2 text-[11px] uppercase tracking-wider text-[#C86D44] dark:text-[#E8B85C]">
              Core Principles
            </div>
            <ul className="space-y-1.5 text-xs">
              {portfolioData.profile.values.map((v, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4E7A66] dark:bg-[#6FA88E]" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {portfolioData.profile.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-lg border border-black/8 bg-white/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-[#232A3C]/80"
              >
                <div className="font-mono-code text-[10px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
                  {fact.label}
                </div>
                <div className="mt-0.5 text-xs font-semibold">{fact.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
