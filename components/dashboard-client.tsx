"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Flame,
  Gift,
  Lock,
  Pencil,
  RotateCcw,
  Snowflake,
  Trophy,
  Zap,
} from "lucide-react";
import { badges as badgeConfig, getProgress, getTaskForTrack, student, type Student } from "@/data/challenge";
import { ProgressGrid } from "./progress-grid";
import { PageHeader } from "./page-header";
import { DayHistory } from "./day-history";
import { useChallenge } from "./challenge-provider";
import { useCountdownToMidnight } from "@/hooks/use-countdown";

function personName(profile: Student) {
  return profile.name?.trim().split(" ")[0] || "there";
}

function trackName(profile: Student) {
  return profile.track?.trim() || "Your chosen track";
}

const tracks = ["Full-stack development", "Frontend systems", "Data & AI", "Your own mix"];

export function DashboardClient({ profile: initialProfile = student, isDefaultProfile = true }: { profile?: Student; isDefaultProfile?: boolean }) {
  const [showReset, setShowReset] = useState(false);
  const [recoveryChosen, setRecoveryChosen] = useState(false);
  const [freezeConfirmed, setFreezeConfirmed] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftTrack, setDraftTrack] = useState<string | undefined>(undefined);

  const {
    completedDays,
    totalCredits,
    day12Submitted,
    streakFreezeAvailable,
    streakFrozen,
    applyStreakFreeze,
    unlockedBadges,
    weeklyRecap,
    rewards,
    redeemedRewardIds,
    redeemReward,
    leaderboard,
    profile: ctxProfile,
    updateProfile,
    resetDemoData,
  } = useChallenge();

  const countdown = useCountdownToMidnight();

  // Only the default profile view reflects live, editable context state —
  // the fresh/recovery/incomplete demo states stay fixed snapshots.
  const profile: Student = isDefaultProfile
    ? { ...initialProfile, name: ctxProfile.name ?? initialProfile.name, track: ctxProfile.track ?? initialProfile.track }
    : initialProfile;

  const task = getTaskForTrack(profile.track);

  const isFresh = profile.streak === 0 && profile.currentDay === 1;
  const isMissed = Boolean(profile.hasMissedDay);
  const isFrozen = streakFrozen && isMissed;
  const isRecovery = isMissed && !isFrozen;

  // Only the default profile view reflects the live Day 12 submission —
  // the edge-case demo states (fresh/recovery/incomplete) stay fixed.
  const liveDay12 = isDefaultProfile && day12Submitted;
  const displayDay = liveDay12 ? profile.currentDay + 1 : profile.currentDay;
  const displayStreak = isFrozen ? profile.longestStreak : liveDay12 ? profile.streak + 1 : profile.streak;
  const displayCompletion = isDefaultProfile ? Math.round((completedDays.length / 60) * 100) : profile.completion;

  const missedDayIndex = profile.currentDay - 1;
  const progress = getProgress(displayDay, isRecovery && !liveDay12, isFrozen ? missedDayIndex : undefined);
  const taskTitle = isFresh ? "Start with a 15-minute build" : liveDay12 ? "Day 12 complete — see you tomorrow" : task.title;
  const taskDescription = isFresh
    ? "Pick one tiny interface or interaction and make it visible tonight."
    : liveDay12
    ? "Nice work. Day 13 unlocks tomorrow — come back and keep the trail going."
    : "Create a clear set of plans that looks great on every screen.";

  const openProfileEditor = () => {
    setDraftName(profile.name ?? "");
    setDraftTrack(profile.track);
    setEditingProfile(true);
  };

  const saveProfile = () => {
    updateProfile({ name: draftName.trim(), track: draftTrack });
    setEditingProfile(false);
  };

  return (
    <main className="app-shell safe-bottom">
      <PageHeader />
      <div className="space-y-5 px-5 pb-5">
        <section className="pt-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-moss">{trackName(profile)}</p>
              <h1 className="mt-1 text-[30px] font-black leading-[1.08] tracking-[-0.055em]">Good evening, {personName(profile)}.</h1>
            </div>
            {isDefaultProfile && (
              <button
                type="button"
                onClick={openProfileEditor}
                aria-label="Edit profile"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/15 bg-mist text-ink/60 transition hover:text-lime"
              >
                <Pencil size={15} />
              </button>
            )}
          </div>
          <p className="mt-2 text-sm leading-6 text-ink/65">{isFresh ? "One small build is all it takes to begin." : "You’re building a habit your future self can point to."}</p>

          {editingProfile && (
            <div className="mt-4 space-y-3 rounded-[20px] border border-ink/10 bg-mist p-4">
              <div>
                <label htmlFor="profile-name" className="mb-1.5 block text-xs font-extrabold text-ink/60">Name</label>
                <input
                  id="profile-name"
                  value={draftName}
                  onChange={(event) => setDraftName(event.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-ink/15 bg-sand px-3.5 py-2.5 text-sm text-ink outline-none focus:border-moss focus:ring-2 focus:ring-moss/15"
                />
              </div>
              <div>
                <p className="mb-1.5 text-xs font-extrabold text-ink/60">Track</p>
                <div className="flex flex-wrap gap-2">
                  {tracks.map((track) => (
                    <button
                      key={track}
                      type="button"
                      onClick={() => setDraftTrack(track)}
                      className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition ${draftTrack === track ? "bg-lime text-[#0D0E0C]" : "bg-sand text-ink/60 hover:text-ink"}`}
                    >
                      {track}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button type="button" onClick={saveProfile} className="flex-1 rounded-xl bg-moss py-2.5 text-xs font-extrabold text-[#0D0E0C] transition hover:bg-lime">Save</button>
                <button type="button" onClick={() => setEditingProfile(false)} className="flex-1 rounded-xl border border-ink/15 py-2.5 text-xs font-extrabold text-ink/60">Cancel</button>
              </div>
            </div>
          )}
        </section>

        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-[24px] bg-sand px-5 py-5 text-white shadow-card">
            <div className="flex items-start justify-between">
              <p className="text-sm font-semibold text-white/60">Streak</p>
              <div className="grid h-9 w-9 place-items-center rounded-2xl bg-white/10 text-lime"><Flame size={18} fill="currentColor" /></div>
            </div>
            <div className="mt-2 flex items-end gap-1.5">
              <span className="text-4xl font-black tracking-[-0.08em]">{displayStreak}</span>
              <span className="mb-1 text-xs font-semibold text-lime">{displayStreak === 1 ? "day" : "days"}</span>
            </div>
            <p className="mt-3 border-t border-white/10 pt-3 text-[11px] font-semibold text-white/50">{isFresh ? "Starts with your next proof" : `Longest: ${profile.longestStreak}d`}</p>
          </div>

          <div className="rounded-[24px] bg-sand px-5 py-5 text-white shadow-card">
            <div className="flex items-start justify-between">
              <p className="text-sm font-semibold text-white/60">Credits</p>
              <div className="grid h-9 w-9 place-items-center rounded-2xl bg-lime/15 text-lime"><Zap size={18} fill="currentColor" /></div>
            </div>
            <div className="mt-2 flex items-end gap-1.5">
              <span className="text-4xl font-black tracking-[-0.08em] text-lime">{totalCredits}</span>
            </div>
            <p className="mt-3 border-t border-white/10 pt-3 text-[11px] font-semibold text-white/50">Earned across {completedDays.length} days</p>
          </div>
        </section>

        <section className="rounded-[24px] border border-ink/10 bg-mist p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-lime px-3 py-1 text-xs font-extrabold text-[#0D0E0C]">DAY {profile.currentDay}</span>
            {!liveDay12 && <span className="text-xs font-semibold text-ink/55">Due in {countdown}</span>}
            {liveDay12 && <span className="inline-flex items-center gap-1.5 rounded-full bg-moss/15 px-2.5 py-1 text-xs font-extrabold text-moss"><CheckCircle2 size={13} />Submitted</span>}
          </div>
          <h2 className="mt-4 text-[22px] font-black leading-tight tracking-[-0.045em]">{taskTitle}</h2>
          <p className="mt-2 text-sm leading-5 text-ink/60">{taskDescription}</p>
          <Link href="/day/12" className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-moss px-4 py-3.5 text-sm font-extrabold text-[#0D0E0C] transition hover:bg-lime focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2 focus:ring-offset-sand">
            {isFresh ? "See an example challenge" : liveDay12 ? "Review Day 12" : "Continue Day 12"} <ArrowRight size={17} strokeWidth={2.8} />
          </Link>
        </section>

        <section className="rounded-[24px] border border-ink/10 bg-mist p-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-bold text-ink/65">Journey to Day 60</p>
              <h2 className="mt-1 text-2xl font-black tracking-[-0.05em]">{displayCompletion}% complete</h2>
            </div>
            <span className="text-sm font-bold text-moss">{Math.min(displayDay, 60)}/60</span>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-label="Overall challenge completion" aria-valuenow={displayCompletion} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-moss transition-all" style={{ width: `${displayCompletion}%` }} />
          </div>
          <div className="mt-5"><ProgressGrid days={progress} /></div>
          <div className="mt-4 flex flex-wrap gap-3 text-[11px] font-semibold text-ink/55">
            <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-moss" />Done</span>
            <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-lime ring-1 ring-moss" />Today</span>
            {isRecovery && !liveDay12 && <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-clay" />Missed</span>}
            {isFrozen && <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#173049] ring-1 ring-[#7FCBFF]" />Frozen</span>}
          </div>
        </section>

        {/* Weekly recap */}
        <section className="rounded-[22px] border border-ink/10 bg-mist p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-extrabold tracking-[-0.02em]">This week</p>
            <span className="text-xs font-bold text-moss">{weeklyRecap.daysCompleted}/7 days · +{weeklyRecap.creditsEarned} credits</span>
          </div>
          <div className="mt-3 flex gap-1.5">
            {Array.from({ length: 7 }, (_, index) => (
              <div key={index} className={`h-2.5 flex-1 rounded-full ${index < weeklyRecap.daysCompleted ? "bg-moss" : "bg-ink/10"}`} />
            ))}
          </div>
        </section>

        {/* Streak freeze — only surfaced during a recovery scenario */}
        {isRecovery && !liveDay12 && (
          <section className="rounded-[22px] border border-[#7FCBFF]/25 bg-[#12202E] p-4">
            <div className="flex gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#173049] text-[#7FCBFF]"><Snowflake size={19} /></div>
              <div className="flex-1">
                <h2 className="font-extrabold tracking-[-0.025em]">Use a streak freeze</h2>
                <p className="mt-1 text-sm leading-5 text-ink/60">Spend 15 credits to protect your streak instead of losing it.</p>
              </div>
            </div>
            {freezeConfirmed ? (
              <p className="mt-3 rounded-xl bg-sand p-3 text-sm leading-5 text-ink/70">Streak protected. Longest streak stays intact.</p>
            ) : (
              <>
                <button
                  type="button"
                  disabled={!streakFreezeAvailable}
                  onClick={() => { applyStreakFreeze(); setFreezeConfirmed(true); }}
                  className="mt-3 rounded-xl bg-[#7FCBFF] px-3.5 py-2.5 text-xs font-extrabold text-[#0D0E0C] transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Use a streak freeze (15 credits)
                </button>
                {!streakFreezeAvailable && <p className="mt-2 text-xs font-semibold text-ink/45">Not enough credits — earn 15+ to unlock this.</p>}
              </>
            )}
          </section>
        )}

        {/* Milestone badges */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-black tracking-[-0.04em]">Badges</h2>
            <span className="text-xs font-bold text-moss">{unlockedBadges.length}/{badgeConfig.length} unlocked</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {badgeConfig.map((badge) => {
              const unlocked = unlockedBadges.some((b) => b.id === badge.id);
              return (
                <div
                  key={badge.id}
                  className={`w-[132px] shrink-0 rounded-[18px] border p-3.5 ${unlocked ? "border-clay/25 bg-[#241A14]" : "border-ink/10 bg-mist opacity-60 grayscale"}`}
                >
                  <div className={`grid h-9 w-9 place-items-center rounded-xl ${unlocked ? "bg-clay text-[#0D0E0C]" : "bg-ink/10 text-ink/40"}`}>
                    {unlocked ? <Trophy size={17} /> : <Lock size={15} />}
                  </div>
                  <p className="mt-2.5 text-xs font-extrabold leading-tight tracking-[-0.02em]">{badge.name}</p>
                  <p className="mt-1 text-[10.5px] leading-4 text-ink/50">{badge.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-black tracking-[-0.04em]">Past days</h2><span className="text-xs font-bold text-moss">Your proof, day by day</span></div>
          <DayHistory entries={completedDays} />
        </section>

        {/* Redeem credits */}
        <details className="group rounded-[22px] border border-ink/10 bg-mist p-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-lime/15 text-lime"><Gift size={18} /></div>
              <span className="text-sm font-extrabold tracking-[-0.02em]">Redeem your credits</span>
            </div>
            <ChevronDown size={17} className="shrink-0 text-ink/40 transition group-open:rotate-180" />
          </summary>
          <div className="mt-4 space-y-2.5">
            {rewards.map((reward) => {
              const redeemed = redeemedRewardIds.includes(reward.id);
              const affordable = totalCredits >= reward.cost;
              return (
                <div key={reward.id} className="flex items-center gap-3 rounded-xl bg-sand p-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">{reward.name}</p>
                    <p className="mt-0.5 text-xs leading-4 text-ink/50">{reward.description}</p>
                  </div>
                  <button
                    type="button"
                    disabled={redeemed || !affordable}
                    onClick={() => redeemReward(reward.id)}
                    className="shrink-0 rounded-lg bg-moss px-3 py-2 text-[11px] font-extrabold text-[#0D0E0C] transition hover:bg-lime disabled:cursor-not-allowed disabled:bg-ink/15 disabled:text-ink/40"
                  >
                    {redeemed ? "Redeemed" : `${reward.cost} cr`}
                  </button>
                </div>
              );
            })}
          </div>
        </details>

        {/* Peer leaderboard (mock) */}
        <details className="group rounded-[22px] border border-ink/10 bg-mist p-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold tracking-[-0.02em]">See this week’s leaderboard</span>
              <span className="rounded-full bg-ink/10 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.06em] text-ink/45">Sample data</span>
            </div>
            <ChevronDown size={17} className="shrink-0 text-ink/40 transition group-open:rotate-180" />
          </summary>
          <div className="mt-3 divide-y divide-ink/8">
            {leaderboard.map((entry, index) => {
              const isCurrentStudent = entry.name === profile.name || (index === 2 && !profile.name);
              return (
                <div key={entry.name} className={`flex items-center gap-3 py-2.5 ${isCurrentStudent ? "rounded-lg bg-lime/10 px-2" : ""}`}>
                  <span className="w-5 shrink-0 text-xs font-extrabold text-ink/40">{index + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-sm font-bold ${isCurrentStudent ? "text-lime" : ""}`}>{entry.name}{isCurrentStudent ? " (you)" : ""}</p>
                    <p className="text-xs text-ink/45">{entry.track}</p>
                  </div>
                  <span className="shrink-0 text-xs font-extrabold text-ink/60">{entry.streak}d</span>
                </div>
              );
            })}
          </div>
        </details>

        <section className={`rounded-[22px] border p-4 ${recoveryChosen ? "border-moss/30 bg-mist" : "border-ink/10 bg-mist"}`}>
          <div className="flex gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime text-[#0D0E0C]"><RotateCcw size={19} /></div>
            <div className="flex-1"><h2 className="font-extrabold tracking-[-0.025em]">Need a reset?</h2><p className="mt-1 text-sm leading-5 text-ink/60">A missed day does not erase your progress. Pick a smaller next step and keep moving.</p></div>
          </div>
          {showReset && <div className="mt-3 rounded-xl bg-sand p-3 text-sm leading-5 text-ink/70">{recoveryChosen ? "Your 15-minute comeback plan is set. Start with one visible change, then share what you learned." : "Start with a 15-minute progress update: one small change, one honest reflection, one step forward."}</div>}
          <button type="button" onClick={() => { setShowReset(true); setRecoveryChosen(true); }} className="mt-3 text-sm font-extrabold text-moss underline decoration-moss/30 underline-offset-4">{recoveryChosen ? "Comeback plan saved" : "Plan a small comeback"}</button>
        </section>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 text-[11px] text-ink/35"><Award size={13} />Local demo data only</div>
          <button type="button" onClick={resetDemoData} className="text-[11px] font-bold text-ink/40 underline decoration-ink/20 underline-offset-2 transition hover:text-ink/60">Reset demo data</button>
        </div>
      </div>
    </main>
  );
}
