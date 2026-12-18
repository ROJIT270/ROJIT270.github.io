import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  Terminal as TerminalIcon,
  X
} from "lucide-react";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";
import type { ProjectCategory, ProjectItem } from "../../types/portfolio";

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI & CV" },
  { id: "cloud", label: "Cloud & CRM" },
  { id: "data", label: "Data" },
  { id: "iot", label: "IoT" }
];

interface TermLine {
  type: "cmd" | "out";
  text: string;
}

export function LaptopView() {
  const { isDark, highlightedSkill, setHighlightedSkill } = useScene();
  const prefersReduced = useReducedMotion();

  const [activeTab, setActiveTab] = useState<"projects" | "terminal">("projects");
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [termInput, setTermInput] = useState("");
  const [history, setHistory] = useState<TermLine[]>([
    { type: "out", text: "RojitOS v2.6 — Type 'help' to inspect commands." }
  ]);

  const filteredProjects = useMemo(() => {
    const skillNeedle = highlightedSkill?.toLowerCase().trim() ?? "";
    return portfolioData.projects.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!skillNeedle) return true;
      return [p.title, p.subtitle, p.summary, p.categoryLabel, ...p.tags, ...p.bullets]
        .join(" ")
        .toLowerCase()
        .includes(skillNeedle);
    });
  }, [category, highlightedSkill]);

  const runCommand = (e: FormEvent) => {
    e.preventDefault();
    const raw = termInput.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    setTermInput("");

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    let response = `Command not found: '${raw}'. Try 'help'.`;
    if (cmd === "help") {
      response = "Available commands: whoami | projects | skills | education | contact | clear";
    } else if (cmd === "whoami") {
      response = `${portfolioData.profile.name} — CS Undergrad at IIMS College (Graduating Jan 2027) | DAAI Fellow 2026 | Kathmandu, NP`;
    } else if (cmd === "projects") {
      response = portfolioData.projects.map((p, i) => `${i + 1}. ${p.title} (${p.metric})`).join("\n");
    } else if (cmd === "skills") {
      response = portfolioData.bookshelf
        .map((b) => `${b.category}: ${b.skills.map((s) => s.name).join(", ")}`)
        .join("\n");
    } else if (cmd === "education") {
      response = portfolioData.education
        .map((ed) => `${ed.degree} — ${ed.institution} (${ed.statusBadge})`)
        .join("\n");
    } else if (cmd === "contact") {
      response = `Email: ${portfolioData.contact.email} | Phone: ${portfolioData.contact.phone} | GitHub: github.com/${portfolioData.profile.githubHandle}`;
    }

    setHistory((prev) => [...prev, { type: "cmd", text: raw }, { type: "out", text: response }]);
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-[#161938] bg-[#10132A] shadow-[0_30px_90px_rgba(0,0,0,0.78)]">
      {/* Painted Anime Monitor Close-Up on Wooden Desk */}
      <img
        src="./assets/obj-monitor.jpg"
        alt="Hand-painted anime desktop computer monitor on wooden desk"
        draggable={false}
        style={{
          filter: isDark ? "brightness(0.98)" : "brightness(1.08) saturate(0.92)"
        }}
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-fill md:block"
      />

      {/* ---------- EMBEDDED OS SCREEN INSIDE THE EXACT PAINTED MONITOR BEZEL (left: 10.2% -> 89.8%, top: 10.4% -> 80%) ---------- */}
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scaleY: 0.04, scaleX: 0.65 }}
        animate={{ opacity: 1, scaleY: 1, scaleX: 1 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-full flex-col overflow-hidden bg-[#EEF3FB] text-[#1A2240] md:absolute md:left-[10.2%] md:top-[10.4%] md:h-[69.6%] md:w-[79.6%] md:rounded-[4px] dark:bg-[#0F1330]/96 dark:text-[#EEF2FF]"
      >
        {/* Power-On Horizontal Scan Sheen */}
        <div
          aria-hidden="true"
          className="animate-monitor-wake pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-transparent via-[#5CEBFF]/30 to-transparent"
        />

        {/* OS Window Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3A4E7A]/15 bg-[#E0E9F7] px-3.5 py-2 dark:border-[#5CEBFF]/18 dark:bg-[#171C42]">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B7A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5B951]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#4CC9A6]" />
            </div>

            <div className="flex items-center gap-1 rounded-md bg-[#CBD7EC]/75 p-0.5 dark:bg-[#0B0E26]/75">
              <button
                type="button"
                onClick={() => setActiveTab("projects")}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  activeTab === "projects"
                    ? "bg-[#2C3F73] text-white dark:bg-[#5CEBFF] dark:text-[#0E122B]"
                    : "text-[#3A4A73] hover:text-[#1A2240] dark:text-[#A9B5DF] dark:hover:text-white"
                }`}
              >
                <FolderGit2 className="h-3 w-3" />
                Projects ({filteredProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("terminal")}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  activeTab === "terminal"
                    ? "bg-[#2C3F73] text-white dark:bg-[#5CEBFF] dark:text-[#0E122B]"
                    : "text-[#3A4A73] hover:text-[#1A2240] dark:text-[#A9B5DF] dark:hover:text-white"
                }`}
              >
                <TerminalIcon className="h-3 w-3" />
                Terminal
              </button>
            </div>
          </div>

          <span className="font-mono-code hidden text-[10px] text-[#4E5F8A] sm:inline dark:text-[#8E9DC9]">
            rojit@cachyos:~/projects
          </span>
        </div>

        {/* Screen Content */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4">
          <AnimatePresence mode="wait">
            {activeTab === "terminal" ? (
              <motion.div
                key="terminal-tab"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="font-mono-code flex h-full min-h-[280px] flex-col justify-between rounded-lg border border-[#3A4E7A]/20 bg-[#1B223D] p-3.5 text-xs leading-relaxed text-[#E2E8F8] dark:border-[#5CEBFF]/20 dark:bg-[#090C20]"
              >
                <div className="space-y-2 overflow-y-auto">
                  {history.map((line, i) => (
                    <div key={i} className="whitespace-pre-wrap">
                      {line.type === "cmd" ? (
                        <span className="text-[#5CEBFF]">❯ {line.text}</span>
                      ) : (
                        <span className="text-[#D4DDF6]">{line.text}</span>
                      )}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={runCommand}
                  className="mt-3 flex items-center gap-2 border-t border-white/12 pt-2.5"
                >
                  <span className="text-[#FF79A8]">❯</span>
                  <input
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder="Type help, whoami, skills, projects, education..."
                    aria-label="Interactive portfolio terminal command"
                    className="w-full bg-transparent text-xs text-white placeholder:text-white/40 focus:outline-none"
                  />
                </form>
              </motion.div>
            ) : selectedProject ? (
              <motion.div
                key={`detail-${selectedProject.id}`}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="space-y-4"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D95B6A] hover:underline cursor-pointer dark:text-[#5CEBFF]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Project Explorer
                </button>

                {selectedProject.image && (
                  <div className="overflow-hidden rounded-lg border border-[#3A4E7A]/20 bg-black/15 dark:border-[#6B7AD6]/30">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      loading="lazy"
                      className="max-h-48 w-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code text-[11px] font-semibold text-[#D95B6A] dark:text-[#5CEBFF]">
                      {selectedProject.categoryLabel} · {selectedProject.metric}
                    </span>
                    {selectedProject.highlightBadge && (
                      <span className="rounded-full bg-[#D95B6A]/14 px-2 py-0.5 text-[10px] font-semibold text-[#B53D4D] dark:bg-[#FF79A8]/18 dark:text-[#FFA6C4]">
                        {selectedProject.highlightBadge}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1 text-lg font-bold">{selectedProject.title}</h2>
                  <p className="mt-1.5 text-xs text-[#3A486E] dark:text-[#C8D3F0]">
                    {selectedProject.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 rounded-lg border border-[#3A4E7A]/15 bg-white/80 p-3.5 text-xs leading-relaxed text-[#253052] dark:border-[#6B7AD6]/25 dark:bg-[#171D44]/80 dark:text-[#DCE5FC]">
                  {selectedProject.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D95B6A] dark:bg-[#5CEBFF]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code rounded border border-[#3A4E7A]/18 bg-white/85 px-2 py-0.5 text-[10.5px] text-[#2A3861] dark:border-[#6B7AD6]/30 dark:bg-[#1B224D] dark:text-[#D5E0FC]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 border-t border-[#3A4E7A]/15 pt-3 dark:border-white/12">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#2C3F73] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:brightness-110 dark:bg-[#5CEBFF] dark:text-[#0E122B]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  )}
                  {selectedProject.secondaryRepoUrl && (
                    <a
                      href={selectedProject.secondaryRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#3A4E7A]/25 px-3 py-1.5 text-xs font-medium hover:bg-[#3A4E7A]/8 dark:border-[#6B7AD6]/35 dark:hover:bg-white/10"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {selectedProject.secondaryRepoLabel ?? "UI Repo"}
                    </a>
                  )}
                  {selectedProject.linkedinUrl && (
                    <a
                      href={selectedProject.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#3A4E7A]/25 px-3 py-1.5 text-xs font-medium hover:bg-[#3A4E7A]/8 dark:border-[#6B7AD6]/35 dark:hover:bg-white/10"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#3A4E7A]/25 px-3 py-1.5 text-xs font-medium hover:bg-[#3A4E7A]/8 dark:border-[#6B7AD6]/35 dark:hover:bg-white/10"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="projects-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-3"
              >
                {highlightedSkill && (
                  <div className="flex items-center justify-between gap-2 rounded-md border border-[#D95B6A]/35 bg-[#D95B6A]/10 px-3 py-1.5 text-xs dark:border-[#5CEBFF]/40 dark:bg-[#5CEBFF]/12">
                    <span>
                      Filtered from Bookshelf:{" "}
                      <strong className="text-[#C44455] dark:text-[#5CEBFF]">
                        {highlightedSkill}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setHighlightedSkill(null)}
                      className="inline-flex items-center gap-1 rounded bg-black/8 px-2 py-0.5 text-[10.5px] hover:bg-black/15 cursor-pointer dark:bg-white/10 dark:hover:bg-white/20"
                    >
                      <X className="h-3 w-3" /> Clear
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      role="tab"
                      aria-selected={category === c.id}
                      onClick={() => setCategory(c.id)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                        category === c.id
                          ? "bg-[#2C3F73] text-white dark:bg-[#5CEBFF] dark:text-[#0E122B]"
                          : "border border-[#3A4E7A]/20 bg-white/60 text-[#3A4A73] hover:border-[#D95B6A] dark:border-[#6B7AD6]/30 dark:bg-[#171D44]/70 dark:text-[#BAC7EC] dark:hover:border-[#5CEBFF]"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>

                {filteredProjects.length === 0 ? (
                  <div className="rounded-lg border border-[#3A4E7A]/15 bg-white/70 p-6 text-center text-xs text-[#4A587E] dark:border-white/10 dark:bg-white/[0.03] dark:text-white/70">
                    No projects match both filters. Clear the skill filter above.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {filteredProjects.map((project) => (
                      <article
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedProject(project);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        className="group flex flex-col justify-between rounded-lg border border-[#3A4E7A]/16 bg-white/85 p-3 shadow-xs transition hover:-translate-y-0.5 hover:border-[#D95B6A]/65 cursor-pointer dark:border-[#6B7AD6]/25 dark:bg-[#161C40]/92 dark:hover:border-[#5CEBFF]/70 dark:hover:bg-[#1C234E]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-mono-code text-[9.5px] font-semibold uppercase tracking-wider text-[#D95B6A] dark:text-[#5CEBFF]">
                              {project.categoryLabel}
                            </span>
                            {project.highlightBadge && (
                              <span className="rounded-full bg-[#D95B6A]/12 px-2 py-0.5 text-[9.5px] font-semibold text-[#B53D4D] dark:bg-[#FF79A8]/18 dark:text-[#FFA6C4]">
                                {project.highlightBadge}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 text-xs font-bold group-hover:text-[#D95B6A] lg:text-sm dark:group-hover:text-[#5CEBFF]">
                            {project.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#46557B] dark:text-[#B9C5E8]">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-1 border-t border-[#3A4E7A]/10 pt-2 dark:border-white/10">
                          {project.tags.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="font-mono-code rounded bg-[#E6EEF9] px-1.5 py-0.5 text-[9.5px] text-[#2C3B66] dark:bg-[#232B5C] dark:text-[#D5E0FC]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
