import { useMemo, useState } from "react";
import { ArrowLeft, ExternalLink, Github, Search } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "../../types/portfolio";

interface ProjectsPanelProps {
  projects: ProjectItem[];
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Vision" },
  { id: "data", label: "Data" },
  { id: "iot", label: "IoT" },
  { id: "systems", label: "Full-Stack & Java" }
];

export function ProjectsPanel({ projects }: ProjectsPanelProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return [p.title, p.summary, p.categoryLabel, ...p.tags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [projects, category, query]);

  // Detailed Single-Project View
  if (selected) {
    return (
      <div className="space-y-5">
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C86D44] hover:underline cursor-pointer dark:text-[#E8B85C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Projects
        </button>

        {selected.image ? (
          <div className="overflow-hidden rounded-xl border border-black/10 bg-black/5 dark:border-white/10">
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-64 w-full object-cover"
            />
          </div>
        ) : (
          <div className="rounded-xl border border-black/10 bg-[#F4EFE6] p-6 dark:border-white/10 dark:bg-[#232834]">
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#C86D44] dark:text-[#E8B85C]">
              {selected.categoryLabel}
            </span>
            <p className="font-mono-code mt-2 text-lg font-medium">{selected.metric}</p>
          </div>
        )}

        <div>
          <span className="font-mono-code text-xs text-[#C86D44] dark:text-[#E8B85C]">
            {selected.categoryLabel} · {selected.metric}
          </span>
          <h3 className="mt-1 text-xl font-bold">{selected.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#343A46] dark:text-[#D1D5DF]">
            {selected.details}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {selected.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-code rounded-md border border-black/10 bg-[#F4EFE6] px-2.5 py-1 text-xs dark:border-white/10 dark:bg-[#232834]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 border-t border-black/8 pt-4 dark:border-white/10">
          {selected.githubUrl && (
            <a
              href={selected.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C86D44] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 dark:bg-[#E8B85C] dark:text-[#181A20]"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          )}
          {selected.liveUrl && (
            <a
              href={selected.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-black/12 px-4 py-2 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Category Filter + Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#C86D44] text-white dark:bg-[#E8B85C] dark:text-[#181A20]"
                    : "border border-black/10 text-[#5B6270] hover:text-[#1E222B] dark:border-white/10 dark:text-[#A3AAB8] dark:hover:text-[#F3F1EC]"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-52">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5B6270] dark:text-[#A3AAB8]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stack..."
            aria-label="Search projects"
            className="w-full rounded-lg border border-black/12 bg-white/80 py-1.5 pl-8 pr-3 text-xs focus:border-[#C86D44] focus:outline-none dark:border-white/12 dark:bg-[#232834] dark:focus:border-[#E8B85C]"
          />
        </div>
      </div>

      {/* Project Cards */}
      {filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-[#5B6270] dark:text-[#A3AAB8]">
          No projects match that filter.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              tabIndex={0}
              role="button"
              className="group flex flex-col gap-4 rounded-xl border border-black/10 bg-white/75 p-4 transition hover:border-[#C86D44]/60 hover:shadow-md cursor-pointer sm:flex-row dark:border-white/10 dark:bg-[#232834]/85 dark:hover:border-[#E8B85C]/60"
            >
              {/* Thumbnail or clean architectural spec card */}
              <div className="h-32 w-full shrink-0 overflow-hidden rounded-lg border border-black/8 bg-[#F4EFE6] sm:h-auto sm:w-40 dark:border-white/10 dark:bg-[#191D26]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between p-3">
                    <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#5B6270] dark:text-[#A3AAB8]">
                      {project.categoryLabel}
                    </span>
                    <span className="font-mono-code text-xs font-medium text-[#1E222B] dark:text-[#E8B85C]">
                      {project.metric}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold group-hover:text-[#C86D44] dark:group-hover:text-[#E8B85C]">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="shrink-0 rounded-full bg-[#C86D44]/12 px-2 py-0.5 text-[10px] font-semibold text-[#C86D44] dark:bg-[#E8B85C]/15 dark:text-[#E8B85C]">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B6270] dark:text-[#A3AAB8]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-code rounded bg-black/5 px-2 py-0.5 text-[11px] text-[#343A46] dark:bg-white/8 dark:text-[#CBD2E0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
