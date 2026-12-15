import { useEffect, useRef } from "react";
import { MS_PER_SECOND, SPARKLE } from "@/constants";
import { useHouse, useMotionEnabled, useTheme } from "@/hooks";
import styles from "./SparkleField.module.css";

const GOLD_VAR = "--color-gold";
const TAU = Math.PI * 2;

const between = (min, max) => min + Math.random() * (max - min);

function createMote(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    r: between(SPARKLE.minRadius, SPARKLE.maxRadius),
    rise: between(SPARKLE.minRise, SPARKLE.maxRise),
    phase: Math.random() * TAU,
  };
}

/** A dot, plus a thin four-point glint for the bigger motes. */
function drawSpark(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
  if (r < SPARKLE.glintRadius) return;
  const g = r * SPARKLE.glintScale;
  ctx.fillRect(x - g, y - r / 4, g * 2, r / 2);
  ctx.fillRect(x - r / 4, y - g, r / 2, g * 2);
}

/**
 * Candle sparks drifting up the hero, and a gold trail that follows the pointer like a wand.
 * Draws one still frame under reduced motion; pauses off-screen and in hidden tabs.
 */
export default function SparkleField() {
  const canvasRef = useRef(null);
  const motionEnabled = useMotionEnabled();
  const { theme } = useTheme();
  const { house } = useHouse();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const area = canvas.parentElement;
    const size = { width: 0, height: 0 };
    const frameMs = MS_PER_SECOND / SPARKLE.fps;
    let motes = [];
    let trail = [];
    let frameId = 0;
    let last = 0;
    let onScreen = true;

    const paint = (t) => {
      ctx.clearRect(0, 0, size.width, size.height);
      for (const mote of motes) {
        const twinkle =
          (Math.sin(t * SPARKLE.twinkleFrequency + mote.phase) + 1) / 2;
        ctx.globalAlpha =
          SPARKLE.minAlpha + (SPARKLE.maxAlpha - SPARKLE.minAlpha) * twinkle;
        const sway =
          Math.sin(t * SPARKLE.swayFrequency + mote.phase) * SPARKLE.sway;
        drawSpark(ctx, mote.x + sway, mote.y, mote.r);
      }
      for (const spark of trail) {
        ctx.globalAlpha = SPARKLE.maxAlpha * (spark.life / SPARKLE.trailLife);
        drawSpark(
          ctx,
          spark.x,
          spark.y,
          SPARKLE.trailRadius * (spark.life / SPARKLE.trailLife) +
            SPARKLE.minRadius,
        );
      }
    };

    const step = (dt) => {
      for (const mote of motes) {
        mote.y -= mote.rise * dt;
        if (mote.y < -SPARKLE.maxRadius) {
          mote.y = size.height + SPARKLE.maxRadius;
          mote.x = Math.random() * size.width;
        }
      }
      trail = trail.filter((spark) => {
        spark.life -= dt;
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;
        spark.vy += SPARKLE.trailGravity * dt;
        return spark.life > 0;
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, SPARKLE.maxDpr);
      const { width, height } = canvas.getBoundingClientRect();
      Object.assign(size, { width, height });
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = getComputedStyle(canvas)
        .getPropertyValue(GOLD_VAR)
        .trim();
      const count = Math.min(
        SPARKLE.maxMotes,
        Math.round((width * height) / SPARKLE.areaPerMote),
      );
      motes = Array.from({ length: count }, () => createMote(width, height));
      paint(last / MS_PER_SECOND);
    };

    const loop = (now) => {
      frameId = window.requestAnimationFrame(loop);
      if (now - last < frameMs) return;
      const dt = Math.min(now - last, frameMs * 3) / MS_PER_SECOND;
      last = now;
      step(dt);
      paint(now / MS_PER_SECOND);
    };

    const start = () => {
      if (!motionEnabled || !onScreen || document.hidden || frameId) return;
      last = performance.now();
      frameId = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const onMove = (event) => {
      const box = canvas.getBoundingClientRect();
      for (let i = 0; i < SPARKLE.trailPerMove; i += 1) {
        const angle = Math.random() * TAU;
        trail.push({
          x: event.clientX - box.left,
          y: event.clientY - box.top,
          vx: Math.cos(angle) * SPARKLE.trailSpeed,
          vy: Math.sin(angle) * SPARKLE.trailSpeed,
          life: SPARKLE.trailLife,
        });
      }
      if (trail.length > SPARKLE.maxTrail)
        trail.splice(0, trail.length - SPARKLE.maxTrail);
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
    if (motionEnabled) area.addEventListener("pointermove", onMove);

    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      area.removeEventListener("pointermove", onMove);
    };
    // Re-run on theme or house change so the canvas picks up the new metal colour.
  }, [motionEnabled, theme, house]);

  return (
    <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
  );
}
