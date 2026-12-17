import { useEffect, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useScene } from "../../context/SceneContext";

interface WindowSkyProps {
  onCelestialHover: (label: string | null) => void;
}

const NIGHT_STARS = [
  { cx: 112, cy: 110, r: 1.9, delay: "0s" },
  { cx: 146, cy: 102, r: 1.4, delay: "0.7s" },
  { cx: 176, cy: 126, r: 2.2, delay: "1.3s" },
  { cx: 214, cy: 106, r: 1.6, delay: "0.4s" },
  { cx: 256, cy: 148, r: 1.5, delay: "1.9s" },
  { cx: 128, cy: 158, r: 1.8, delay: "1.1s" },
  { cx: 202, cy: 162, r: 1.4, delay: "2.3s" },
  { cx: 158, cy: 184, r: 1.6, delay: "0.9s" }
];

const RAINDROPS = [
  { x: 100, len: 22, delay: "0s", dur: "0.82s", w: 1.7 },
  { x: 118, len: 18, delay: "0.35s", dur: "0.96s", w: 1.4 },
  { x: 134, len: 26, delay: "0.15s", dur: "0.78s", w: 1.9 },
  { x: 150, len: 20, delay: "0.62s", dur: "0.90s", w: 1.5 },
  { x: 168, len: 24, delay: "0.24s", dur: "0.84s", w: 1.8 },
  { x: 184, len: 17, delay: "0.51s", dur: "0.98s", w: 1.4 },
  { x: 202, len: 25, delay: "0.08s", dur: "0.80s", w: 1.9 },
  { x: 218, len: 19, delay: "0.42s", dur: "0.92s", w: 1.5 },
  { x: 236, len: 24, delay: "0.70s", dur: "0.86s", w: 1.8 },
  { x: 252, len: 21, delay: "0.29s", dur: "0.88s", w: 1.6 },
  { x: 270, len: 25, delay: "0.55s", dur: "0.80s", w: 1.8 },
  { x: 286, len: 18, delay: "0.18s", dur: "0.94s", w: 1.5 },
  { x: 110, len: 16, delay: "0.78s", dur: "1.02s", w: 1.3 },
  { x: 160, len: 22, delay: "0.46s", dur: "0.86s", w: 1.6 },
  { x: 226, len: 20, delay: "0.12s", dur: "0.90s", w: 1.6 },
  { x: 262, len: 23, delay: "0.66s", dur: "0.84s", w: 1.7 }
];

const RAIN_SPLASHES = [
  { cx: 112, delay: "0.2s" },
  { cx: 156, delay: "0.65s" },
  { cx: 204, delay: "0.1s" },
  { cx: 248, delay: "0.8s" },
  { cx: 276, delay: "0.45s" }
];

export function WindowSky({ onCelestialHover }: WindowSkyProps) {
  const { isDark, isTransitioningTheme, ambientSound, transitionTheme, triggerWish } = useScene();
  const [shootingStarKey, setShootingStarKey] = useState(0);
  const [showShootingStar, setShowShootingStar] = useState(false);
  const [sparkle, setSparkle] = useState(false);

  const isRaining = ambientSound === "rain";

  useEffect(() => {
    if (!isDark || isRaining) {
      setShowShootingStar(false);
      return;
    }

    const spawn = () => {
      setShootingStarKey((k) => k + 1);
      setShowShootingStar(true);
      window.setTimeout(() => setShowShootingStar(false), 2100);
    };

    const initialTimer = window.setTimeout(spawn, 2600);
    const interval = window.setInterval(spawn, 9500);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [isDark, isRaining]);

  const handleKeyToggle = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      transitionTheme();
    }
  };

  const handleShootingStarClick = () => {
    setSparkle(true);
    triggerWish();
    window.setTimeout(() => setSparkle(false), 750);
  };

  const skyTop = isTransitioningTheme
    ? isDark
      ? "#5E4378"
      : "#E6A56E"
    : isDark
      ? isRaining
        ? "#0A1022"
        : "#0C1329"
      : isRaining
        ? "#5D768E"
        : "#86B8DC";

  const skyMid = isTransitioningTheme
    ? isDark
      ? "#3B2D5C"
      : "#F3C38F"
    : isDark
      ? isRaining
        ? "#141D36"
        : "#182242"
      : isRaining
        ? "#7E95A8"
        : "#C8DEC9";

  const skyBottom = isTransitioningTheme
    ? isDark
      ? "#241E3E"
      : "#F7DFC2"
    : isDark
      ? isRaining
        ? "#1E2945"
        : "#253052"
      : isRaining
        ? "#B4C2CC"
        : "#F3DEC2";

  return (
    <g>
      <defs>
        <linearGradient id="dynamic-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} style={{ transition: "stop-color 1.2s ease" }} />
          <stop offset="55%" stopColor={skyMid} style={{ transition: "stop-color 1.2s ease" }} />
          <stop offset="100%" stopColor={skyBottom} style={{ transition: "stop-color 1.2s ease" }} />
        </linearGradient>

        <linearGradient id="daylight-beam" x1="0" y1="0" x2="1" y2="1">
          <stop
            offset="0%"
            stopColor={
              isDark
                ? "rgba(154, 186, 248, 0.14)"
                : isRaining
                  ? "rgba(210, 226, 240, 0.18)"
                  : "rgba(255, 241, 198, 0.36)"
            }
          />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        <clipPath id="window-pane-clip">
          <rect x="86" y="84" width="208" height="194" rx="6" />
        </clipPath>
      </defs>

      <rect
        x="76"
        y="74"
        width="228"
        height="214"
        rx="10"
        fill={isDark ? "#23293B" : "#FFFDF9"}
        stroke={isDark ? "#3A445E" : "#CFC3B4"}
        strokeWidth="2"
      />

      <rect x="86" y="84" width="208" height="194" rx="6" fill="url(#dynamic-sky)" />

      <g clipPath="url(#window-pane-clip)">
        {/* Zero-re-render GPU parallax starfield driven by CSS custom properties */}
        {isDark && (
          <g
            opacity={isRaining ? 0.3 : 1}
            style={{
              transform: "translate3d(calc(var(--px, 0) * 8px), calc(var(--py, 0) * 6px), 0)",
              transition: "transform 180ms ease-out, opacity 500ms ease"
            }}
          >
            {NIGHT_STARS.map((s, idx) => (
              <circle
                key={idx}
                cx={s.cx}
                cy={s.cy}
                r={s.r}
                fill="#FFF7DC"
                className="animate-twinkle"
                style={{ animationDelay: s.delay }}
              />
            ))}
          </g>
        )}

        {isDark && showShootingStar && (
          <g
            key={shootingStarKey}
            onClick={handleShootingStarClick}
            role="button"
            tabIndex={0}
            aria-label="Click the shooting star to make a wish"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleShootingStarClick();
            }}
            className="animate-shooting-star cursor-pointer"
          >
            <circle cx="242" cy="110" r="22" fill="transparent" />
            <line
              x1="242"
              y1="110"
              x2="278"
              y2="90"
              stroke="rgba(255,248,220,0.85)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="242" cy="110" r="3" fill="#FFFDF2" />
          </g>
        )}

        {sparkle && (
          <g transform="translate(185, 145)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="0"
                x2="0"
                y2="-14"
                stroke="#FDE68A"
                strokeWidth="2"
                strokeLinecap="round"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        )}

        <g
          className="animate-cloud-drift"
          opacity={isRaining ? (isDark ? 0.55 : 0.92) : isDark ? 0.2 : 0.86}
        >
          <rect
            x="98"
            y="104"
            width="64"
            height="18"
            rx="9"
            fill={isRaining ? (isDark ? "#465578" : "#CBD5E1") : isDark ? "#6B7CA6" : "#FFFFFF"}
          />
          <circle
            cx="120"
            cy="102"
            r="11"
            fill={isRaining ? (isDark ? "#465578" : "#CBD5E1") : isDark ? "#6B7CA6" : "#FFFFFF"}
          />
          <circle
            cx="140"
            cy="106"
            r="9"
            fill={isRaining ? (isDark ? "#465578" : "#CBD5E1") : isDark ? "#6B7CA6" : "#FFFFFF"}
          />
        </g>

        <AnimatePresence mode="wait">
          {!isDark ? (
            <motion.g
              key="sun"
              initial={{ x: -75, y: 120, opacity: 0, scale: 0.85 }}
              animate={{ x: 0, y: 0, opacity: isRaining ? 0.72 : 1, scale: 1 }}
              exit={{ x: 65, y: 140, opacity: 0, scale: 0.85 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              role="button"
              tabIndex={0}
              aria-label="Sun outside window: Switch to Night mode"
              onClick={() => transitionTheme("night")}
              onKeyDown={handleKeyToggle}
              onMouseEnter={() => onCelestialHover("Switch to Night")}
              onMouseLeave={() => onCelestialHover(null)}
              onFocus={() => onCelestialHover("Switch to Night")}
              onBlur={() => onCelestialHover(null)}
              className="cursor-pointer outline-none"
            >
              <circle cx="240" cy="130" r="32" fill="rgba(255, 224, 128, 0.34)" className="animate-halo" />
              <circle cx="240" cy="130" r="21" fill="#FFE07D" stroke="#FFF4C2" strokeWidth="2" />
            </motion.g>
          ) : (
            <motion.g
              key="moon"
              initial={{ x: -70, y: 130, opacity: 0, scale: 0.85 }}
              animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              exit={{ x: 70, y: 135, opacity: 0, scale: 0.85 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              role="button"
              tabIndex={0}
              aria-label="Moon outside window: Switch to Day mode"
              onClick={() => transitionTheme("day")}
              onKeyDown={handleKeyToggle}
              onMouseEnter={() => onCelestialHover("Switch to Day")}
              onMouseLeave={() => onCelestialHover(null)}
              onFocus={() => onCelestialHover("Switch to Day")}
              onBlur={() => onCelestialHover(null)}
              className="cursor-pointer outline-none"
            >
              <circle cx="240" cy="130" r="31" fill="rgba(186, 210, 255, 0.22)" className="animate-halo" />
              <circle cx="240" cy="130" r="19" fill="#F4EAC6" />
              <circle cx="249" cy="124" r="16" fill={skyTop} />
            </motion.g>
          )}
        </AnimatePresence>

        <path
          d="M 82 280 L 136 226 L 184 246 L 236 212 L 298 250 L 298 282 Z"
          fill={isDark ? "#11172B" : isRaining ? "#687D8C" : "#8FA9AB"}
          opacity={isDark ? 0.96 : 0.7}
        />

        {isDark && (
          <g>
            {[
              { x: 118, y: 262 },
              { x: 130, y: 256 },
              { x: 146, y: 266 },
              { x: 204, y: 264 },
              { x: 218, y: 258 },
              { x: 248, y: 264 },
              { x: 266, y: 268 }
            ].map((w, i) => (
              <rect key={i} x={w.x} y={w.y} width="3" height="4" rx="0.5" fill="#FBBF24" opacity="0.72" />
            ))}
            {!isRaining && (
              <>
                <circle cx="114" cy="236" r="2" fill="#FDE68A" className="animate-firefly" />
                <circle
                  cx="262"
                  cy="228"
                  r="1.8"
                  fill="#FDE68A"
                  className="animate-firefly"
                  style={{ animationDelay: "1.9s" }}
                />
              </>
            )}
          </g>
        )}

        {isRaining && (
          <g pointerEvents="none" aria-hidden="true">
            <rect
              x="86"
              y="84"
              width="208"
              height="194"
              fill={isDark ? "rgba(130, 172, 235, 0.08)" : "rgba(215, 232, 246, 0.16)"}
            />

            {RAINDROPS.map((drop, idx) => (
              <line
                key={idx}
                x1={drop.x}
                y1={84}
                x2={drop.x - 5}
                y2={84 + drop.len}
                stroke={isDark ? "#BFDBFE" : "#F0F9FF"}
                strokeOpacity={isDark ? 0.78 : 0.88}
                strokeWidth={drop.w}
                strokeLinecap="round"
                className="animate-rain"
                style={{
                  animationDelay: drop.delay,
                  animationDuration: drop.dur
                }}
              />
            ))}

            {RAIN_SPLASHES.map((sp, idx) => (
              <ellipse
                key={idx}
                cx={sp.cx}
                cy={275}
                rx="5"
                ry="1.8"
                fill="none"
                stroke={isDark ? "#BFDBFE" : "#FFFFFF"}
                strokeWidth="1.2"
                className="animate-splash"
                style={{ animationDelay: sp.delay }}
              />
            ))}
          </g>
        )}
      </g>

      <line x1="190" y1="84" x2="190" y2="278" stroke={isDark ? "#23293B" : "#FFFDF9"} strokeWidth="5" pointerEvents="none" />
      <line x1="86" y1="184" x2="294" y2="184" stroke={isDark ? "#23293B" : "#FFFDF9"} strokeWidth="5" pointerEvents="none" />

      {isDark && (
        <g pointerEvents="none">
          <path
            d="M 76 76 Q 134 94 190 78 Q 246 94 304 76"
            fill="none"
            stroke="rgba(255, 224, 160, 0.35)"
            strokeWidth="1.2"
          />
          {[94, 126, 158, 190, 222, 254, 286].map((cx, i) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy={i % 2 === 0 ? 84 : 88}
                r="6.5"
                fill="rgba(246, 196, 98, 0.25)"
                className="animate-led"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <circle cx={cx} cy={i % 2 === 0 ? 84 : 88} r="2.2" fill="#FFE8A3" />
            </g>
          ))}
        </g>
      )}

      <rect x="68" y="282" width="244" height="12" rx="4" fill={isDark ? "#2E364C" : "#EFE8DC"} />

      <polygon
        points="86,294 294,294 560,552 225,552"
        fill="url(#daylight-beam)"
        pointerEvents="none"
      />
      {[
        { cx: 235, cy: 332, r: 2.2, delay: "0s" },
        { cx: 302, cy: 374, r: 1.7, delay: "1.6s" },
        { cx: 274, cy: 416, r: 2.0, delay: "3.0s" },
        { cx: 412, cy: 344, r: 1.6, delay: "2.2s" }
      ].map((m, i) => (
        <circle
          key={i}
          cx={m.cx}
          cy={m.cy}
          r={m.r}
          fill={isDark ? "#BFD4FF" : "#FFFDF4"}
          className="animate-dust"
          style={{ animationDelay: m.delay }}
          pointerEvents="none"
        />
      ))}
    </g>
  );
}
