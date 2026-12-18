import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Linkedin,
  Loader2,
  Paperclip
} from "lucide-react";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";
import { ErrorBoundary } from "../ui/ErrorBoundary";

const PdfPreview = lazy(() =>
  import("./PdfPreview").then((mod) => ({ default: mod.PdfPreview }))
);

export function NotebookView() {
  const { isDark } = useScene();
  const prefersReduced = useReducedMotion();
  const [coverOpened, setCoverOpened] = useState(Boolean(prefersReduced));
  const [showPreview, setShowPreview] = useState(false);

  // Trigger the physical 180-degree hardcover opening right after mounting
  useEffect(() => {
    if (prefersReduced) {
      setCoverOpened(true);
      return;
    }
    const timer = window.setTimeout(() => setCoverOpened(true), 120);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <div className="perspective-1600 relative h-full w-full overflow-hidden rounded-2xl border-2 border-[#161938] bg-[#1E1C36] shadow-[0_30px_90px_rgba(0,0,0,0.72)]">
      {/* Painted Open Hardcover Notebook Spread */}
      <img
        src="./assets/obj-notebook.jpg"
        alt="Hand-painted open hardcover notebook on wooden study desk"
        draggable={false}
        style={{
          filter: isDark ? "brightness(0.95) contrast(1.03)" : "brightness(1.04) saturate(0.94)"
        }}
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-fill md:block"
      />

      {/* Subtle warm sunlight tint in Day mode */}
      {!isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[#FFF2D6]/15 mix-blend-soft-light md:block"
        />
      )}

      {/* ---------- REAL 3D ANIMATED FRONT HARDCOVER SWINGING OPEN 180° FROM CENTER SPINE ---------- */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ rotateY: 0, opacity: 1 }}
          animate={
            coverOpened
              ? { rotateY: -178, opacity: 0 }
              : { rotateY: 0, opacity: 1 }
          }
          transition={{
            rotateY: { duration: 0.92, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.25, delay: 0.72 }
          }}
          style={{
            left: "50%",
            top: "7.5%",
            width: "39.5%",
            height: "84.5%",
            transformOrigin: "left center",
            transformStyle: "preserve-3d"
          }}
          className="pointer-events-none absolute z-30 hidden rounded-r-xl border-2 border-[#131736] bg-gradient-to-br from-[#232B54] via-[#1B2245] to-[#141936] shadow-2xl md:flex md:flex-col md:items-center md:justify-center"
        >
          {/* Embossed hardcover leather frame + title */}
          <div className="flex h-[82%] w-[80%] flex-col items-center justify-between rounded-lg border border-[#FFE08A]/35 p-6 text-center">
            <span className="font-mono-code text-[10px] tracking-[0.28em] text-[#5CEBFF]/80">
              FIELD JOURNAL · 2026
            </span>
            <div>
              <div className="text-xl font-bold tracking-tight text-[#F6EFE2]">
                {portfolioData.profile.name}
              </div>
              <div className="mt-1 font-mono-code text-[11px] text-[#FFE08A]/85">
                EXPERIENCE &amp; CV
              </div>
            </div>
            <span className="h-1 w-14 rounded-full bg-[#FF6B7A]/80" />
          </div>
        </motion.div>
      )}

      {/* ---------- LEFT PAGE CONTENT (EXPERIENCE & SUMMARY) ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: coverOpened ? 1 : 0 }}
        transition={{ duration: 0.4, delay: prefersReduced ? 0 : 0.35 }}
        className="relative flex h-full flex-col overflow-y-auto bg-[#FAF5EA] p-5 text-[#1F253E] md:absolute md:left-[14.2%] md:top-[10.8%] md:h-[75.5%] md:w-[34.2%] md:bg-transparent md:p-3 lg:p-4"
      >
        <div className="mb-3 border-b border-[#8C7B68]/30 pb-2">
          <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#B84A58]">
            Page 01 · Experience
          </span>
          <h2 className="text-base font-extrabold leading-tight text-[#1A2138] lg:text-lg">
            Fellowship &amp; Delivery
          </h2>
        </div>

        <div className="space-y-3 pr-1 text-xs leading-relaxed">
          {portfolioData.experience.map((exp) => (
            <article
              key={exp.id}
              className="rounded-lg border border-[#7E6B58]/22 bg-[#FFFDF8]/75 p-3 shadow-xs backdrop-blur-[1px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="font-mono-code text-[10px] font-bold text-[#B84A58]">
                  {exp.period}
                </span>
                {exp.linkedinUrl && (
                  <a
                    href={exp.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#3B5288] hover:underline"
                  >
                    <Linkedin className="h-3 w-3" />
                    Post
                  </a>
                )}
              </div>

              <h3 className="mt-0.5 text-sm font-bold text-[#1A2138]">{exp.role}</h3>
              <p className="text-[11px] font-semibold text-[#4B587A]">{exp.company}</p>
              <p className="mt-1.5 text-[11px] text-[#2E3754]">{exp.summary}</p>

              <ul className="mt-2 space-y-1 text-[11px] text-[#28314D]">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C44958]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-2.5 flex flex-wrap gap-1">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-code rounded bg-[#EAE0CE] px-1.5 py-0.5 text-[10px] font-medium text-[#2A3554]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <div className="rounded-lg border border-[#7E6B58]/20 bg-[#FFFDF8]/65 p-3">
            <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#2F6A5A]">
              Target Role
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-[#2C3552]">
              {portfolioData.profile.summary}
            </p>
          </div>
        </div>
      </motion.div>

      {/* ---------- RIGHT PAGE CONTENT (PAPERCLIP CV SHEET + INLINE PDF PREVIEW) ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: coverOpened ? 1 : 0 }}
        transition={{ duration: 0.4, delay: prefersReduced ? 0 : 0.45 }}
        className="relative flex flex-col overflow-y-auto bg-[#F5EFE2] p-5 text-[#1F253E] md:absolute md:left-[51.6%] md:top-[10.8%] md:h-[75.5%] md:w-[34.2%] md:bg-transparent md:p-3 lg:p-4"
      >
        <div className="mb-3 flex items-start justify-between gap-2 border-b border-[#8C7B68]/30 pb-2">
          <div>
            <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#B84A58]">
              Page 02 · Curriculum Vitae
            </span>
            <h2 className="text-base font-extrabold leading-tight text-[#1A2138] lg:text-lg">
              Resume Sheet
            </h2>
          </div>

          <Paperclip className="h-4 w-4 shrink-0 -rotate-45 text-[#B84A58]" />
        </div>

        {/* Tactile Pinned Download Card */}
        <div className="rounded-lg border border-[#7E6B58]/25 bg-[#FFFDF8]/82 p-3 shadow-xs">
          <div className="font-mono-code truncate text-xs font-bold text-[#1A2138]">
            {portfolioData.profile.resumeFileName}
          </div>
          <p className="mt-0.5 text-[11px] text-[#4E5A7B]">
            Download PDF or toggle the interactive canvas viewer below.
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <a
              href={portfolioData.profile.resumePath}
              download={portfolioData.profile.resumeFileName}
              className="inline-flex items-center gap-1 rounded-md bg-[#263668] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:brightness-110"
            >
              <Download className="h-3 w-3" />
              Download
            </a>

            <a
              href={portfolioData.profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-[#3A4E7A]/25 bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-[#232F52] hover:bg-white"
            >
              <ExternalLink className="h-3 w-3" />
              Open
            </a>

            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className="inline-flex items-center gap-1 rounded-md bg-[#C44958] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:brightness-110 cursor-pointer"
            >
              {showPreview ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              {showPreview ? "Hide" : "Preview"}
            </button>
          </div>
        </div>

        {/* Inline PDF Canvas Preview or Quick Highlights */}
        <AnimatePresence mode="wait">
          {showPreview ? (
            <motion.div
              key="pdf-open"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-2 flex-1"
            >
              <ErrorBoundary fallbackMessage="Could not display the inline PDF preview. Use Download above instead.">
                <Suspense
                  fallback={
                    <div className="flex items-center justify-center gap-2 py-8 text-xs text-[#4E5A7B]">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading PDF...
                    </div>
                  }
                >
                  <PdfPreview src={portfolioData.profile.resumePath} />
                </Suspense>
              </ErrorBoundary>
            </motion.div>
          ) : (
            <motion.div
              key="cv-notes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-3 space-y-2.5"
            >
              <div className="rounded-lg border border-[#7E6B58]/20 bg-[#FFFDF8]/65 p-3">
                <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#263668]">
                  Quick Facts
                </div>
                <dl className="mt-1.5 space-y-1.5 text-[11px]">
                  {portfolioData.profile.quickFacts.map((f) => (
                    <div key={f.label} className="flex justify-between gap-2 border-b border-dotted border-[#8C7B68]/25 pb-1 last:border-none">
                      <dt className="text-[#546082]">{f.label}</dt>
                      <dd className="text-right font-semibold text-[#1A2138]">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
