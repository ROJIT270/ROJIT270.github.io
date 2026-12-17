import { lazy, Suspense, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Linkedin,
  Loader2,
  Paperclip
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { ErrorBoundary } from "../ui/ErrorBoundary";

// Split pdfjs-dist completely out of initial load; downloads only if user clicks preview
const PdfPreview = lazy(() =>
  import("./PdfPreview").then((mod) => ({ default: mod.PdfPreview }))
);

export function NotebookView() {
  const [page, setPage] = useState<0 | 1>(0);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/12 bg-[#FCF9F2] text-[#1E222B] shadow-2xl dark:border-white/12 dark:bg-[#1B2030] dark:text-[#F3F1EC]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-red-400/30 bg-[#F4EEE2] px-6 py-4 dark:border-white/10 dark:bg-[#23293B]">
        <div>
          <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#C86D44] dark:text-[#E8B85C]">
            Journal Page {page + 1} of 2
          </span>
          <h2 className="text-xl font-bold">
            {page === 0 ? "Experience & Delivery" : "Resume Sheet & Summary"}
          </h2>
        </div>

        <div className="relative flex flex-wrap items-center gap-2 rounded-lg border border-black/12 bg-white px-3.5 py-2 shadow-sm dark:border-white/15 dark:bg-[#161B28]">
          <Paperclip className="h-4 w-4 -rotate-45 text-[#C86D44] dark:text-[#E8B85C]" />
          <a
            href={portfolioData.profile.resumePath}
            download={portfolioData.profile.resumeFileName}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C86D44] hover:underline dark:text-[#E8B85C]"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume (PDF)
          </a>
          <span className="text-black/20 dark:text-white/20">|</span>
          <a
            href={portfolioData.profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#5B6270] hover:text-[#1E222B] dark:text-[#A3AAB8] dark:hover:text-white"
          >
            <ExternalLink className="h-3 w-3" />
            Open
          </a>
        </div>
      </div>

      <div className="notebook-lines flex-1 overflow-y-auto px-6 py-5 sm:px-8">
        {page === 0 ? (
          <div className="space-y-6">
            {portfolioData.experience.map((exp) => (
              <article
                key={exp.id}
                className="rounded-xl border border-black/10 bg-white/85 p-5 shadow-xs dark:border-white/10 dark:bg-[#22283A]/90"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code text-xs font-semibold text-[#C86D44] dark:text-[#E8B85C]">
                    {exp.period}
                  </span>
                  {exp.linkedinUrl && (
                    <a
                      href={exp.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5B6270] hover:text-[#C86D44] dark:text-[#A3AAB8] dark:hover:text-[#E8B85C]"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      Fellowship Post
                    </a>
                  )}
                </div>

                <h3 className="mt-1 text-lg font-bold">{exp.role}</h3>
                <p className="text-sm font-medium text-[#5B6270] dark:text-[#A3AAB8]">
                  {exp.company}
                </p>
                <p className="mt-3 text-sm leading-relaxed">{exp.summary}</p>

                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#343A46] dark:text-[#D1D6E2]">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C86D44] dark:bg-[#E8B85C]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code rounded bg-black/5 px-2.5 py-0.5 text-[11px] dark:bg-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <div className="rounded-xl border border-black/10 bg-white/80 p-5 dark:border-white/10 dark:bg-[#22283A]/85">
              <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#4E7A66] dark:text-[#86C4A8]">
                Target Role &amp; Readiness
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#343A46] dark:text-[#D1D6E2]">
                {portfolioData.profile.summary}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/10 bg-white/85 p-4 dark:border-white/10 dark:bg-[#22283A]/90">
              <div>
                <div className="font-mono-code text-sm font-semibold">
                  {portfolioData.profile.resumeFileName}
                </div>
                <p className="text-xs text-[#5B6270] dark:text-[#A3AAB8]">
                  Canvas-rendered PDF preview with safe zoom &amp; page navigation
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C86D44] px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110 cursor-pointer dark:bg-[#E8B85C] dark:text-[#151822]"
              >
                {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showPreview ? "Hide Preview" : "Show Inline Preview"}
              </button>
            </div>

            {showPreview && (
              <ErrorBoundary fallbackMessage="Could not display the inline PDF preview. Use Download Resume above instead.">
                <Suspense
                  fallback={
                    <div className="flex items-center justify-center gap-2 rounded-lg border border-black/10 py-10 text-xs text-[#5B6270] dark:border-white/10 dark:text-[#A3AAB8]">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading PDF viewer...
                    </div>
                  }
                >
                  <PdfPreview src={portfolioData.profile.resumePath} />
                </Suspense>
              </ErrorBoundary>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-black/10 bg-[#F4EEE2] px-6 py-3 dark:border-white/10 dark:bg-[#23293B]">
        <button
          type="button"
          onClick={() => setPage(0)}
          disabled={page === 0}
          className="inline-flex items-center gap-1 text-xs font-semibold disabled:opacity-35 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" /> Experience
        </button>

        <span className="font-mono-code text-[11px] text-[#5B6270] dark:text-[#A3AAB8]">
          {page === 0 ? "Page 1" : "Page 2"}
        </span>

        <button
          type="button"
          onClick={() => setPage(1)}
          disabled={page === 1}
          className="inline-flex items-center gap-1 text-xs font-semibold disabled:opacity-35 cursor-pointer"
        >
          Resume Preview <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
