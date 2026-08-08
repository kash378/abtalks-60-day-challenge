"use client";

import { useEffect, useRef } from "react";
import { Download } from "lucide-react";

const SIZE = 1080;

function draw(ctx: CanvasRenderingContext2D, { name, day, taskTitle, streak }: { name: string; day: number; taskTitle: string; streak: number }) {
  ctx.clearRect(0, 0, SIZE, SIZE);

  // Background
  const gradient = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  gradient.addColorStop(0, "#0D0E0C");
  gradient.addColorStop(1, "#172016");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Decorative ring
  ctx.strokeStyle = "rgba(210,242,121,0.15)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(SIZE - 140, 160, 160, 0, Math.PI * 2);
  ctx.stroke();

  // Brand mark
  ctx.fillStyle = "#D2F279";
  ctx.beginPath();
  const r = 32;
  const bx = 90;
  const by = 100;
  ctx.moveTo(bx - r, by);
  ctx.arcTo(bx - r, by - r, bx, by - r, 10);
  ctx.arcTo(bx + r, by - r, bx + r, by, 10);
  ctx.arcTo(bx + r, by + r, bx, by + r, 10);
  ctx.arcTo(bx - r, by + r, bx - r, by, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#0D0E0C";
  ctx.font = "bold 26px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("AB", bx, by + 2);

  ctx.fillStyle = "#F5F7F1";
  ctx.font = "800 34px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("Talks", bx + r + 16, by + 3);

  // Eyebrow
  ctx.fillStyle = "#D2F279";
  ctx.font = "700 28px Inter, sans-serif";
  ctx.fillText(`DAY ${day} OF 60`, 90, 320);

  // Title
  ctx.fillStyle = "#F5F7F1";
  ctx.font = "900 56px Inter, sans-serif";
  wrapText(ctx, taskTitle, 90, 400, SIZE - 180, 64);

  // Name + streak
  ctx.fillStyle = "rgba(245,247,241,0.6)";
  ctx.font = "600 32px Inter, sans-serif";
  ctx.fillText(name, 90, SIZE - 200);

  ctx.fillStyle = "#A7D75B";
  ctx.font = "800 32px Inter, sans-serif";
  ctx.fillText(`🔥 ${streak}-day streak`, 90, SIZE - 150);

  ctx.fillStyle = "rgba(245,247,241,0.35)";
  ctx.font = "600 22px Inter, sans-serif";
  ctx.fillText("Built in public with ABTalks", 90, SIZE - 90);
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, currentY);
}

export function ProofCard({ name, day, taskTitle, streak }: { name: string; day: number; taskTitle: string; streak: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    draw(ctx, { name, day, taskTitle, streak });
  }, [name, day, taskTitle, streak]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `abtalks-day-${day}.png`;
      anchor.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="mt-4 rounded-[22px] border border-ink/10 bg-mist p-4">
      <p className="text-sm font-extrabold tracking-[-0.02em]">Shareable proof card</p>
      <canvas ref={canvasRef} width={SIZE} height={SIZE} className="mt-3 w-full rounded-[16px]" aria-label="Day 12 complete proof card preview" />
      <button
        type="button"
        onClick={download}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-lime px-4 py-3 text-sm font-extrabold text-[#0D0E0C] transition hover:bg-white"
      >
        Download image <Download size={16} />
      </button>
    </div>
  );
}
