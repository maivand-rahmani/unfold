"use client";
import { useEffect, useRef, useState } from "react";

const names = ["Fiber", "Tree", "Memory"];

export function Sculpture({
  interactive = false,
  variant = 0,
}: {
  interactive?: boolean;
  variant?: number;
}) {
  const [form, setForm] = useState(variant % 3);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = surface.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    function draw() {
      if (!context) return;
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const density = Math.min(devicePixelRatio, 2);
      canvas.width = width * density;
      canvas.height = height * density;
      context.scale(density, density);
      const unit = Math.min(width, height * 1.25) / 5.3;
      const originX = width / 2;
      const originY = height / 2;
      const line = (points: number[][], color: string, thickness = 1) => {
        context.beginPath();
        points.forEach(([x, y], i) => {
          const px = originX + x * unit;
          const py = originY + y * unit;
          if (i === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        });
        context.strokeStyle = color;
        context.lineWidth = thickness;
        context.stroke();
      };

      if (form === 0) {
        const segments: {
          depth: number;
          points: number[][];
          hue: number;
          light: number;
        }[] = [];
        for (let strand = 0; strand < 79; strand++) {
          const phase = (strand * Math.PI * 2) / 79;
          const points = Array.from({ length: 361 }, (_, i) => {
            const t = (i * Math.PI) / 180;
            const radius =
              1.36 +
              0.53 * Math.cos(3 * t + phase) +
              0.18 * Math.sin(phase * 2);
            const x = radius * Math.cos(2 * t);
            const y = radius * Math.sin(2 * t);
            const z = 0.72 * Math.sin(3 * t + phase);
            return [
              x * 0.91 + y * 0.34,
              y * 0.63 - x * 0.29 + z * 0.68,
              y * 0.54 - z * 0.5,
            ];
          });
          for (let i = 1; i < points.length; i++) {
            const depth = (points[i][2] + points[i - 1][2]) / 2;
            segments.push({
              depth,
              points: [points[i - 1], points[i]],
              hue: 12 + (19 * (Math.cos(phase) + 1)) / 2,
              light: 37 + 23 * depth + 12 * Math.sin(phase),
            });
          }
        }
        segments
          .sort((a, b) => a.depth - b.depth)
          .forEach(({ points, hue, light }) =>
            line(points, `hsla(${hue}, 89%, ${light}%, .57)`, 0.65),
          );
      } else if (form === 1) {
        for (let layer = 16; layer >= 0; layer--) {
          const shift = (layer - 8) * 0.045;
          for (let depth = 1; depth <= 4; depth++) {
            for (let n = 0; n < 2 ** depth; n++) {
              const x = ((n + 0.5) / 2 ** depth) * 4.7 - 2.35;
              const parent =
                ((Math.floor(n / 2) + 0.5) / 2 ** (depth - 1)) * 4.7 - 2.35;
              line(
                [
                  [parent + shift, (depth - 1) * 0.66 - 1.46 + shift],
                  [x + shift, depth * 0.66 - 1.46 + shift],
                ],
                `hsla(${18 + layer}, 85%, ${54 + layer}%, .65)`,
                0.8,
              );
            }
          }
        }
      } else {
        for (let layer = 11; layer >= 0; layer--) {
          for (let col = 0; col < 9; col++) {
            const x = (col - 4) * 0.45 + layer * 0.05;
            const y = (col - 4) * 0.11 + layer * 0.19 - 1;
            line(
              [
                [x - 0.68, y + 0.25],
                [x, y - 0.18],
                [x + 0.4, y - 0.08],
                [x - 0.28, y + 0.35],
                [x - 0.68, y + 0.25],
                [x - 0.68, y + 0.42],
                [x - 0.28, y + 0.52],
                [x + 0.4, y + 0.09],
                [x + 0.4, y - 0.08],
              ],
              `hsla(${15 + layer}, 81%, ${68 - layer * 2}%, .85)`,
              0.8,
            );
          }
        }
      }
    }
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    draw();
    return () => observer.disconnect();
  }, [form]);

  return (
    <div className={`sculpture form-${form}`}>
      <canvas ref={surface} aria-hidden="true" />
      {interactive && (
        <div className="sculpture-controls" aria-label="Sculpture forms">
          {names.map((name, index) => (
            <button
              key={name}
              onClick={() => setForm(index)}
              aria-pressed={form === index}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
