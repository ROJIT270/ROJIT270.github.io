import type { KeyboardEvent } from "react";
import { useScene } from "../../context/SceneContext";

interface DeskLampProps {
  onHoverChange: (hovered: boolean) => void;
}

export function DeskLamp({ onHoverChange }: DeskLampProps) {
  const { isDark, lampOn, toggleLamp } = useScene();

  const onKeyDown = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleLamp();
    }
  };

  return (
    <g
      className="desk-prop"
      role="button"
      tabIndex={0}
      aria-pressed={lampOn}
      aria-label={`Desk Lamp: Turn warm desk light ${lampOn ? "off" : "on"}`}
      onClick={toggleLamp}
      onKeyDown={onKeyDown}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
    >
      <defs>
        <radialGradient id="lamp-warm-pool" cx="50%" cy="20%" r="75%">
          <stop offset="0%" stopColor="rgba(255, 208, 114, 0.44)" />
          <stop offset="55%" stopColor="rgba(232, 168, 72, 0.16)" />
          <stop offset="100%" stopColor="rgba(232, 168, 72, 0)" />
        </radialGradient>
      </defs>

      {/* Localized warm radial desk cone — independent of Day/Night sky */}
      {lampOn && (
        <g pointerEvents="none">
          <polygon
            points="242,334 456,462 146,462"
            fill="url(#lamp-warm-pool)"
            style={{ opacity: isDark ? 1 : 0.55 }}
          />
          <ellipse
            cx="298"
            cy="444"
            rx="145"
            ry="16"
            fill="rgba(248, 198, 98, 0.24)"
          />
        </g>
      )}

      {/* Lamp base */}
      <ellipse cx="212" cy="437" rx="34" ry="7" fill="rgba(0,0,0,0.24)" />
      <path
        d="M 184 437 Q 184 422 212 422 Q 240 422 240 437 Z"
        fill={isDark ? "#2F374A" : "#3E434E"}
      />

      {/* Articulated arm */}
      <path
        d="M 208 424 L 194 358 L 244 316"
        fill="none"
        stroke={isDark ? "#8A94AC" : "#5D626E"}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="194" cy="358" r="5" fill={lampOn ? "#E8B85C" : "#8B93A4"} />

      {/* Lamp shade */}
      <path
        d="M 228 312 L 260 300 L 278 328 L 238 336 Z"
        fill={isDark ? "#C9963B" : "#C86D44"}
        stroke={isDark ? "#E8B85C" : "#A65330"}
        strokeWidth="1.5"
      />

      {/* Bulb */}
      <ellipse
        cx="256"
        cy="332"
        rx="12"
        ry="5"
        fill={lampOn ? "#FFF2B2" : isDark ? "#4A5266" : "#EAE4DA"}
      />
    </g>
  );
}
