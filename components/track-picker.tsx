"use client";

import { student } from "@/data/challenge";
import { useChallenge } from "./challenge-provider";

const tracks = ["Full-stack development", "Frontend systems", "Data & AI", "Your own mix"];

export function TrackPicker() {
  const { profile, updateProfile } = useChallenge();
  const activeTrack = profile.track ?? student.track;

  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {tracks.map((track) => {
        const isActive = track === activeTrack;
        return (
          <button
            key={track}
            type="button"
            onClick={() => updateProfile({ track })}
            aria-pressed={isActive}
            className={`rounded-full px-3.5 py-2 text-xs font-extrabold transition ${isActive ? "bg-sand text-lime" : "bg-mist text-ink/70 hover:text-ink"}`}
          >
            {track}
          </button>
        );
      })}
    </div>
  );
}
