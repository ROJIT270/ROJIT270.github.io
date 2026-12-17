import { useMemo, useState, type FormEvent } from "react";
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
  const { highlightedSkill, setHighlightedSkill } = useScene();
  const [activeTab, setActiveTab] = useState<"projects" | "terminal">("projects");
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Interactive mini-terminal state
  const [termInput, setTermInput] = useState("");
  const [history, setHistory] = useState<TermLine[]>([
    { type: "out", text: "RojitOS v2.6 — Type 'help' to see available commands." }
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
      response = `Email: ${portfolioData.contact.email} | Phone: ${portfolioData.contact.phone} | GitHub: [github.com/$](https://github.com/$){portfolioData.profile.githubHandle}`;
    }

    setHistory((prev) => [...prev, { type: "cmd", text: raw }, { type: "out", text: response }]);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border-[6px] border-[#1B202E] bg-[#131722] text-[#EDF0F7] shadow-2xl dark:border-[#2A3248]">
      {/* Laptop Screen Top Webcam & OS Tab Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1B2132] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#E06C75]" />
            <span className="h-3 w-3 rounded-full bg-[#E8B85C]" />
            <span className="h-3 w-3 rounded-full bg-[#6FA88E]" />
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-black/25 p-1">
            <button
              type="button"
              onClick={() => setActiveTab("projects")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition cursor-pointer ${
                activeTab === "projects"
                  ? "bg-[#E8B85C] text-[#141824]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              Projects ({filteredProjects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("terminal")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition cursor-pointer ${
                activeTab === "terminal"
                  ? "bg-[#E8B85C] text-[#141824]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              <TerminalIcon className="h-3.5 w-3.5" />
              Terminal
            </button>
          </div>
        </div>

        <span className="font-mono-code hidden text-[11px] text-white/55 sm:inline">
          rojit@arch-hyprland:~/projects
        </span>
      </div>

      {/* Main Laptop Viewport */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        {activeTab === "terminal" ? (
          <div className="font-mono-code flex h-full min-h-[360px] flex-col justify-between rounded-xl border border-white/10 bg-[#0D1018] p-4 text-xs leading-relaxed">
            <div className="space-y-2.5 overflow-y-auto">
              {history.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap">
                  {line.type === "cmd" ? (
                    <span className="text-[#E8B85C]">❯ {line.text}</span>
                  ) : (
                    <span className="text-[#CBD5E1]">{line.text}</span>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={runCommand} className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3">
              <span className="text-[#6FA88E]">❯</span>
              <input
                type="text"
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                placeholder="Type help, whoami, skills, projects, education..."
                aria-label="Interactive portfolio terminal command"
                className="w-full bg-transparent text-xs text-white placeholder:text-white/35 focus:outline-none"
              />
            </form>
          </div>
        ) : selectedProject ? (
          /* Detailed Single Project View inside Laptop Browser */
          <div className="space-y-5">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8B85C] hover:underline cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Project Explorer
            </button>

            {selectedProject.image && (
              <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  loading="lazy"
                  className="max-h-60 w-full object-cover"
                />
              </div>
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code text-xs text-[#E8B85C]">
                  {selectedProject.categoryLabel} · {selectedProject.metric}
                </span>
                {selectedProject.highlightBadge && (
                  <span className="rounded-full bg-[#6FA88E]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#8EE0B9]">
                    {selectedProject.highlightBadge}
                  </span>
                )}
              </div>
              <h2 className="mt-1.5 text-xl font-bold text-white">{selectedProject.title}</h2>
              <p className="mt-2 text-sm text-white/80">{selectedProject.summary}</p>
            </div>

            <ul className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-white/85">
              {selectedProject.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8B85C]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {selectedProject.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono-code rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/85"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E8B85C] px-4 py-2 text-xs font-semibold text-[#141824] transition hover:brightness-110"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repo
                </a>
              )}
              {selectedProject.secondaryRepoUrl && (
                <a
                  href={selectedProject.secondaryRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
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
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn Showcase
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ) : (
          /* Project Browser Grid */
          <div className="space-y-4">
            {/* Cross-linked Bookshelf Skill Filter Banner */}
            {highlightedSkill && (
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E8B85C]/40 bg-[#E8B85C]/12 px-3.5 py-2 text-xs">
                <span>
                  Filtered from Bookshelf by skill:{" "}
                  <strong className="text-[#E8B85C]">{highlightedSkill}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setHighlightedSkill(null)}
                  className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-[11px] hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-3 w-3" /> Clear
                </button>
              </div>
            )}

            {/* Category Pills */}
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={category === c.id}
                  onClick={() => setCategory(c.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    category === c.id
                      ? "bg-[#E8B85C] text-[#141824]"
                      : "border border-white/12 text-white/75 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Cards */}
            {filteredProjects.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-8 text-center text-xs text-white/70">
                No projects match both filters. Try clearing the skill filter above.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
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
                    className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#1A2030] p-4 transition hover:border-[#E8B85C]/60 hover:bg-[#20273A] cursor-pointer"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#E8B85C]">
                          {project.categoryLabel}
                        </span>
                        {project.highlightBadge && (
                          <span className="rounded-full bg-[#6FA88E]/20 px-2 py-0.5 text-[10px] font-semibold text-[#8EE0B9]">
                            {project.highlightBadge}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-white group-hover:text-[#E8B85C]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/8 pt-3">
                      {project.tags.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="font-mono-code rounded bg-white/7 px-2 py-0.5 text-[10px] text-white/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Subtle laptop bottom chin bar */}
      <div className="flex items-center justify-center border-t border-white/10 bg-[#1B2132] py-1.5">
        <span className="font-mono-code text-[10px] tracking-widest text-white/35">
          ROJIT STUDIO WORKSTATION
        </span>
      </div>
    </div>
  );
}
