"use client";

import { useEffect, useRef } from "react";

export interface WebAnimationState {
  webProgress: number;
  tensionPulse: number;
}

interface CinematicWebCanvasProps {
  stateRef: React.MutableRefObject<WebAnimationState>;
  active: boolean;
}

interface StrandDef {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  ctrlX: number;
  ctrlY: number;
  width: number;
  opacity: number;
  delay: number;
}

const ANCHOR_STRANDS: StrandDef[] = [
  { startX: 0.42, startY: 0.48, endX: 0.0, endY: 0.06, ctrlX: 0.24, ctrlY: 0.34, width: 1.15, opacity: 0.85, delay: 0.0 },
  { startX: 0.38, startY: 0.5, endX: 0.0, endY: 0.24, ctrlX: 0.18, ctrlY: 0.42, width: 0.9, opacity: 0.65, delay: 0.08 },
  { startX: 0.46, startY: 0.44, endX: 0.14, endY: 0.0, ctrlX: 0.32, ctrlY: 0.26, width: 0.85, opacity: 0.6, delay: 0.12 },
  { startX: 0.58, startY: 0.48, endX: 1.0, endY: 0.06, ctrlX: 0.76, ctrlY: 0.34, width: 1.15, opacity: 0.85, delay: 0.02 },
  { startX: 0.62, startY: 0.5, endX: 1.0, endY: 0.24, ctrlX: 0.82, ctrlY: 0.42, width: 0.9, opacity: 0.65, delay: 0.1 },
  { startX: 0.54, startY: 0.44, endX: 0.86, endY: 0.0, ctrlX: 0.68, ctrlY: 0.26, width: 0.85, opacity: 0.6, delay: 0.14 },
  { startX: 0.4, startY: 0.56, endX: 0.0, endY: 0.86, ctrlX: 0.22, ctrlY: 0.66, width: 1.05, opacity: 0.78, delay: 0.05 },
  { startX: 0.45, startY: 0.58, endX: 0.14, endY: 1.0, ctrlX: 0.32, ctrlY: 0.78, width: 0.85, opacity: 0.58, delay: 0.15 },
  { startX: 0.6, startY: 0.56, endX: 1.0, endY: 0.86, ctrlX: 0.78, ctrlY: 0.66, width: 1.05, opacity: 0.78, delay: 0.06 },
  { startX: 0.55, startY: 0.58, endX: 0.86, endY: 1.0, ctrlX: 0.68, ctrlY: 0.78, width: 0.85, opacity: 0.58, delay: 0.16 },
];

const CROSS_BRIDGES: StrandDef[] = [
  { startX: 0.18, startY: 0.22, endX: 0.12, endY: 0.38, ctrlX: 0.19, ctrlY: 0.31, width: 0.65, opacity: 0.48, delay: 0.35 },
  { startX: 0.27, startY: 0.3, endX: 0.22, ctrlX: 0.28, ctrlY: 0.38, endY: 0.42, width: 0.65, opacity: 0.5, delay: 0.4 },
  { startX: 0.82, startY: 0.22, endX: 0.88, endY: 0.38, ctrlX: 0.81, ctrlY: 0.31, width: 0.65, opacity: 0.48, delay: 0.36 },
  { startX: 0.73, startY: 0.3, endX: 0.78, endY: 0.42, ctrlX: 0.72, ctrlY: 0.38, width: 0.65, opacity: 0.5, delay: 0.42 },
  { startX: 0.18, startY: 0.74, endX: 0.26, endY: 0.86, ctrlX: 0.24, ctrlY: 0.78, width: 0.65, opacity: 0.45, delay: 0.45 },
  { startX: 0.82, startY: 0.74, endX: 0.74, endY: 0.86, ctrlX: 0.76, ctrlY: 0.78, width: 0.65, opacity: 0.45, delay: 0.46 },
];

function drawQuadraticPartial(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number
) {
  if (t <= 0) return;
  const clamped = Math.min(1, Math.max(0, t));
  const q0x = x0 + (cx - x0) * clamped;
  const q0y = y0 + (cy - y0) * clamped;
  const q1x = cx + (x1 - cx) * clamped;
  const q1y = cy + (y1 - cy) * clamped;
  const rx = q0x + (q1x - q0x) * clamped;
  const ry = q0y + (q1y - q0y) * clamped;

  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(q0x, q0y, rx, ry);
  ctx.stroke();
}

/**
 * Dirty-checked Canvas engine: only redraws when webProgress or tensionPulse changes.
 * Eliminates idle per-frame canvas clearing during scene holds and fade transitions.
 */
export function CinematicWebCanvas({ stateRef, active }: CinematicWebCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastProgress = -1;
    let lastTension = -1;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastProgress = -1;
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;

    const render = () => {
      const { webProgress, tensionPulse } = stateRef.current;

      if (webProgress !== lastProgress || tensionPulse !== lastTension) {
        lastProgress = webProgress;
        lastTension = tensionPulse;

        ctx.clearRect(0, 0, width, height);

        if (webProgress > 0.001) {
          const sagOffset = tensionPulse * 0.012;

          for (const strand of ANCHOR_STRANDS) {
            const localP = (webProgress - strand.delay) / (1 - strand.delay);
            if (localP <= 0) continue;

            ctx.strokeStyle = `rgba(244, 119, 54, ${strand.opacity})`;
            ctx.lineWidth = strand.width;
            ctx.lineCap = "round";

            drawQuadraticPartial(
              ctx,
              strand.startX * width,
              strand.startY * height,
              strand.ctrlX * width,
              (strand.ctrlY + sagOffset) * height,
              strand.endX * width,
              strand.endY * height,
              localP
            );
          }

          for (const bridge of CROSS_BRIDGES) {
            const localP = (webProgress - bridge.delay) / (1 - bridge.delay);
            if (localP <= 0) continue;

            ctx.strokeStyle = `rgba(244, 119, 54, ${bridge.opacity})`;
            ctx.lineWidth = bridge.width;
            ctx.lineCap = "round";

            drawQuadraticPartial(
              ctx,
              bridge.startX * width,
              bridge.startY * height,
              bridge.ctrlX * width,
              (bridge.ctrlY + sagOffset * 0.6) * height,
              bridge.endX * width,
              bridge.endY * height,
              localP
            );
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active, stateRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    />
  );
}
