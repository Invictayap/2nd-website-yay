"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ROSE_MAP } from "@/components/scene/sprites";
import {
  FIRE_COLORS,
  NATURAL_FADE_MS,
  POP_MS,
  SKIP_FADE_MS,
  TOTAL_MS,
  clamp,
  createBurnTimeline,
  easeOutBack,
  flameColor,
  type BurnCell,
} from "@/lib/burn";

const COLS = ROSE_MAP.rows[0].length;
const ROWS = ROSE_MAP.rows.length;

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  bornAt: number;
  life: number;
}

interface RoseIntroProps {
  /** Small hint shown under the rose, e.g. "click anywhere to skip". */
  skipHint: string;
  /** Called once the overlay has faded out (or immediately if no canvas). */
  onDone: () => void;
}

/** Choose a pixel size that keeps the whole rose comfortably on screen. */
function computeCellSize(): number {
  const byWidth = (window.innerWidth * 0.72) / COLS;
  const byHeight = (window.innerHeight * 0.62) / ROWS;
  return Math.max(8, Math.floor(Math.min(byWidth, byHeight)));
}

/**
 * Full-screen intro: a pixel rose pops in, catches fire from the stem upward
 * and burns away in flames and rising embers, then the overlay fades out to
 * reveal the room.
 *
 * The rose is rendered on a `<canvas>` from the same pixel grid used by every
 * other sprite, so every "pixel" is a square we can recolour per frame.
 * Any click or key press skips straight to the fade.
 */
export function RoseIntro({ skipHint, onDone }: RoseIntroProps): ReactNode {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const finishedRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const [fading, setFading] = useState(false);
  const [fadeMs, setFadeMs] = useState(NATURAL_FADE_MS);

  const beginFade = useCallback(
    (duration: number) => {
      if (finishedRef.current) {
        return;
      }
      finishedRef.current = true;
      setFadeMs(duration);
      setFading(true);
      fadeTimerRef.current = window.setTimeout(onDone, duration);
    },
    [onDone],
  );

  // Any key press skips the animation.
  useEffect(() => {
    const handleKeyDown = () => beginFade(SKIP_FADE_MS);
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [beginFade]);

  // Cancel the pending fade timer if we unmount mid-fade.
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      // No canvas support (e.g. jsdom in tests): skip straight to the room.
      onDone();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cell = computeCellSize();
    const cssWidth = cell * COLS;
    const cssHeight = cell * ROWS;
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;
    canvas.width = Math.floor(cssWidth * dpr);
    canvas.height = Math.floor(cssHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    const timeline = createBurnTimeline(ROSE_MAP.rows, ROSE_MAP.palette);
    const ignited = new Set<BurnCell>();
    const embers: Ember[] = [];
    let rafId = 0;
    const startedAt = performance.now();

    const drawPixel = (x: number, y: number, color: string, size = 1, alpha = 1) => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.round(x * cell),
        Math.round(y * cell),
        Math.ceil(cell * size),
        Math.ceil(cell * size),
      );
    };

    const spawnEmbers = (burning: BurnCell, time: number) => {
      const count = 1 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i += 1) {
        embers.push({
          x: burning.x + Math.random() * 0.8,
          y: burning.y + Math.random() * 0.4,
          vx: (Math.random() - 0.5) * 0.008,
          vy: -(0.006 + Math.random() * 0.012),
          bornAt: time,
          life: 450 + Math.random() * 450,
        });
      }
    };

    const frame = (now: number) => {
      const t = now - startedAt;
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      ctx.globalAlpha = 1;

      if (t < POP_MS) {
        // Phase 1: the rose pops in with a springy overshoot.
        const progress = t / POP_MS;
        const scale = 0.35 + 0.65 * easeOutBack(progress);
        const alpha = clamp(progress * 3, 0, 1);
        ctx.save();
        ctx.translate(cssWidth / 2, cssHeight / 2);
        ctx.scale(scale, scale);
        ctx.translate(-cssWidth / 2, -cssHeight / 2);
        for (const pixel of timeline) {
          drawPixel(pixel.x, pixel.y, pixel.color, 1, alpha);
        }
        ctx.restore();
      } else {
        // Phase 2: pixels ignite bottom-up, burn through flame colours, vanish.
        for (const pixel of timeline) {
          if (t < pixel.igniteAt) {
            drawPixel(pixel.x, pixel.y, pixel.color);
            continue;
          }
          const burnProgress = (t - pixel.igniteAt) / pixel.burnFor;
          if (burnProgress >= 1) {
            continue;
          }
          drawPixel(pixel.x, pixel.y, flameColor(burnProgress));
          if (!ignited.has(pixel)) {
            ignited.add(pixel);
            spawnEmbers(pixel, t);
          }
        }

        // Embers drift upward, flicker through fire colours and fade out.
        for (let i = embers.length - 1; i >= 0; i -= 1) {
          const ember = embers[i];
          const age = t - ember.bornAt;
          if (age >= ember.life) {
            embers.splice(i, 1);
            continue;
          }
          const remaining = 1 - age / ember.life;
          const x = ember.x + ember.vx * age;
          const y = ember.y + ember.vy * age - 0.000004 * age * age;
          const color = FIRE_COLORS[(Math.floor(age / 70) + i) % 3];
          drawPixel(x, y, color, 0.8, clamp(remaining * 1.4, 0, 1));
        }
      }
      ctx.globalAlpha = 1;

      if (t >= TOTAL_MS) {
        beginFade(NATURAL_FADE_MS);
        return;
      }
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [beginFade, onDone]);

  return (
    <div
      data-testid="rose-intro"
      onClick={() => beginFade(SKIP_FADE_MS)}
      className={`fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-7 bg-night transition-opacity ease-out ${
        fading ? "opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${fadeMs}ms` }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block" />
      <p className="animate-pulse font-pixel text-[9px] text-blush/80">{skipHint}</p>
    </div>
  );
}
