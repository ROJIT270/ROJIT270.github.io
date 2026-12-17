import { useState } from "react";
import { Download, ExternalLink, Eye, EyeOff, FileText } from "lucide-react";
import type { PortfolioConfig } from "../../types/portfolio";

interface SkillsResumePanelProps {
  skillGroups: PortfolioConfig["skillGroups"];
  resumePath: string;
  resumeFileName: string;
}

export function SkillsResumePanel({
  skillGroups,
  resumePath,
  resumeFileName
}: SkillsResumePanelProps) {
  const [showInlinePreview, setShowInlinePreview] = useState(false);

  return (
    <div className="space-y-6">
      {/* Resume Action Card */}
      <div className="rounded-xl border border-black/10 bg-[#F4EFE6]/80 p-5 dark:border-white/10 dark:bg-[#232834]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#C86D44]/15 text-[#C86D44] dark:bg-[#E8B85C]/15 dark:text-[#E8B85C]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono-code text-sm font-semibold">{resumeFileName}</div>
              <p className="text-xs text-[#5B6270] dark:text-[#A3AAB8]">
                Education, fellowship, projects &amp; engineering skills
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={resumePath}
              download={resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C86D44] px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110 dark:bg-[#E8B85C] dark:text-[#181A20]"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-black/12 px-3 py-2 text-xs font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Tab
            </a>
            <button
              type="button"
              onClick={() => setShowInlinePreview((prev) => !prev)}
              className="hidden items-center gap-1.5 rounded-lg border border-black/12 px-3 py-2 text-xs font-medium transition hover:bg-black/5 cursor-pointer sm:inline-flex dark:border-white/15 dark:hover:bg-white/10"
            >
              {showInlinePreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showInlinePreview ? "Hide Preview" : "Inline Preview"}
            </button>
          </div>
        </div>

        {showInlinePreview && (
          <div className="mt-4 overflow-hidden rounded-lg border border-black/10 bg-white dark:border-white/10">
            <iframe
              src={resumePath}
              title="Resume PDF Preview"
              className="h-[460px] w-full"
            />
          </div>
        )}
      </div>

      {/* Grouped Technical Capabilities */}
      <div className="space-y-4">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-xl border border-black/8 bg-white/75 p-5 dark:border-white/10 dark:bg-[#232834]/85"
          >
            <h3 className="text-base font-bold">{group.title}</h3>
            <p className="mt-1 text-xs text-[#5B6270] dark:text-[#A3AAB8]">
              {group.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-mono-code rounded-md border border-black/10 bg-[#F4EFE6]/80 px-2.5 py-1 text-xs font-medium dark:border-white/10 dark:bg-[#191D26]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
