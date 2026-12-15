import { useEffect, useRef } from "react";
import { MS_PER_SECOND, WAVE } from "@/constants";
import { useMotionEnabled, useTheme } from "@/hooks";
import styles from "./WaveField.module.css";

const ACCENT_VAR = "--color-accent";
const FONT_VAR = "--font-mono";
const OFFSCREEN = -1e4;

/** Height of the water surface (in rows) for a column at time t. */
function surfaceRow(column, rows, t, pointerLift) {
  const swell =
    WAVE.swellAmplitude *
    Math.sin(column * WAVE.swellFrequency + t * WAVE.speed);
  const chop =
    WAVE.chopAmplitude *
    Math.sin(column * WAVE.chopFrequency - t * WAVE.speed * WAVE.chopSpeed);
  return rows * (WAVE.surface + swell + chop - pointerLift);
}

/** Paints one frame of the ASCII ocean. */
function paint(ctx, grid, t, pointer) {
  const { width, height, cols, rows } = grid;
  const lastDepth = WAVE.depthChars.length - 1;
  ctx.clearRect(0, 0, width, height);

  for (let c = 0; c < cols; c += 1) {
    const x = c * WAVE.cellSize + WAVE.cellSize / 2;
    const distance = Math.abs(x - pointer.x);
    const lift =
      WAVE.pointerLift *
      Math.max(0, 1 - distance / WAVE.pointerRadius) *
      pointer.strength;
    const surface = surfaceRow(c, rows, t, lift);

    for (let r = Math.max(0, Math.floor(surface)); r < rows; r += 1) {
      const depth = (r - surface) / (rows - surface);
      const grain = Math.sin(
        c * WAVE.grainFrequencyX +
          r * WAVE.grainFrequencyY -
          t * WAVE.grainSpeed,
      );
      const isCrest = r - surface < 1;
      const level = Math.min(
        lastDepth,
        Math.max(0, Math.round(depth * lastDepth + grain)),
      );

      ctx.globalAlpha = isCrest
        ? WAVE.maxAlpha
        : WAVE.minAlpha +
          (WAVE.maxAlpha - WAVE.minAlpha) * (1 - depth) * ((grain + 1) / 2);
      ctx.fillText(
        isCrest ? WAVE.crestChar : WAVE.depthChars[level],
        x,
        r * WAVE.cellSize + WAVE.cellSize / 2,
      );
    }
  }
}

/**
 * An animated ASCII ocean that rises toward the pointer.
 * Draws one still frame under reduced motion, and pauses when off-screen or in a hidden tab.
 */
export default function WaveField() {
  const canvasRef = useRef(null);
  const motionEnabled = useMotionEnabled();
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const grid = { width: 0, height: 0, cols: 0, rows: 0 };
    const pointer = { x: OFFSCREEN, strength: 0 };
    const frameMs = MS_PER_SECOND / WAVE.fps;
    let frameId = 0;
    let lastFrame = 0;
    let onScreen = true;

    const resize = () => {
      const styles = getComputedStyle(canvas);
      const dpr = Math.min(window.devicePixelRatio || 1, WAVE.maxDpr);
      const { width, height } = canvas.getBoundingClientRect();
      Object.assign(grid, {
        width,
        height,
        cols: Math.ceil(width / WAVE.cellSize),
        rows: Math.ceil(height / WAVE.cellSize),
      });
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${WAVE.cellSize * WAVE.fontScale}px ${styles.getPropertyValue(FONT_VAR)}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = styles.getPropertyValue(ACCENT_VAR).trim();
      paint(ctx, grid, lastFrame / MS_PER_SECOND, pointer);
    };

    const loop = (now) => {
      frameId = window.requestAnimationFrame(loop);
      if (now - lastFrame < frameMs) return;
      lastFrame = now;
      paint(ctx, grid, now / MS_PER_SECOND, pointer);
    };

    const start = () => {
      if (motionEnabled && onScreen && !document.hidden && !frameId)
        frameId = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibilityObserver.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    // The pointer is tracked across the whole hero, not just the canvas.
    const area = canvas.parentElement;
    const onMove = (event) => {
      pointer.x = event.clientX - canvas.getBoundingClientRect().left;
      pointer.strength = 1;
    };
    const onLeave = () => {
      pointer.x = OFFSCREEN;
      pointer.strength = 0;
    };
    if (motionEnabled) {
      area.addEventListener("pointermove", onMove);
      area.addEventListener("pointerleave", onLeave);
    }

    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
    // Re-run on theme change so the canvas picks up the new accent colour.
  }, [motionEnabled, theme]);

  return (
    <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
  );
}
