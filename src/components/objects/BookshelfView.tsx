import { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";

export function BookshelfView() {
  const { highlightSkillAndOpenLaptop } = useScene();
  const [selectedBookId, setSelectedBookId] = useState(portfolioData.bookshelf[0].id);

  const selectedBook =
    portfolioData.bookshelf.find((b) => b.id === selectedBookId) ?? portfolioData.bookshelf[0];

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border-4 border-[#6B4E37] bg-[#F5EFE6] text-[#1E222B] shadow-2xl dark:border-[#343E57] dark:bg-[#191E2C] dark:text-[#F3F1EC]">
      {/* Shelf Header */}
      <div className="border-b border-black/10 bg-[#EADFD0] px-6 py-4 dark:border-white/10 dark:bg-[#22293B]">
        <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#C86D44] dark:text-[#E8B85C]">
          <BookOpen className="h-4 w-4" />
          Interactive Reference Shelf
        </div>
        <h2 className="mt-0.5 text-xl font-bold">Skills &amp; Tech Stack</h2>
        <p className="text-xs text-[#5B6270] dark:text-[#A3AAB8]">
          Pick a book spine to inspect tools, or click any skill to jump directly to matching Laptop projects.
        </p>
      </div>

      {/* Main Layout: Book Spines + Pulled-Out Book Details */}
      <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 md:grid-cols-12">
        {/* Left: Interactive Vertical Book Spines resting on wooden plank */}
        <div className="flex flex-col justify-end md:col-span-5">
          <div className="flex items-end justify-center gap-3 px-2 pt-4">
            {portfolioData.bookshelf.map((book) => {
              const isSelected = book.id === selectedBook.id;
              return (
                <motion.button
                  key={book.id}
                  type="button"
                  onClick={() => setSelectedBookId(book.id)}
                  animate={{ y: isSelected ? -18 : 0, scale: isSelected ? 1.04 : 1 }}
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  style={{ backgroundColor: book.spineColor }}
                  className={`relative flex h-56 w-14 flex-col items-center justify-between rounded-t-md border-2 px-1 py-3 text-white shadow-lg cursor-pointer ${
                    isSelected ? "border-[#E8B85C]" : "border-white/15"
                  }`}
                >
                  <span
                    className="h-1.5 w-8 rounded-full"
                    style={{ backgroundColor: book.accentColor }}
                  />
                  <span className="font-mono-code [writing-mode:vertical-rl] rotate-180 text-[11px] font-bold tracking-widest">
                    {book.spineTitle}
                  </span>
                  <span
                    className="h-1.5 w-8 rounded-full opacity-70"
                    style={{ backgroundColor: book.accentColor }}
                  />
                </motion.button>
              );
            })}
          </div>
          {/* Wooden shelf ledge */}
          <div className="h-4 w-full rounded-sm bg-[#8F6B4A] shadow-md dark:bg-[#2F374C]" />
        </div>

        {/* Right: Pulled Book Contents + Direct Cross-Links to Laptop */}
        <div className="flex flex-col justify-center md:col-span-7">
          <motion.div
            key={selectedBook.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.22 }}
            className="rounded-xl border border-black/10 bg-white/85 p-5 shadow-md dark:border-white/10 dark:bg-[#22293B]"
          >
            <span
              className="font-mono-code inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase text-white"
              style={{ backgroundColor: selectedBook.spineColor }}
            >
              {selectedBook.spineTitle}
            </span>
            <h3 className="mt-2 text-lg font-bold">{selectedBook.category}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#5B6270] dark:text-[#A3AAB8]">
              {selectedBook.description}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {selectedBook.skills.map((skill) => (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => highlightSkillAndOpenLaptop(skill.filterKeyword)}
                  className="group flex items-center justify-between rounded-lg border border-black/10 bg-[#F7F3EC] px-3 py-2.5 text-left transition hover:border-[#C86D44] hover:bg-[#C86D44]/8 cursor-pointer dark:border-white/10 dark:bg-[#181D2B] dark:hover:border-[#E8B85C] dark:hover:bg-[#E8B85C]/10"
                >
                  <div>
                    <div className="text-xs font-semibold group-hover:text-[#C86D44] dark:group-hover:text-[#E8B85C]">
                      {skill.name}
                    </div>
                    <div className="font-mono-code text-[10px] text-[#5B6270] dark:text-[#A3AAB8]">
                      {skill.level}
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#5B6270] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C86D44] dark:text-[#A3AAB8] dark:group-hover:text-[#E8B85C]" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
