import { Check, Snowflake } from "lucide-react";
import type { DayStatus } from "@/data/challenge";

const labels: Record<DayStatus, string> = {
  complete: "Completed",
  current: "Current day",
  missed: "Missed day",
  upcoming: "Upcoming",
  frozen: "Protected with a streak freeze",
};

export function ProgressGrid({ days, compact = false }: { days: DayStatus[]; compact?: boolean }) {
  return (
    <div className={`grid grid-cols-10 gap-1.5 ${compact ? "gap-1" : ""}`} aria-label="60-day challenge progress">
      {days.map((status, index) => (
        <div
          key={index}
          title={`Day ${index + 1}: ${labels[status]}`}
          aria-label={`Day ${index + 1}: ${labels[status]}`}
          className={`relative grid aspect-square place-items-center rounded-[7px] text-[9px] font-bold ${
            status === "complete" ? "bg-[#2B3D1B] text-lime" :
            status === "current" ? "bg-lime text-[#0D0E0C] ring-2 ring-moss ring-offset-2 ring-offset-sand" :
            status === "missed" ? "bg-clay text-[#0D0E0C]" :
            status === "frozen" ? "bg-[#173049] text-[#7FCBFF]" : "bg-ink/7 text-ink/35"
          }`}
        >
          {status === "complete" && !compact ? <Check size={12} strokeWidth={3} /> : status === "frozen" && !compact ? <Snowflake size={11} strokeWidth={2.5} /> : index + 1}
        </div>
      ))}
    </div>
  );
}
