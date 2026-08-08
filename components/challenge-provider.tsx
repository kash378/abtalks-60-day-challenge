"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  badges,
  creditsConfig,
  leaderboard,
  pastDaysLog,
  rewards,
  streakFreezeCost,
  student,
  todayTask,
  type Badge,
  type DayLogEntry,
  type ProofType,
  type Reward,
} from "@/data/challenge";

const STORAGE_KEY = "abtalks:v1";

type Profile = { name?: string; track?: string };

type PersistedState = {
  day12Entry: DayLogEntry | null;
  streakFrozen: boolean;
  redeemedRewardIds: string[];
  profile: Profile;
};

type ChallengeContextValue = {
  /** Day 12 → most-recent, then Day 1..11 as recorded in the seed log. */
  completedDays: DayLogEntry[];
  totalCredits: number;
  day12Submitted: boolean;
  day12SubmissionType: ProofType | null;
  creditsEarnedToday: number;
  streakBonusEarnedToday: number;
  submitDay12: (mode: "full" | "fallback") => void;

  // Streak freeze
  streakFreezeAvailable: boolean;
  streakFrozen: boolean;
  applyStreakFreeze: () => void;

  // Milestone badges
  unlockedBadges: Badge[];
  lockedBadges: Badge[];
  newlyUnlockedBadge: Badge | null;
  dismissNewlyUnlockedBadge: () => void;

  // Weekly recap
  weeklyRecap: { daysCompleted: number; creditsEarned: number };

  // Rewards
  rewards: Reward[];
  redeemedRewardIds: string[];
  redeemReward: (id: string) => void;

  // Leaderboard (mock, illustrative)
  leaderboard: typeof leaderboard;

  // Editable profile
  profile: Profile;
  updateProfile: (next: Profile) => void;

  // Local persistence
  hydrated: boolean;
  resetDemoData: () => void;
};

const ChallengeContext = createContext<ChallengeContextValue | null>(null);

export function ChallengeProvider({ children }: { children: ReactNode }) {
  const [day12Entry, setDay12Entry] = useState<DayLogEntry | null>(null);
  const [streakFrozen, setStreakFrozen] = useState(false);
  const [redeemedRewardIds, setRedeemedRewardIds] = useState<string[]>([]);
  const [profile, setProfile] = useState<Profile>({});
  const [creditsSpent, setCreditsSpent] = useState(0);
  const [streakBonusEarnedToday, setStreakBonusEarnedToday] = useState(0);
  const [newlyUnlockedBadge, setNewlyUnlockedBadge] = useState<Badge | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const skipNextPersist = useRef(true);

  // --- Hydrate from localStorage on mount (client only, never during SSR render) ---
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (parsed && typeof parsed === "object") {
          if (parsed.day12Entry) setDay12Entry(parsed.day12Entry);
          if (typeof parsed.streakFrozen === "boolean") setStreakFrozen(parsed.streakFrozen);
          if (Array.isArray(parsed.redeemedRewardIds)) setRedeemedRewardIds(parsed.redeemedRewardIds);
          if (parsed.profile && typeof parsed.profile === "object") setProfile(parsed.profile);
        }
      }
    } catch {
      // Corrupt or unavailable storage — fall back to the clean mock baseline.
    }
    setHydrated(true);
  }, []);

  // --- Persist whenever relevant state changes (skip the very first render) ---
  useEffect(() => {
    if (skipNextPersist.current) {
      skipNextPersist.current = false;
      return;
    }
    try {
      const toSave: PersistedState = { day12Entry, streakFrozen, redeemedRewardIds, profile };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Storage may be full or disabled — nothing to do, demo still works in-memory.
    }
  }, [day12Entry, streakFrozen, redeemedRewardIds, profile]);

  const completedDays = useMemo(() => (day12Entry ? [day12Entry, ...pastDaysLog] : pastDaysLog), [day12Entry]);

  const earnedCredits = useMemo(() => completedDays.reduce((sum, entry) => sum + entry.credits, 0), [completedDays]);
  const totalCredits = Math.max(0, earnedCredits - creditsSpent);

  const submitDay12 = (mode: "full" | "fallback") => {
    if (day12Entry) return; // already recorded — don't double-award credits

    const nextStreak = student.streak + 1;
    const bonus = mode === "full" && nextStreak > 0 && nextStreak % 5 === 0 ? 5 : 0;
    const baseCredits = mode === "full" ? creditsConfig.full : creditsConfig.fallback;

    const badgesBefore = badges.filter((badge) => completedDays.length >= badge.threshold);

    setStreakBonusEarnedToday(bonus);
    setDay12Entry({
      day: 12,
      title: mode === "full" ? todayTask.title : "15-minute progress update",
      time: "Just now",
      type: mode === "full" ? "both" : "fallback",
      credits: baseCredits + bonus,
    });

    const newCompletedCount = completedDays.length + 1;
    const badgesAfter = badges.filter((badge) => newCompletedCount >= badge.threshold);
    const newlyUnlocked = badgesAfter.find((badge) => !badgesBefore.some((b) => b.id === badge.id));
    if (newlyUnlocked) setNewlyUnlockedBadge(newlyUnlocked);
  };

  // --- Streak freeze ---
  const streakFreezeAvailable = totalCredits >= streakFreezeCost && !streakFrozen;
  const applyStreakFreeze = () => {
    if (!streakFreezeAvailable) return;
    setCreditsSpent((current) => current + streakFreezeCost);
    setStreakFrozen(true);
  };

  // --- Badges (derived) ---
  const unlockedBadges = useMemo(() => badges.filter((badge) => completedDays.length >= badge.threshold), [completedDays]);
  const lockedBadges = useMemo(() => badges.filter((badge) => completedDays.length < badge.threshold), [completedDays]);
  const dismissNewlyUnlockedBadge = () => setNewlyUnlockedBadge(null);

  // --- Weekly recap: the 7 most recent days by day number ---
  const weeklyRecap = useMemo(() => {
    const recent = [...completedDays].sort((a, b) => b.day - a.day).slice(0, 7);
    return {
      daysCompleted: recent.length,
      creditsEarned: recent.reduce((sum, entry) => sum + entry.credits, 0),
    };
  }, [completedDays]);

  // --- Rewards ---
  const redeemReward = (id: string) => {
    const reward = rewards.find((r) => r.id === id);
    if (!reward || redeemedRewardIds.includes(id) || totalCredits < reward.cost) return;
    setCreditsSpent((current) => current + reward.cost);
    setRedeemedRewardIds((current) => [...current, id]);
  };

  // --- Profile ---
  const updateProfile = (next: Profile) => setProfile((current) => ({ ...current, ...next }));

  // --- Reset ---
  const resetDemoData = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    window.location.reload();
  };

  const value: ChallengeContextValue = {
    completedDays,
    totalCredits,
    day12Submitted: Boolean(day12Entry),
    day12SubmissionType: day12Entry?.type ?? null,
    creditsEarnedToday: day12Entry?.credits ?? 0,
    streakBonusEarnedToday,
    submitDay12,

    streakFreezeAvailable,
    streakFrozen,
    applyStreakFreeze,

    unlockedBadges,
    lockedBadges,
    newlyUnlockedBadge,
    dismissNewlyUnlockedBadge,

    weeklyRecap,

    rewards,
    redeemedRewardIds,
    redeemReward,

    leaderboard,

    profile,
    updateProfile,

    hydrated,
    resetDemoData,
  };

  return <ChallengeContext.Provider value={value}>{children}</ChallengeContext.Provider>;
}

export function useChallenge() {
  const context = useContext(ChallengeContext);
  if (!context) throw new Error("useChallenge must be used within a ChallengeProvider");
  return context;
}
