import { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import type { AmbientSoundMode } from "../../types/portfolio";

export interface SceneCanvasVfxHandle {
  tryHitShootingStar: (clientX: number, clientY: number) => boolean;
}

interface SceneCanvasVfxProps {
  isDark: boolean;
  lampOn: boolean;
  ambientSound: AmbientSoundMode;
  paused: boolean;
  onWishTriggered: () => void;
}

interface RainStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  width: number;
  alpha: number;
  wind: number;
  depth: 0 | 1 | 2; // 0 = distant fine mist, 1 = mid, 2 = near glass
}

interface GlassBead {
  x: number; // normalized 0..1 across full stage
  y: number;
  r: number;
  vy: number;
  wobblePhase: number;
  sliding: boolean;
  trailY: number;
}

interface SplashParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  color: string;
}

interface TwinkleStar {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

// Pixel-exact glass polygons excluding curtains, center vertical mullion, horizontal transom & indoor plants
const UPPER_LEFT_PANE: [number, number][] = [
  [0.452, 0.312],
  [0.542, 0.292],
  [0.542, 0.656],
  [0.452, 0.654]
];

const UPPER_RIGHT_PANE: [number, number][] = [
  [0.563, 0.286],
  [0.846, 0.214],
  [0.846, 0.671],
  [0.563, 0.661]
];

const LOWER_LEFT_PANE: [number, number][] = [
  [0.452, 0.692],
  [0.542, 0.694],
  [0.542, 0.872],
  [0.452, 0.822]
];

// Stops neatly to the left of the indoor potted palm so rain never draws over indoor leaves
const LOWER_RIGHT_PANE: [number, number][] = [
  [0.563, 0.694],
  [0.706, 0.701],
  [0.678, 0.785],
  [0.708, 0.942],
  [0.563, 0.888]
];

const ALL_GLASS_PANES = [
  UPPER_LEFT_PANE,
  UPPER_RIGHT_PANE,
  LOWER_LEFT_PANE,
  LOWER_RIGHT_PANE
];

const UPPER_GLASS_PANES = [UPPER_LEFT_PANE, UPPER_RIGHT_PANE];

function clipPolygons(
  ctx: CanvasRenderingContext2D,
  polys: [number, number][][],
  w: number,
  h: number
) {
  ctx.beginPath();
  for (const poly of polys) {
    poly.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(px * w, py * h);
      else ctx.lineTo(px * w, py * h);
    });
    ctx.closePath();
  }
  ctx.clip();
}

export const SceneCanvasVfx = forwardRef<SceneCanvasVfxHandle, SceneCanvasVfxProps>(
  function SceneCanvasVfx({ isDark, lampOn, ambientSound, paused, onWishTriggered }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const shootingStarRef = useRef<ShootingStar | null>(null);
    const sparkleBurstRef = useRef<{ x: number; y: number; life: number } | null>(null);

    const isRaining = ambientSound === "rain";

    useImperativeHandle(
      ref,
      () => ({
        tryHitShootingStar(clientX: number, clientY: number) {
          const st = shootingStarRef.current;
          const canvas = canvasRef.current;
          if (!st || !canvas) return false;

          const rect = canvas.getBoundingClientRect();
          const cx = clientX - rect.left;
          const cy = clientY - rect.top;
          if (Math.hypot(cx - st.x, cy - st.y) < 75) {
            sparkleBurstRef.current = { x: st.x, y: st.y, life: 0 };
            shootingStarRef.current = null;
            onWishTriggered();
            return true;
          }
          return false;
        }
      }),
      [onWishTriggered]
    );

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas || paused) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let rafId = 0;
      let width = 1280;
      let height = 720;

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(rect.width, 320);
        height = Math.max(rect.height, 180);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);

      // 1. Three depth planes of realistic thin rainfall strictly spanning the exterior window
      const spawnStreak = (depth: 0 | 1 | 2, randomY: boolean): RainStreak => {
        const x = (0.44 + Math.random() * 0.45) * width;
        const y = randomY
          ? (0.18 + Math.random() * 0.74) * height
          : (0.16 + Math.random() * 0.08) * height;

        if (depth === 0) {
          // Distant atmospheric rain sheet (very fine, subtle)
          return {
            x,
            y,
            len: 10 + Math.random() * 12,
            speed: 4.8 + Math.random() * 2.4,
            width: 0.55,
            alpha: 0.1 + Math.random() * 0.12,
            wind: 0.15,
            depth
          };
        }
        if (depth === 1) {
          // Mid-ground rain streaks
          return {
            x,
            y,
            len: 18 + Math.random() * 18,
            speed: 9.2 + Math.random() * 3.8,
            width: 0.85,
            alpha: 0.2 + Math.random() * 0.2,
            wind: 0.17,
            depth
          };
        }
        // Close-outside-glass crisp needles
        return {
          x,
          y,
          len: 26 + Math.random() * 24,
          speed: 14.5 + Math.random() * 5.2,
          width: 1.15,
          alpha: 0.34 + Math.random() * 0.26,
          wind: 0.19,
          depth
        };
      };

      const streaks: RainStreak[] = [
        ...Array.from({ length: 85 }, () => spawnStreak(0, true)),
        ...Array.from({ length: 65 }, () => spawnStreak(1, true)),
        ...Array.from({ length: 32 }, () => spawnStreak(2, true))
      ];

      // 2. Refractive water beads clinging to / trickling down the exterior glass surface
      const glassBeads: GlassBead[] = Array.from({ length: 28 }, () => {
        const x = 0.458 + Math.random() * 0.38;
        const y = 0.24 + Math.random() * 0.4;
        return {
          x,
          y,
          r: 1.1 + Math.random() * 1.9,
          vy: 0,
          wobblePhase: Math.random() * Math.PI * 2,
          sliding: Math.random() < 0.18,
          trailY: y
        };
      });

      const splashes: SplashParticle[] = [];

      // 3. Subtle interior bokeh dust motes
      const motes: DustMote[] = Array.from({ length: 20 }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
        color: i % 3 === 0 ? "#6BEBFF" : i % 3 === 1 ? "#FF92C2" : "#FFE6A8"
      }));

      // 4. Twinkling night stars inside upper glass panes
      const stars: TwinkleStar[] = Array.from({ length: 24 }, () => ({
        x: (0.46 + Math.random() * 0.38) * width,
        y: (0.23 + Math.random() * 0.22) * height,
        r: 0.75 + Math.random() * 1.25,
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.025
      }));

      let frame = 0;

      const tick = () => {
        frame += 1;
        ctx.clearRect(0, 0, width, height);

        // ---------- CLEAR NIGHT SKY STARS & SHOOTING STARS (UPPER PANES ONLY) ----------
        if (isDark && !isRaining) {
          ctx.save();
          clipPolygons(ctx, UPPER_GLASS_PANES, width, height);

          stars.forEach((s) => {
            const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(frame * s.speed + s.phase));
            ctx.fillStyle = `rgba(255, 248, 224, ${twinkle.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          });

          if (!shootingStarRef.current && frame % 390 === 90) {
            shootingStarRef.current = {
              x: (0.72 + Math.random() * 0.11) * width,
              y: (0.24 + Math.random() * 0.1) * height,
              vx: -4.5,
              vy: 2.0,
              life: 0,
              maxLife: 54
            };
          }

          const st = shootingStarRef.current;
          if (st) {
            st.x += st.vx;
            st.y += st.vy;
            st.life += 1;
            const p = st.life / st.maxLife;
            const opacity = p < 0.2 ? p * 5 : (1 - p) * 1.25;

            const grad = ctx.createLinearGradient(
              st.x,
              st.y,
              st.x - st.vx * 11,
              st.y - st.vy * 11
            );
            grad.addColorStop(0, `rgba(255, 252, 232, ${Math.max(0, opacity)})`);
            grad.addColorStop(1, "rgba(255, 252, 232, 0)");

            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(st.x, st.y);
            ctx.lineTo(st.x - st.vx * 11, st.y - st.vy * 11);
            ctx.stroke();

            ctx.fillStyle = `rgba(255, 255, 245, ${Math.max(0, opacity)})`;
            ctx.beginPath();
            ctx.arc(st.x, st.y, 2.2, 0, Math.PI * 2);
            ctx.fill();

            if (st.life >= st.maxLife) shootingStarRef.current = null;
          }

          const burst = sparkleBurstRef.current;
          if (burst) {
            burst.life += 1;
            const alpha = Math.max(0, 1 - burst.life / 30);
            const radius = 6 + burst.life * 1.3;
            ctx.strokeStyle = `rgba(255, 234, 150, ${alpha})`;
            ctx.lineWidth = 1.6;
            for (let i = 0; i < 8; i++) {
              const a = (i * Math.PI) / 4;
              ctx.beginPath();
              ctx.moveTo(burst.x + Math.cos(a) * radius * 0.35, burst.y + Math.sin(a) * radius * 0.35);
              ctx.lineTo(burst.x + Math.cos(a) * radius, burst.y + Math.sin(a) * radius);
              ctx.stroke();
            }
            if (burst.life >= 30) sparkleBurstRef.current = null;
          }

          ctx.restore();
        }

        // ---------- REALISTIC EXTERIOR WINDOW RAINFALL (STRICTLY CLIPPED TO 4 GLASS PANES) ----------
        if (isRaining) {
          ctx.save();
          clipPolygons(ctx, ALL_GLASS_PANES, width, height);

          // 1. Subtle atmospheric overcast tint strictly outside the glass
          const overcastGrad = ctx.createLinearGradient(0, height * 0.2, 0, height * 0.9);
          if (isDark) {
            overcastGrad.addColorStop(0, "rgba(18, 32, 72, 0.28)");
            overcastGrad.addColorStop(1, "rgba(38, 56, 98, 0.18)");
          } else {
            overcastGrad.addColorStop(0, "rgba(58, 82, 118, 0.34)");
            overcastGrad.addColorStop(0.55, "rgba(88, 112, 142, 0.24)");
            overcastGrad.addColorStop(1, "rgba(120, 140, 162, 0.16)");
          }
          ctx.fillStyle = overcastGrad;
          ctx.fillRect(width * 0.44, height * 0.2, width * 0.42, height * 0.76);

          // 2. Multi-depth tapered rainfall needles
          ctx.lineCap = "round";
          const baseColor = isDark ? "196, 228, 255" : "240, 248, 255";

          for (const d of streaks) {
            d.x -= d.speed * d.wind;
            d.y += d.speed;

            // Spawn delicate micro-spray droplets when near-layer rain hits the outer transom ledge
            const ledgeY = height * (0.654 + ((d.x / width) - 0.45) * 0.04);
            if (
              d.depth === 2 &&
              Math.abs(d.y - ledgeY) < d.speed * 0.75 &&
              Math.random() < 0.24 &&
              splashes.length < 36
            ) {
              const count = 2 + Math.floor(Math.random() * 2);
              for (let k = 0; k < count; k++) {
                splashes.push({
                  x: d.x,
                  y: ledgeY - 1,
                  vx: (Math.random() - 0.5) * 1.9,
                  vy: -1.2 - Math.random() * 1.6,
                  life: 0,
                  maxLife: 11 + Math.floor(Math.random() * 8)
                });
              }
            }

            if (d.y > height * 0.95 || d.x < width * 0.43) {
              const respawn = spawnStreak(d.depth, false);
              d.x = respawn.x;
              d.y = respawn.y;
            }

            const tailX = d.x + d.len * d.wind;
            const tailY = d.y - d.len;

            if (d.depth === 0) {
              ctx.strokeStyle = `rgba(${baseColor}, ${d.alpha})`;
            } else {
              // Gradient fade from translucent tail to brighter droplet tip
              const dropGrad = ctx.createLinearGradient(tailX, tailY, d.x, d.y);
              dropGrad.addColorStop(0, `rgba(${baseColor}, 0)`);
              dropGrad.addColorStop(0.7, `rgba(${baseColor}, ${(d.alpha * 0.65).toFixed(3)})`);
              dropGrad.addColorStop(1, `rgba(${baseColor}, ${d.alpha.toFixed(3)})`);
              ctx.strokeStyle = dropGrad;
            }

            ctx.lineWidth = d.width;
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(d.x, d.y);
            ctx.stroke();
          }

          // 3. Ballistic micro-spray particles bouncing off the outer transom sill
          for (let i = splashes.length - 1; i >= 0; i--) {
            const p = splashes[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.22; // gentle gravity arc
            p.life += 1;

            if (p.life >= p.maxLife) {
              splashes.splice(i, 1);
              continue;
            }

            const alpha = (1 - p.life / p.maxLife) * (isDark ? 0.58 : 0.72);
            ctx.fillStyle = `rgba(${baseColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.05, 0, Math.PI * 2);
            ctx.fill();
          }

          // 4. Exterior glass water beads (clinging droplets + occasional slow gravity trickle)
          for (const b of glassBeads) {
            if (!b.sliding && Math.random() < 0.0022) {
              b.sliding = true;
              b.vy = 0.0005 + Math.random() * 0.0009;
              b.trailY = b.y;
            }

            if (b.sliding) {
              b.y += b.vy;
              b.x += Math.sin(frame * 0.09 + b.wobblePhase) * 0.00018;
              b.trailY += (b.y - b.trailY) * 0.06;

              if (b.y > 0.665) {
                b.y = 0.23 + Math.random() * 0.22;
                b.x = 0.458 + Math.random() * 0.38;
                b.sliding = false;
                b.vy = 0;
                b.trailY = b.y;
              }
            }

            const bx = b.x * width;
            const by = b.y * height;

            // Faint damp streak behind sliding droplet
            if (b.sliding) {
              const trailGrad = ctx.createLinearGradient(bx, b.trailY * height, bx, by);
              trailGrad.addColorStop(0, `rgba(${baseColor}, 0)`);
              trailGrad.addColorStop(1, `rgba(${baseColor}, 0.24)`);
              ctx.strokeStyle = trailGrad;
              ctx.lineWidth = Math.max(0.9, b.r * 0.75);
              ctx.beginPath();
              ctx.moveTo(bx, b.trailY * height);
              ctx.lineTo(bx, by);
              ctx.stroke();
            }

            // Tiny dark underside refraction shadow + crisp bright top-left highlight
            ctx.fillStyle = isDark ? "rgba(10, 18, 42, 0.36)" : "rgba(35, 55, 86, 0.28)";
            ctx.beginPath();
            ctx.ellipse(bx, by + 0.5, b.r * 0.9, b.r * 1.15, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = isDark ? "rgba(214, 240, 255, 0.65)" : "rgba(255, 255, 255, 0.78)";
            ctx.beginPath();
            ctx.arc(bx - b.r * 0.25, by - b.r * 0.25, Math.max(0.55, b.r * 0.42), 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }

        // ---------- GENTLE INTERIOR FLOATING DUST MOTES ----------
        motes.forEach((m) => {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;

          const pulse = 0.18 + 0.44 * (0.5 + 0.5 * Math.sin(frame * 0.022 + m.phase));
          const boost = lampOn || !isDark ? 1 : 0.42;
          ctx.globalAlpha = pulse * boost;
          ctx.fillStyle = isDark ? m.color : "#FFFDF4";
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        window.cancelAnimationFrame(rafId);
        observer.disconnect();
      };
    }, [isDark, lampOn, isRaining, paused]);

    return (
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    );
  }
);
