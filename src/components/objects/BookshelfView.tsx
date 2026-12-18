import { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";

export function BookshelfView() {
  const { isDark, highlightSkillAndOpenLaptop } = useScene();
  const [selectedBookId, setSelectedBookId] = useState(portfolioData.bookshelf[0].id);

  const selectedBook =
    portfolioData.bookshelf.find((b) => b.id === selectedBookId) ?? portfolioData.bookshelf[0];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-[#161938] bg-[#212554] shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
      {/* Painted Floating Wooden Shelf (Visible on BOTH Mobile & PC) */}
      <img
        src="./assets/obj-bookshelf.jpg"
        alt="Hand-painted floating wooden wall shelf with succulent and bookends"
        draggable={false}
        style={{
          filter: isDark ? "brightness(0.95) contrast(1.03)" : "brightness(1.1) saturate(0.88)"
        }}
        className="pointer-events-none absolute inset-0 h-full w-full object-fill"
      />

      {/* Wall Header */}
      <div className="absolute inset-x-[8%] top-[5%] z-10 flex items-center justify-between gap-2">
        <div>
          <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5CEBFF]">
            <BookOpen className="h-3.5 w-3.5" />
            Interactive Wall Shelf
          </span>
          <h2 className="text-base font-extrabold text-white drop-shadow-xs lg:text-xl">
            Skills &amp; Tech Stack
          </h2>
        </div>
        <p className="max-w-[240px] text-right text-[10.5px] text-[#DCE5FC]/85">
          Pull any book off the shelf, then tap a skill to filter Monitor projects.
        </p>
      </div>

      {/* Main Stage Resting Directly on the Painted Wooden Shelf Plank */}
      <div className="absolute left-[22.5%] top-[18%] flex h-[60%] w-[57.5%] flex-row items-end gap-4">
        {/* Physical Embossed Book Spines Standing on the Painted Wood */}
        <div className="flex h-full items-end justify-center gap-2 pb-0.5">
          {portfolioData.bookshelf.map((book) => {
            const isSelected = book.id === selectedBook.id;
            return (
              <motion.button
                key={book.id}
                type="button"
                onClick={() => setSelectedBookId(book.id)}
                animate={{
                  y: isSelected ? -20 : 0,
                  rotateZ: isSelected ? -3 : 0,
                  scale: isSelected ? 1.05 : 1
                }}
                whileHover={{ y: isSelected ? -22 : -10 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                style={{ backgroundColor: book.spineColor }}
                className={`relative flex h-[76%] max-h-52 min-h-36 w-10 flex-col items-center justify-between overflow-hidden rounded-t-sm border-2 px-1 py-2 text-white shadow-[0_12px_24px_rgba(0,0,0,0.55)] cursor-pointer lg:w-12 ${
                  isSelected
                    ? "border-[#5CEBFF] ring-2 ring-[#5CEBFF]/50"
                    : "border-[#12142E]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="book-spine-crease pointer-events-none absolute inset-0"
                />
                <span
                  className="relative z-10 h-1.5 w-6 rounded-full"
                  style={{ backgroundColor: book.accentColor }}
                />
                <span className="font-mono-code relative z-10 [writing-mode:vertical-rl] rotate-180 text-[9.5px] font-extrabold tracking-widest drop-shadow-xs lg:text-[10px]">
                  {book.spineTitle}
                </span>
                <span
                  className="relative z-10 h-1.5 w-6 rounded-full opacity-75"
                  style={{ backgroundColor: book.accentColor }}
                />
              </motion.button>
            );
          })}
        </div>

        {/* Pulled-Out Book Open Page Panel */}
        <div className="flex h-full flex-1 items-center overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedBook.id}
              initial={{ opacity: 0, rotateY: -22, x: -16 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: 16, x: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
              className="w-full rounded-xl border-2 border-[#161938] bg-[#FAF5EA]/95 p-3.5 text-[#1A2138] shadow-2xl backdrop-blur-sm"
            >
              <span
                className="font-mono-code inline-block rounded px-2 py-0.5 text-[9px] font-bold uppercase text-white"
                style={{ backgroundColor: selectedBook.spineColor }}
              >
                {selectedBook.spineTitle}
              </span>
              <h3 className="mt-1 text-sm font-extrabold lg:text-base">{selectedBook.category}</h3>
              <p className="mt-0.5 text-[10.5px] leading-snug text-[#4B587A]">
                {selectedBook.description}
              </p>

              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                {selectedBook.skills.map((skill) => (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => highlightSkillAndOpenLaptop(skill.filterKeyword)}
                    className="group flex items-center justify-between rounded-md border border-[#7E6B58]/25 bg-white/85 px-2 py-1.5 text-left transition hover:-translate-y-0.5 hover:border-[#C44958] hover:bg-[#FFF5F6] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-bold text-[#1A2138] group-hover:text-[#C44958]">
                        {skill.name}
                      </div>
                      <div className="font-mono-code truncate text-[9px] text-[#556080]">
                        {skill.level}
                      </div>
                    </div>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-[#556080] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C44958]" />
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
