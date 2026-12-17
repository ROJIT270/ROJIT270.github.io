import { Calendar, GraduationCap, MapPin } from "lucide-react";
import type { EducationItem } from "../../types/portfolio";

interface EducationPanelProps {
  education: EducationItem[];
}

export function EducationPanel({ education }: EducationPanelProps) {
  return (
    <div className="space-y-6">
      {/* Graduation Target Highlight Banner */}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-[#C86D44]/30 bg-[#C86D44]/10 p-4 dark:border-[#E8B85C]/30 dark:bg-[#E8B85C]/10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C86D44] text-white dark:bg-[#E8B85C] dark:text-[#181A20]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#C86D44] dark:text-[#E8B85C]">
              Upcoming Milestone
            </div>
            <div className="text-sm font-bold">Expected Graduation: January 2027</div>
          </div>
        </div>
        <span className="font-mono-code hidden rounded-md border border-black/10 bg-white/70 px-2.5 py-1 text-xs font-medium sm:inline-block dark:border-white/10 dark:bg-[#1C2029]">
          B.Sc. (Hons) CS
        </span>
      </div>

      {/* Education & Fellowship Timeline */}
      <ol className="relative space-y-6 border-l border-black/15 pl-6 dark:border-white/15">
        {education.map((item) => (
          <li key={item.id} className="relative">
            {/* Timeline dot */}
            <span className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#FFFDF9] bg-[#C86D44] dark:border-[#1C2029] dark:bg-[#E8B85C]" />

            <div className="rounded-xl border border-black/8 bg-white/75 p-5 dark:border-white/10 dark:bg-[#232834]/85">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code inline-flex items-center gap-1.5 text-xs text-[#5B6270] dark:text-[#A3AAB8]">
                  <Calendar className="h-3.5 w-3.5 text-[#C86D44] dark:text-[#E8B85C]" />
                  {item.period}
                </span>
                <span className="rounded-full bg-[#4E7A66]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#375E4C] dark:bg-[#6FA88E]/20 dark:text-[#86C4A8]">
                  {item.statusBadge}
                </span>
              </div>

              <h3 className="mt-2 text-lg font-bold">{item.degree}</h3>

              <div className="mt-0.5 flex flex-wrap items-center gap-3 text-sm text-[#5B6270] dark:text-[#A3AAB8]">
                <span className="font-medium text-[#1E222B] dark:text-[#F3F1EC]">
                  {item.institution}
                </span>
                <span className="inline-flex items-center gap-1 text-xs">
                  <MapPin className="h-3.5 w-3.5" />
                  {item.location}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#343A46] dark:text-[#D1D5DF]">
                {item.summary}
              </p>

              <ul className="mt-3 space-y-1.5 border-t border-black/6 pt-3 text-xs text-[#5B6270] dark:border-white/8 dark:text-[#A3AAB8]">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C86D44] dark:bg-[#E8B85C]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
