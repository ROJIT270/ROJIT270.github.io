import type { KeyboardEvent } from "react";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";
import type { DeskObjectId } from "../../types/portfolio";

interface RoomPropsCallbacks {
  hoveredTarget: DeskObjectId | "lamp" | "speaker" | null;
  onHover: (target: DeskObjectId | "lamp" | "speaker" | null) => void;
}

function keyTrigger(e: KeyboardEvent<SVGGElement>, fn: () => void) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
}

export function RoomProps({ hoveredTarget, onHover }: RoomPropsCallbacks) {
  const { isDark, lampOn, activeObject, openObject, ambientSound, cycleAmbientSound } = useScene();

  const isPropActive = (id: DeskObjectId) => activeObject === id || hoveredTarget === id;
  const accent = isDark ? "#E8B85C" : "#C86D44";

  return (
    <g>
      {/* ---------- NIGHT-ONLY SECRET DETAILS ---------- */}
      {isDark && (
        <g pointerEvents="none">
          {[
            { x: 520, y: 112, s: 0.7 },
            { x: 545, y: 94, s: 0.5 },
            { x: 822, y: 118, s: 0.65 },
            { x: 846, y: 142, s: 0.45 }
          ].map((st, idx) => (
            <path
              key={idx}
              d="M 0 -7 L 2 -2 L 7 0 L 2 2 L 0 7 L -2 2 L -7 0 L -2 -2 Z"
              transform={`translate(${st.x}, ${st.y}) scale(${st.s})`}
              fill="#A7F3D0"
              opacity="0.45"
              className="animate-twinkle"
              style={{ animationDelay: `${idx * 0.8}s` }}
            />
          ))}
          <text
            x="460"
            y="451"
            fill="rgba(167, 243, 208, 0.32)"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.8"
          >
            // night owl mode
          </text>
        </g>
      )}

      {/* ---------- 1. PHOTO FRAME (Left Wall) -> Minimal Social-Media Style Default Avatar ---------- */}
      <g
        className="desk-prop"
        role="button"
        tabIndex={0}
        aria-label="Photo Frame: Open About Me and real portrait"
        onClick={() => openObject("photoFrame")}
        onKeyDown={(e) => keyTrigger(e, () => openObject("photoFrame"))}
        onMouseEnter={() => onHover("photoFrame")}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover("photoFrame")}
        onBlur={() => onHover(null)}
      >
        {/* Hanging cord */}
        <path
          d="M 402 92 L 424 75 L 446 92"
          fill="none"
          stroke={isDark ? "#66708A" : "#8F8272"}
          strokeWidth="1.5"
        />
        <circle cx="424" cy="75" r="3" fill={isDark ? "#9CA6BE" : "#6D6256"} />

        {/* Wall shadow */}
        <rect x="366" y="96" width="124" height="152" rx="6" fill="rgba(0,0,0,0.22)" />

        {/* Frame border */}
        <rect
          x="360"
          y="90"
          width="124"
          height="152"
          rx="6"
          fill={isDark ? "#2E3546" : "#6B4E37"}
          stroke={isPropActive("photoFrame") ? accent : isDark ? "#47516B" : "#4E3725"}
          strokeWidth={isPropActive("photoFrame") ? 2.5 : 1.8}
        />

        {/* Clean gallery mat */}
        <rect x="371" y="101" width="102" height="130" rx="3" fill={isDark ? "#202636" : "#F8F4EC"} />

        {/* Classic Simple Default Profile Avatar (Instagram / Facebook style) */}
        <defs>
          <clipPath id="social-avatar-circle">
            <circle cx="422" cy="166" r="34" />
          </clipPath>
        </defs>

        {/* Inner portrait canvas */}
        <rect
          x="378"
          y="108"
          width="88"
          height="116"
          rx="3"
          fill={isDark ? "#181D2B" : "#EBE4D8"}
        />

        {/* Circular avatar badge */}
        <circle
          cx="422"
          cy="166"
          r="34"
          fill={isDark ? "#2C354C" : "#D6CCBD"}
          stroke={isDark ? "rgba(255,255,255,0.12)" : "rgba(107,78,55,0.16)"}
          strokeWidth="1.5"
        />

        {/* Minimalist head + shoulders silhouette */}
        <g clipPath="url(#social-avatar-circle)">
          <circle cx="422" cy="155" r="12.5" fill={isDark ? "#8E9AB8" : "#F8F4EC"} />
          <path
            d="M 392 204 C 392 182, 405 173, 422 173 C 439 173, 452 182, 452 204 Z"
            fill={isDark ? "#8E9AB8" : "#F8F4EC"}
          />
        </g>

        {/* Subtle glass reflection */}
        <path d="M 382 112 L 414 112 L 382 154 Z" fill="rgba(255,255,255,0.1)" pointerEvents="none" />
      </g>

      {/* ---------- 2. WALL BOOKSHELF (Center-Top Wall) -> Skills & Tech Stack ---------- */}
      <g
        className="desk-prop"
        role="button"
        tabIndex={0}
        aria-label="Bookshelf: Open Skills and Tech Stack"
        onClick={() => openObject("bookshelf")}
        onKeyDown={(e) => keyTrigger(e, () => openObject("bookshelf"))}
        onMouseEnter={() => onHover("bookshelf")}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover("bookshelf")}
        onBlur={() => onHover(null)}
      >
        <rect
          x="536"
          y="196"
          width="268"
          height="12"
          rx="3"
          fill={isDark ? "#2C3346" : "#B89572"}
          stroke={isPropActive("bookshelf") ? accent : "none"}
          strokeWidth="2"
        />
        <rect x="544" y="208" width="252" height="5" fill="rgba(0,0,0,0.18)" />

        {portfolioData.bookshelf.map((book, idx) => {
          const x = 556 + idx * 36;
          const h = idx % 2 === 0 ? 58 : 50;
          const y = 196 - h;
          return (
            <g key={book.id}>
              <rect
                x={x}
                y={y}
                width="28"
                height={h}
                rx="3"
                fill={book.spineColor}
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
              />
              <rect x={x + 4} y={y + 8} width="20" height="3" rx="1" fill={book.accentColor} opacity="0.85" />
              <rect x={x + 4} y={y + h - 10} width="20" height="3" rx="1" fill={book.accentColor} opacity="0.55" />
            </g>
          );
        })}

        <rect
          x="708"
          y="150"
          width="20"
          height="46"
          rx="3"
          transform="rotate(-14 714 196)"
          fill={isDark ? "#46516E" : "#8F7C68"}
        />
        <circle cx="772" cy="176" r="10" fill={isDark ? "#5E967E" : "#4E7A66"} />
        <rect x="760" y="180" width="24" height="16" rx="3" fill={isDark ? "#9E593C" : "#C86D44"} />
      </g>

      {/* ---------- 3. WALL CALENDAR (Right Wall) -> Education & GPAs ---------- */}
      <g
        className="desk-prop"
        role="button"
        tabIndex={0}
        aria-label="Wall Calendar: Open Education, Graduation and GPAs"
        onClick={() => openObject("calendar")}
        onKeyDown={(e) => keyTrigger(e, () => openObject("calendar"))}
        onMouseEnter={() => onHover("calendar")}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover("calendar")}
        onBlur={() => onHover(null)}
      >
        <rect x="880" y="102" width="166" height="170" rx="10" fill="rgba(0,0,0,0.22)" />
        <rect
          x="874"
          y="96"
          width="166"
          height="170"
          rx="10"
          fill={isDark ? "#202636" : "#FFFDF9"}
          stroke={isPropActive("calendar") ? accent : isDark ? "#3A445C" : "#D9CEC0"}
          strokeWidth={isPropActive("calendar") ? 2.5 : 1.6}
        />

        <path
          d="M 874 106 Q 874 96 884 96 L 1030 96 Q 1040 96 1040 106 L 1040 142 L 874 142 Z"
          fill={isDark ? "#C9963B" : "#C86D44"}
        />
        {[902, 938, 976, 1012].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="98" r="3.5" fill={isDark ? "#131722" : "#5A4E43"} />
            <rect x={cx - 2} y="86" width="4" height="13" rx="2" fill={isDark ? "#9EA8C0" : "#8F8272"} />
          </g>
        ))}

        <text
          x="957"
          y="126"
          textAnchor="middle"
          fill="#FFFDF9"
          fontSize="15"
          fontWeight="700"
          letterSpacing="1.4"
          fontFamily="JetBrains Mono, monospace"
        >
          JAN 2027
        </text>

        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            const x = 896 + col * 27;
            const y = 160 + row * 22;
            const gradCell = row === 2 && col === 3;
            return gradCell ? (
              <g key={`${row}-${col}`}>
                <circle cx={x + 6} cy={y + 3} r="10" fill={accent} />
                <text
                  x={x + 6}
                  y={y + 6.5}
                  textAnchor="middle"
                  fill={isDark ? "#151822" : "#FFFDF9"}
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  27
                </text>
              </g>
            ) : (
              <rect
                key={`${row}-${col}`}
                x={x}
                y={y}
                width="12"
                height="5.5"
                rx="2"
                fill={isDark ? "#39425A" : "#E5DCCF"}
              />
            );
          })
        )}

        <rect
          x="864"
          y="224"
          width="36"
          height="36"
          rx="2"
          transform="rotate(-8 882 242)"
          fill="#FDE68A"
          stroke="rgba(0,0,0,0.12)"
        />
        <line x1="872" y1="238" x2="892" y2="235" stroke="#92400E" strokeWidth="1.5" opacity="0.6" />
        <line x1="873" y1="245" x2="889" y2="243" stroke="#92400E" strokeWidth="1.5" opacity="0.45" />
      </g>

      {/* ---------- 4. LAPTOP (Center Desk) -> Projects & Terminal ---------- */}
      <g
        className="desk-prop"
        role="button"
        tabIndex={0}
        aria-label="Laptop: Open Projects and Interactive Terminal"
        onClick={() => openObject("laptop")}
        onKeyDown={(e) => keyTrigger(e, () => openObject("laptop"))}
        onMouseEnter={() => onHover("laptop")}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover("laptop")}
        onBlur={() => onHover(null)}
      >
        <ellipse
          cx="625"
          cy="362"
          rx="145"
          ry="82"
          fill={isDark ? "rgba(116, 178, 152, 0.16)" : "rgba(200, 109, 68, 0.06)"}
          pointerEvents="none"
        />

        <rect
          x="506"
          y="272"
          width="238"
          height="148"
          rx="10"
          fill={isDark ? "#10141F" : "#22262E"}
          stroke={isPropActive("laptop") ? accent : isDark ? "#3D4761" : "#3E434E"}
          strokeWidth={isPropActive("laptop") ? 2.6 : 1.8}
        />
        <circle cx="625" cy="279" r="2" fill="#4B5563" />

        <rect
          x="516"
          y="285"
          width="218"
          height="124"
          rx="5"
          fill={isDark ? "#141A29" : "#212736"}
        />

        <circle cx="528" cy="296" r="2.8" fill="#E06C75" />
        <circle cx="538" cy="296" r="2.8" fill="#E8B85C" />
        <circle cx="548" cy="296" r="2.8" fill="#6FA88E" />
        <line x1="516" y1="305" x2="734" y2="305" stroke="rgba(255,255,255,0.08)" />

        <rect x="528" y="316" width="44" height="5.5" rx="2" fill="#E8B85C" opacity="0.9" />
        <rect x="578" y="316" width="80" height="5.5" rx="2" fill="#6FA88E" opacity="0.85" />
        <rect x="540" y="329" width="118" height="4.5" rx="2" fill="#94A3B8" opacity="0.55" />
        <rect x="540" y="340" width="90" height="4.5" rx="2" fill="#94A3B8" opacity="0.4" />

        <rect x="528" y="356" width="60" height="36" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
        <rect x="595" y="356" width="60" height="36" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
        <rect x="662" y="356" width="60" height="36" rx="4" fill="rgba(232,184,92,0.16)" stroke="rgba(232,184,92,0.45)" />

        <text x="672" y="378" fill="#E8B85C" fontSize="11" fontFamily="JetBrains Mono, monospace">
          &gt;_
        </text>
        <rect x="689" y="368" width="6" height="11" rx="1" fill="#E8B85C" className="animate-cursor-blink" />

        <path
          d="M 488 420 L 762 420 L 752 435 L 498 435 Z"
          fill={isDark ? "#333B4F" : "#C9C3B8"}
          stroke={isDark ? "#4A5570" : "#AAA397"}
          strokeWidth="1.2"
        />
        <rect x="602" y="422" width="46" height="4" rx="2" fill={isDark ? "#1C2130" : "#9E978C"} />
        <circle cx="734" cy="427" r="2.2" fill="#6EE7B7" className="animate-led" />
      </g>

      {/* ---------- 5. POSTCARD (Left of Laptop) -> Contact Me ---------- */}
      <g
        className="desk-prop"
        role="button"
        tabIndex={0}
        aria-label="Desk Postcard: Open Contact and Socials"
        onClick={() => openObject("contact")}
        onKeyDown={(e) => keyTrigger(e, () => openObject("contact"))}
        onMouseEnter={() => onHover("contact")}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover("contact")}
        onBlur={() => onHover(null)}
      >
        <ellipse cx="388" cy="437" rx="58" ry="6" fill="rgba(0,0,0,0.22)" />
        <rect
          x="336"
          y="390"
          width="104"
          height="46"
          rx="5"
          fill={isDark ? "#252B3B" : "#FFFDF9"}
          stroke={isPropActive("contact") ? accent : isDark ? "#46506B" : "#CFC3B4"}
          strokeWidth={isPropActive("contact") ? 2.2 : 1.5}
        />
        <line x1="388" y1="398" x2="388" y2="428" stroke={isDark ? "#3C4660" : "#DED5C8"} strokeWidth="1.2" />
        <rect x="346" y="402" width="32" height="3.5" rx="1.5" fill={isDark ? "#596582" : "#CFC5B8"} />
        <rect x="346" y="410" width="26" height="3.5" rx="1.5" fill={isDark ? "#596582" : "#CFC5B8"} />
        <rect x="346" y="418" width="28" height="3.5" rx="1.5" fill={isDark ? "#596582" : "#CFC5B8"} />
        <rect x="415" y="396" width="17" height="20" rx="2" fill={accent} />
      </g>

      {/* ---------- 6. NOTEBOOK (Right of Laptop) -> Experience & Resume ---------- */}
      <g
        className="desk-prop"
        role="button"
        tabIndex={0}
        aria-label="Desk Notebook: Open Experience and Resume"
        onClick={() => openObject("notebook")}
        onKeyDown={(e) => keyTrigger(e, () => openObject("notebook"))}
        onMouseEnter={() => onHover("notebook")}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover("notebook")}
        onBlur={() => onHover(null)}
      >
        <ellipse cx="834" cy="437" rx="64" ry="7" fill="rgba(0,0,0,0.24)" />
        <rect
          x="774"
          y="415"
          width="118"
          height="21"
          rx="4"
          fill={isDark ? "#324942" : "#4E7A66"}
          stroke={isPropActive("notebook") ? accent : "none"}
          strokeWidth="2"
        />
        <rect
          x="782"
          y="394"
          width="102"
          height="21"
          rx="4"
          fill={isDark ? "#2F374B" : "#D6C5AF"}
          stroke={isDark ? "#4A546E" : "#B59F85"}
          strokeWidth="1.2"
        />
        <rect x="790" y="400" width="86" height="9" rx="2" fill={isDark ? "#E5E2DC" : "#FFFDF9"} />
        <rect x="854" y="387" width="16" height="10" rx="2" fill={accent} />
        <rect x="790" y="388" width="56" height="4.5" rx="2.2" fill={isDark ? "#E8B85C" : "#2D323E"} />
      </g>

      {/* ---------- 7. DESK COFFEE MUG WITH ANIMATED STEAM ---------- */}
      <g pointerEvents="none">
        <path
          d="M 464 388 Q 460 378 466 370"
          fill="none"
          stroke={isDark ? "rgba(232,238,250,0.55)" : "rgba(130,115,100,0.45)"}
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-steam"
        />
        <path
          d="M 474 386 Q 478 375 472 366"
          fill="none"
          stroke={isDark ? "rgba(232,238,250,0.45)" : "rgba(130,115,100,0.35)"}
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-steam"
          style={{ animationDelay: "1.4s" }}
        />
        <rect x="456" y="405" width="26" height="30" rx="4" fill={isDark ? "#D9D4C9" : "#FFFDF9"} stroke={isDark ? "#667085" : "#D1C7B8"} strokeWidth="1.2" />
        <path d="M 482 411 Q 492 411 492 419 Q 492 427 482 427" fill="none" stroke={isDark ? "#D9D4C9" : "#FFFDF9"} strokeWidth="3.2" />
      </g>

      {/* ---------- 8. NIGHT-ONLY FLICKERING DESK CANDLE ---------- */}
      <g pointerEvents="none">
        {isDark && (
          <circle cx="924" cy="396" r="34" fill="rgba(255, 190, 88, 0.22)" className="animate-candle" />
        )}
        <rect x="914" y="410" width="20" height="26" rx="3" fill={isDark ? "#E9DFC9" : "#F3EBDC"} stroke="rgba(0,0,0,0.12)" />
        <line x1="924" y1="406" x2="924" y2="410" stroke="#374151" strokeWidth="1.4" />
        {isDark && (
          <path
            d="M 924 391 C 929 398, 929 405, 924 406 C 919 405, 919 398, 924 391 Z"
            fill="#FBBF24"
            className="animate-candle"
          />
        )}
      </g>

      {/* ---------- 9. DESK VINYL SPEAKER (Ambient Audio Toggle) ---------- */}
      <g
        className="desk-prop"
        role="button"
        tabIndex={0}
        aria-label={`Desk Speaker: Ambient audio is ${ambientSound}. Click to switch between Off, Lo-Fi, and Rain.`}
        onClick={cycleAmbientSound}
        onKeyDown={(e) => keyTrigger(e, cycleAmbientSound)}
        onMouseEnter={() => onHover("speaker")}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover("speaker")}
        onBlur={() => onHover(null)}
      >
        <rect
          x="278"
          y="394"
          width="44"
          height="42"
          rx="6"
          fill={isDark ? "#232A3A" : "#564538"}
          stroke={hoveredTarget === "speaker" || ambientSound !== "off" ? accent : "rgba(255,255,255,0.14)"}
          strokeWidth="1.6"
        />
        <circle cx="300" cy="417" r="12" fill={isDark ? "#151A26" : "#3A2E25"} stroke={isDark ? "#47526E" : "#806A58"} strokeWidth="1.5" />
        <circle cx="300" cy="417" r="4" fill={ambientSound !== "off" ? accent : "#6B7280"} />
        <circle cx="286" cy="401" r="2" fill={ambientSound !== "off" ? "#6EE7B7" : "#F59E0B"} className="animate-led" />

        {ambientSound !== "off" && (
          <g transform="translate(287, 376)">
            {[0, 7, 14, 21].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="0"
                width="3.5"
                height="13"
                rx="1.5"
                fill={accent}
                className="animate-soundbar"
                style={{ animationDelay: `${idx * 0.16}s` }}
              />
            ))}
          </g>
        )}
      </g>

      {lampOn && (
        <ellipse
          cx="385"
          cy="434"
          rx="120"
          ry="8"
          fill="rgba(255, 208, 114, 0.14)"
          pointerEvents="none"
        />
      )}
    </g>
  );
}
