import { Clock, Eye, EyeOff, Moon, Sun } from "lucide-react";

interface TopHudProps {
  name: string;
  shortMark: string;
  location: string;
  liveTime: string;
  isDark: boolean;
  showLabels: boolean;
  onToggleTheme: () => void;
  onToggleLabels: () => void;
}

export function TopHud({
  name,
  shortMark,
  location,
  liveTime,
  isDark,
  showLabels,
  onToggleTheme,
  onToggleLabels
}: TopHudProps) {
  return (
    <header className="mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="font-mono-code flex h-9 w-9 items-center justify-center rounded-xl border border-[#C86D44]/40 bg-[#FFFDF9] text-sm font-bold text-[#C86D44] shadow-xs dark:border-[#E8B85C]/40 dark:bg-[#1F232C] dark:text-[#E8B85C]">
          {shortMark}
        </div>
        <div>
          <h1 className="text-base font-bold leading-tight tracking-tight">{name}</h1>
          <p className="font-mono-code flex items-center gap-1.5 text-[11px] text-[#5B6270] dark:text-[#A3AAB8]">
            <span>{location}</span>
            <span aria-hidden="true">&middot;</span>
            <Clock className="h-3 w-3" />
            <span>{liveTime}</span>
          </p>
        </div>
      </div>

      {/* Room Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleLabels}
          aria-pressed={showLabels}
          className="hidden items-center gap-1.5 rounded-full border border-black/10 bg-[#FFFDF9]/85 px-3 py-1.5 text-xs font-medium text-[#1E222B] shadow-xs transition hover:border-[#C86D44] cursor-pointer sm:inline-flex dark:border-white/12 dark:bg-[#1F232C]/90 dark:text-[#F3F1EC] dark:hover:border-[#E8B85C]"
        >
          {showLabels ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          Labels: {showLabels ? "On" : "Off"}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${isDark ? "Day" : "Night"} mode`}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FFFDF9]/85 px-3 py-1.5 text-xs font-medium text-[#1E222B] shadow-xs transition hover:border-[#C86D44] cursor-pointer dark:border-white/12 dark:bg-[#1F232C]/90 dark:text-[#F3F1EC] dark:hover:border-[#E8B85C]"
        >
          {isDark ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[#E8B85C]" />
              <span>Day</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[#C86D44]" />
              <span>Night</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
