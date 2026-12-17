import type { KeyboardEvent } from "react";

interface BaseObjectProps {
  isDark: boolean;
  isActive: boolean;
  onActivate: () => void;
  onHoverChange: (hovered: boolean) => void;
}

function handleKeyActivate(e: KeyboardEvent<SVGGElement>, onActivate: () => void) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    onActivate();
  }
}

/* =========================================================
   1. WALL FRAME (Left Wall) -> Displays Real Portrait / About Me
   ========================================================= */
interface WallFrameProps extends BaseObjectProps {
  portraitPath: string;
  initials: string;
}

export function WallFrame({
  isDark,
  isActive,
  onActivate,
  onHoverChange,
  portraitPath,
  initials
}: WallFrameProps) {
  return (
    <g
      className="room-hotspot"
      role="button"
      tabIndex={0}
      aria-label="Wall Frame: Open About Me"
      onClick={onActivate}
      onKeyDown={(e) => handleKeyActivate(e, onActivate)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
    >
      <defs>
        <clipPath id="portrait-frame-clip">
          <rect x="378" y="106" width="94" height="122" rx="3" />
        </clipPath>
      </defs>

      {/* Soft idle glow ring */}
      <rect
        x="354"
        y="82"
        width="142"
        height="170"
        rx="10"
        fill="none"
        stroke={isDark ? "#E8B85C" : "#C86D44"}
        strokeWidth={isActive ? 2.5 : 1.5}
        className="animate-soft-glow"
      />

      {/* Wall cast shadow */}
      <rect
        x="366"
        y="94"
        width="126"
        height="154"
        rx="6"
        fill={isDark ? "rgba(0,0,0,0.45)" : "rgba(42,35,28,0.16)"}
      />

      {/* Hanging wire & nail */}
      <path
        d="M 405 90 L 425 74 L 445 90"
        fill="none"
        stroke={isDark ? "#666E80" : "#8F8272"}
        strokeWidth="1.5"
      />
      <circle cx="425" cy="74" r="3" fill={isDark ? "#9CA3B4" : "#6D6256"} />

      {/* Outer wooden gallery frame */}
      <rect
        x="360"
        y="88"
        width="130"
        height="158"
        rx="6"
        fill={isDark ? "#333845" : "#6B4E37"}
        stroke={isDark ? "#4A5164" : "#4E3725"}
        strokeWidth="2"
      />

      {/* Cream gallery mat */}
      <rect
        x="371"
        y="99"
        width="108"
        height="136"
        rx="3"
        fill={isDark ? "#232732" : "#F8F4EC"}
      />

      {/* Fallback backdrop + monogram if portrait photo hasn't been copied yet */}
      <rect
        x="378"
        y="106"
        width="94"
        height="122"
        rx="3"
        fill={isDark ? "#2C3342" : "#DED4C3"}
      />
      <text
        x="425"
        y="174"
        textAnchor="middle"
        fill={isDark ? "#E8B85C" : "#6B4E37"}
        fontSize="26"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {initials}
      </text>

      {/* Actual portrait mounted inside the wall frame */}
      <image
        href={portraitPath}
        x="378"
        y="106"
        width="94"
        height="122"
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#portrait-frame-clip)"
      />

      {/* Subtle glass reflection streak */}
      <path
        d="M 382 110 L 418 110 L 382 158 Z"
        fill="rgba(255,255,255,0.12)"
        pointerEvents="none"
      />
    </g>
  );
}

/* =========================================================
   2. WALL CALENDAR (Right Wall) -> Graduation & Qualifications
   ========================================================= */
interface WallCalendarProps extends BaseObjectProps {
  month: string;
  year: string;
  highlightDay: string;
}

export function WallCalendar({
  isDark,
  isActive,
  onActivate,
  onHoverChange,
  month,
  year,
  highlightDay
}: WallCalendarProps) {
  return (
    <g
      className="room-hotspot"
      role="button"
      tabIndex={0}
      aria-label="Wall Calendar: Open Graduation and Education"
      onClick={onActivate}
      onKeyDown={(e) => handleKeyActivate(e, onActivate)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
    >
      {/* Soft glow outline */}
      <rect
        x="868"
        y="86"
        width="184"
        height="190"
        rx="12"
        fill="none"
        stroke={isDark ? "#E8B85C" : "#C86D44"}
        strokeWidth={isActive ? 2.5 : 1.5}
        className="animate-soft-glow"
      />

      {/* Cast shadow */}
      <rect
        x="882"
        y="100"
        width="166"
        height="172"
        rx="10"
        fill={isDark ? "rgba(0,0,0,0.45)" : "rgba(42,35,28,0.15)"}
      />

      {/* Calendar body */}
      <rect
        x="876"
        y="94"
        width="166"
        height="172"
        rx="10"
        fill={isDark ? "#232833" : "#FFFDF9"}
        stroke={isDark ? "#3A4152" : "#D9CEC0"}
        strokeWidth="1.5"
      />

      {/* Header bar */}
      <path
        d="M 876 104 Q 876 94 886 94 L 1032 94 Q 1042 94 1042 104 L 1042 142 L 876 142 Z"
        fill={isDark ? "#C9963B" : "#C86D44"}
      />

      {/* Spiral rings */}
      {[904, 938, 978, 1012].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="96" r="4" fill={isDark ? "#181A20" : "#5A4E43"} />
          <rect x={cx - 2} y="84" width="4" height="14" rx="2" fill={isDark ? "#9CA3B4" : "#8F8272"} />
        </g>
      ))}

      {/* Month & Year */}
      <text
        x="959"
        y="125"
        textAnchor="middle"
        fill="#FFFDF9"
        fontSize="16"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="JetBrains Mono, monospace"
      >
        {month} {year}
      </text>

      {/* Stylized date grid */}
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => {
          const x = 898 + col * 27;
          const y = 160 + row * 22;
          const isGradCell = row === 2 && col === 3;
          return (
            <g key={`${row}-${col}`}>
              {isGradCell ? (
                <>
                  <rect
                    x={x - 6}
                    y={y - 6}
                    width="24"
                    height="18"
                    rx="4"
                    fill={isDark ? "#E8B85C" : "#C86D44"}
                  />
                  <text
                    x={x + 6}
                    y={y + 6}
                    textAnchor="middle"
                    fill={isDark ? "#181A20" : "#FFFDF9"}
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {highlightDay}
                  </text>
                </>
              ) : (
                <rect
                  x={x}
                  y={y}
                  width="12"
                  height="6"
                  rx="2"
                  fill={isDark ? "#3B4254" : "#E5DCCF"}
                />
              )}
            </g>
          );
        })
      )}

      {/* Subtle curled corner detail */}
      <path
        d="M 1022 266 L 1042 246 L 1042 266 Z"
        fill={isDark ? "#1B1F28" : "#EDE5D8"}
      />
      <path
        d="M 1022 266 L 1022 246 L 1042 246 Z"
        fill={isDark ? "#353C4D" : "#DDD3C4"}
      />
    </g>
  );
}

/* =========================================================
   3. DESK MONITOR (Center Desk) -> Projects & Work
   ========================================================= */
export function DeskMonitor({
  isDark,
  isActive,
  onActivate,
  onHoverChange
}: BaseObjectProps) {
  return (
    <g
      className="room-hotspot"
      role="button"
      tabIndex={0}
      aria-label="Computer Monitor: Open Projects and Work"
      onClick={onActivate}
      onKeyDown={(e) => handleKeyActivate(e, onActivate)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
    >
      {/* Screen ambient glow halo */}
      <ellipse
        cx="625"
        cy="345"
        rx="140"
        ry="92"
        fill={isDark ? "rgba(111, 168, 142, 0.14)" : "rgba(200, 109, 68, 0.08)"}
        className="animate-soft-glow"
        pointerEvents="none"
      />

      {/* Stand neck & base */}
      <rect x="607" y="405" width="36" height="28" rx="3" fill={isDark ? "#303645" : "#8F8A82"} />
      <rect x="572" y="428" width="106" height="9" rx="4" fill={isDark ? "#3E4658" : "#A6A096"} />

      {/* Outer thin bezel */}
      <rect
        x="508"
        y="266"
        width="234"
        height="146"
        rx="11"
        fill={isDark ? "#111318" : "#22262E"}
        stroke={isActive ? (isDark ? "#E8B85C" : "#C86D44") : isDark ? "#434B5E" : "#3E434E"}
        strokeWidth={isActive ? 2.5 : 1.8}
      />

      {/* Screen surface */}
      <rect
        x="518"
        y="276"
        width="214"
        height="122"
        rx="6"
        fill={isDark ? "#191E29" : "#1F2430"}
      />

      {/* Tiny editor window chrome */}
      <circle cx="530" cy="288" r="3" fill="#E06C75" />
      <circle cx="541" cy="288" r="3" fill="#E8B85C" />
      <circle cx="552" cy="288" r="3" fill="#6FA88E" />
      <line x1="518" y1="298" x2="732" y2="298" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

      {/* Stylized code & telemetry bars on screen */}
      <rect x="530" y="310" width="46" height="6" rx="2" fill="#E8B85C" opacity="0.9" />
      <rect x="582" y="310" width="76" height="6" rx="2" fill="#6FA88E" opacity="0.85" />
      <rect x="542" y="324" width="112" height="5" rx="2" fill="#94A3B8" opacity="0.55" />
      <rect x="542" y="336" width="84" height="5" rx="2" fill="#94A3B8" opacity="0.4" />

      {/* Mini project preview tiles inside screen */}
      <rect x="530" y="352" width="58" height="32" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
      <rect x="596" y="352" width="58" height="32" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
      <rect x="662" y="352" width="58" height="32" rx="4" fill="rgba(232,184,92,0.16)" stroke="rgba(232,184,92,0.45)" />

      {/* Blinking terminal prompt */}
      <text
        x="672"
        y="372"
        fill="#E8B85C"
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
      >
        &gt;_
      </text>
      <rect
        x="689"
        y="362"
        width="6"
        height="11"
        rx="1"
        fill="#E8B85C"
        className="animate-cursor-blink"
      />

      {/* Sleek compact keyboard sitting in front */}
      <rect
        x="552"
        y="443"
        width="146"
        height="11"
        rx="4"
        fill={isDark ? "#2F3544" : "#CFC8BC"}
        stroke={isDark ? "#434B5E" : "#B4ABA0"}
        strokeWidth="1"
      />
      {/* Mouse */}
      <ellipse
        cx="722"
        cy="449"
        rx="13"
        ry="6"
        fill={isDark ? "#2F3544" : "#CFC8BC"}
        stroke={isDark ? "#434B5E" : "#B4ABA0"}
        strokeWidth="1"
      />
    </g>
  );
}

/* =========================================================
   4. DESK NOTEBOOK (Right of Monitor) -> Skills & Resume
   ========================================================= */
export function DeskNotebook({
  isDark,
  isActive,
  onActivate,
  onHoverChange
}: BaseObjectProps) {
  return (
    <g
      className="room-hotspot"
      role="button"
      tabIndex={0}
      aria-label="Desk Notebook: Open Skills and Resume"
      onClick={onActivate}
      onKeyDown={(e) => handleKeyActivate(e, onActivate)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
    >
      {/* Subtle desk shadow */}
      <ellipse cx="835" cy="438" rx="64" ry="8" fill="rgba(0,0,0,0.22)" />

      {/* Lower stacked book */}
      <rect
        x="776"
        y="416"
        width="116"
        height="21"
        rx="4"
        fill={isDark ? "#394D46" : "#4E7A66"}
        stroke={isActive ? (isDark ? "#E8B85C" : "#C86D44") : "none"}
        strokeWidth="2"
      />
      <rect x="784" y="421" width="100" height="4" rx="2" fill="rgba(255,255,255,0.22)" />

      {/* Top hardcover notebook */}
      <rect
        x="784"
        y="395"
        width="102"
        height="21"
        rx="4"
        fill={isDark ? "#363D4E" : "#D6C5AF"}
        stroke={isDark ? "#4B546B" : "#B59F85"}
        strokeWidth="1.2"
      />
      {/* Page edges */}
      <rect x="792" y="401" width="88" height="9" rx="2" fill={isDark ? "#E5E2DC" : "#FFFDF9"} />

      {/* Gently swaying bookmark ribbon */}
      <path
        d="M 858 408 L 858 446 L 864 440 L 870 446 L 870 408 Z"
        fill={isDark ? "#E8B85C" : "#C86D44"}
        className="animate-ribbon"
      />

      {/* Pen resting on top */}
      <rect
        x="792"
        y="389"
        width="68"
        height="5"
        rx="2.5"
        fill={isDark ? "#E8B85C" : "#2D323E"}
      />
      <polygon points="860,389 868,391.5 860,394" fill={isDark ? "#F3F1EC" : "#C86D44"} />
    </g>
  );
}

/* =========================================================
   5. DESK ENVELOPE (Left of Monitor) -> Contact & Socials
   ========================================================= */
export function DeskEnvelope({
  isDark,
  isActive,
  onActivate,
  onHoverChange
}: BaseObjectProps) {
  return (
    <g
      className="room-hotspot"
      role="button"
      tabIndex={0}
      aria-label="Desk Envelope: Open Contact and Socials"
      onClick={onActivate}
      onKeyDown={(e) => handleKeyActivate(e, onActivate)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
    >
      {/* Shadow */}
      <ellipse cx="385" cy="438" rx="58" ry="7" fill="rgba(0,0,0,0.22)" />

      {/* Envelope body */}
      <rect
        x="334"
        y="390"
        width="102"
        height="48"
        rx="6"
        fill={isDark ? "#282D39" : "#FFFDF9"}
        stroke={isActive ? (isDark ? "#E8B85C" : "#C86D44") : isDark ? "#4A5266" : "#CFC3B4"}
        strokeWidth={isActive ? 2.2 : 1.5}
      />

      {/* Envelope flap lines */}
      <path
        d="M 337 393 L 385 422 L 433 393"
        fill="none"
        stroke={isDark ? "#4A5266" : "#D6C9B8"}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M 338 435 L 368 412 M 432 435 L 402 412"
        fill="none"
        stroke={isDark ? "rgba(255,255,255,0.1)" : "rgba(107,78,55,0.16)"}
        strokeWidth="1.2"
      />

      {/* Warm wax seal with gentle glint */}
      <circle
        cx="385"
        cy="420"
        r="9"
        fill={isDark ? "#E8B85C" : "#C86D44"}
        className="animate-soft-glow"
      />
      <circle cx="385" cy="420" r="4" fill={isDark ? "#FFF5D6" : "#FBE4D6"} opacity="0.65" />
    </g>
  );
}

/* =========================================================
   6. DESK LAMP (Far Left Desk) -> Day / Night Mode Toggle
   ========================================================= */
export function DeskLamp({
  isDark,
  onActivate,
  onHoverChange
}: Omit<BaseObjectProps, "isActive">) {
  return (
    <g
      className="room-hotspot"
      role="button"
      tabIndex={0}
      aria-label={`Desk Lamp: Switch to ${isDark ? "Day" : "Night"} mode`}
      onClick={onActivate}
      onKeyDown={(e) => handleKeyActivate(e, onActivate)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
    >
      {/* Soft warm light cone when switched on at night */}
      {isDark && (
        <polygon
          points="250,326 390,438 190,438"
          fill="url(#lamp-light-cone)"
          className="animate-soft-glow"
          pointerEvents="none"
        />
      )}

      {/* Lamp base */}
      <ellipse cx="222" cy="436" rx="34" ry="7" fill="rgba(0,0,0,0.22)" />
      <path
        d="M 194 436 Q 194 422 222 422 Q 250 422 250 436 Z"
        fill={isDark ? "#3B4254" : "#3E434E"}
      />

      {/* Articulated arm */}
      <path
        d="M 218 424 L 204 358 L 252 316"
        fill="none"
        stroke={isDark ? "#8891A6" : "#5D626E"}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="204" cy="358" r="5" fill={isDark ? "#E8B85C" : "#C86D44"} />

      {/* Lamp shade */}
      <path
        d="M 236 312 L 266 300 L 284 328 L 246 336 Z"
        fill={isDark ? "#C9963B" : "#C86D44"}
        stroke={isDark ? "#E8B85C" : "#A65330"}
        strokeWidth="1.5"
      />

      {/* Bulb glow */}
      <ellipse
        cx="263"
        cy="332"
        rx="12"
        ry="5"
        fill={isDark ? "#FFF2B2" : "#F3EFE8"}
      />
    </g>
  );
}
