"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Github, Linkedin, Zap } from "lucide-react";
import type { DayLogEntry } from "@/data/challenge";

const typeIcon: Record<DayLogEntry["type"], React.ReactNode> = {
  commit: <Github size={17} />,
  post: <Linkedin size={16} />,
  both: <CheckCircle2 size={17} />,
  fallback: <Zap size={16} />,
};

const typeLabel: Record<DayLogEntry["type"], string> = {
  commit: "GitHub commit",
  post: "LinkedIn post",
  both: "Commit + post",
  fallback: "15-min update",
};

const COLLAPSED_COUNT = 5;

export function DayHistory({ entries }: { entries: DayLogEntry[] }) {
  const [expanded, setExpanded] = useState(false);
  const [openDay, setOpenDay] = useState<number | null>(null);
  const visible = expanded ? entries : entries.slice(0, COLLAPSED_COUNT);
  const hiddenCount = entries.length - COLLAPSED_COUNT;

  return (
    <div>
      <div className="divide-y divide-ink/8 rounded-[20px] border border-ink/10 bg-mist px-4">
        {visible.map((entry) => {
          const isOpen = openDay === entry.day;
          return (
            <div key={entry.day}>
              <button
                type="button"
                onClick={() => setOpenDay((current) => (current === entry.day ? null : entry.day))}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-3 py-3.5 text-left"
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sand text-moss">{typeIcon[entry.type]}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">Day {entry.day} · {entry.title}</p>
                  <p className="mt-0.5 text-xs text-ink/50">{entry.time} · {typeLabel[entry.type]}</p>
                </div>
                <span className="shrink-0 rounded-full bg-lime/15 px-2.5 py-1 text-xs font-extrabold text-lime">+{entry.credits}</span>
                <ChevronDown size={16} className={`shrink-0 text-ink/40 transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="pb-4 pl-12 pr-2 text-sm leading-5 text-ink/60">
                  <p>What was built: {entry.title}, submitted as {typeLabel[entry.type].toLowerCase()}.</p>
                  <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-ink/40">
                    <span className="grid h-5 w-5 place-items-center rounded-md border border-dashed border-ink/20">↗</span>
                    Repo / post link placeholder — not stored in this demo
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          className="mt-3 w-full rounded-xl border border-ink/10 py-2.5 text-xs font-extrabold text-moss transition hover:bg-mist"
        >
          {expanded ? "Show less" : `Show all ${entries.length} days`}
        </button>
      )}
    </div>
  );
}
