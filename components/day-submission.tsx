"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Clock3, ExternalLink, Github, Linkedin, Lightbulb, Send, ShieldCheck, Sparkles, Trophy, Zap } from "lucide-react";
import { getTaskForTrack, student } from "@/data/challenge";
import { PageHeader } from "./page-header";
import { useChallenge } from "./challenge-provider";
import { useCountdownToMidnight } from "@/hooks/use-countdown";
import { ConfettiBurst } from "./confetti-burst";
import { ProofCard } from "./proof-card";

type FieldName = "repository" | "commit" | "linkedin";
type Fields = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const urlPattern = /^https?:\/\/[^\s/$.?#][^\s]*$/i;

function Field({ id, label, placeholder, value, error, onChange }: { id: FieldName; label: string; placeholder: string; value: string; error?: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-extrabold text-ink">{label}</label>
      <input id={id} name={id} type="url" inputMode="url" autoCapitalize="none" autoCorrect="off" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={`w-full rounded-xl border bg-mist px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:ring-2 ${error ? "border-[#FF8A67] focus:border-[#FF8A67] focus:ring-[#FF8A67]/20" : "border-ink/15 focus:border-moss focus:ring-moss/15"}`} />
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs font-semibold text-[#FF9D78]">{error}</p>}
    </div>
  );
}

export function DaySubmission() {
  const {
    day12Submitted,
    day12SubmissionType,
    creditsEarnedToday,
    streakBonusEarnedToday,
    totalCredits,
    submitDay12,
    newlyUnlockedBadge,
    dismissNewlyUnlockedBadge,
    profile,
  } = useChallenge();
  const [fields, setFields] = useState<Fields>({ repository: "", commit: "", linkedin: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [showFallback, setShowFallback] = useState(false);
  const countdown = useCountdownToMidnight();

  const task = getTaskForTrack(profile.track);
  const studentName = profile.name?.trim() || student.name || "Builder";

  const updateField = (field: FieldName, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Errors = {};
    (Object.keys(fields) as FieldName[]).forEach((field) => {
      const value = fields[field].trim();
      if (!value) nextErrors[field] = "Add a link so you can keep a record of today’s work.";
      else if (!urlPattern.test(value)) nextErrors[field] = "Enter a full URL starting with https://";
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) submitDay12("full");
  };

  if (day12Submitted) {
    const isFallback = day12SubmissionType === "fallback";
    const baseCredits = creditsEarnedToday - streakBonusEarnedToday;
    return (
      <main className="app-shell safe-bottom">
        <PageHeader back="/dashboard" />
        <div className="relative flex min-h-[calc(100vh-80px)] flex-col px-5 pb-8 pt-10">
          <ConfettiBurst />
          <div className="grid h-16 w-16 place-items-center rounded-[22px] bg-lime text-[#0D0E0C] shadow-card"><Check size={34} strokeWidth={3} /></div>
          <p className="mt-8 text-sm font-bold text-moss">DAY 12 SAVED LOCALLY</p>
          <h1 className="mt-2 text-[34px] font-black leading-[1.05] tracking-[-0.06em]">You showed up.<br />That matters.</h1>
          <p className="mt-4 max-w-sm text-[15px] leading-6 text-ink/65">{isFallback ? "Your 15-minute update has been marked as complete in this demo." : "Your proof has been marked as complete in this demo."} No external GitHub or LinkedIn submission was made.</p>

          <div className="mt-6 flex items-center gap-3 rounded-[22px] border border-lime/20 bg-mist p-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lime/15 text-lime"><Zap size={21} fill="currentColor" /></div>
            <div>
              {streakBonusEarnedToday > 0 ? (
                <p className="text-sm font-extrabold text-lime">+{baseCredits} credits, plus a +{streakBonusEarnedToday} streak bonus ({creditsEarnedToday} total)</p>
              ) : (
                <p className="text-sm font-extrabold text-lime">+{creditsEarnedToday} credits earned</p>
              )}
              <p className="mt-0.5 text-xs text-ink/55">Total balance: {totalCredits} credits</p>
            </div>
          </div>

          {newlyUnlockedBadge && (
            <div className="mt-4 flex items-center gap-3 rounded-[22px] border border-clay/25 bg-[#241A14] p-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-clay text-[#0D0E0C]"><Trophy size={20} /></div>
              <div className="flex-1">
                <p className="text-sm font-extrabold">Badge unlocked: {newlyUnlockedBadge.name}</p>
                <p className="mt-0.5 text-xs text-ink/55">{newlyUnlockedBadge.description}</p>
              </div>
              <button type="button" onClick={dismissNewlyUnlockedBadge} aria-label="Dismiss badge callout" className="shrink-0 text-xs font-bold text-ink/40">✕</button>
            </div>
          )}

          <div className="mt-4 rounded-[22px] border border-moss/15 bg-mist p-4">
            <div className="flex items-center gap-3"><CheckCircle2 className="text-moss" size={21} /><p className="text-sm font-bold">Day 12 is now part of your story.</p></div>
            <p className="mt-2 pl-[33px] text-sm leading-5 text-ink/60">Take a breath. Tomorrow’s build will be waiting when you are.</p>
          </div>

          <ProofCard name={studentName} day={12} taskTitle={task.title} streak={student.streak + 1} />

          <Link href="/dashboard" className="mt-6 flex w-full items-center justify-center rounded-2xl bg-moss px-4 py-4 text-sm font-extrabold text-[#0D0E0C] transition hover:bg-lime focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2 focus:ring-offset-sand">Back to dashboard</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell safe-bottom">
      <PageHeader back="/dashboard" />
      <div className="space-y-6 px-5 pb-7">
        <section className="pt-1">
          <p className="text-sm font-bold text-moss">DAY 12 <span className="px-1 text-ink/35">/</span> 60</p>
          <h1 className="mt-2 text-[31px] font-black leading-[1.08] tracking-[-0.06em]">{task.title}</h1>
          <p className="mt-3 text-[15px] leading-6 text-ink/65">{task.intro}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold text-ink/60">
            <span className="flex items-center gap-2"><Clock3 size={17} className="text-moss" />Estimated time: {task.estimate}</span>
            <span className="flex items-center gap-2"><Sparkles size={15} className="text-lime" />Due in {countdown}</span>
          </div>
        </section>

        <section className="rounded-[22px] border border-ink/10 bg-mist p-5 shadow-card">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-moss">What to build</p>
          <p className="mt-2 text-[15px] leading-6 text-ink/70">{task.build}</p>
          <div className="mt-4 flex flex-wrap gap-2">{task.technologies.map((tech) => <span key={tech} className="rounded-full bg-sand px-3 py-1.5 text-xs font-bold text-ink/70">{tech}</span>)}</div>
        </section>

        <section>
          <h2 className="text-lg font-black tracking-[-0.04em]">Requirements</h2>
          <ul className="mt-3 space-y-2.5">{task.requirements.map((requirement) => <li key={requirement} className="flex gap-3 rounded-xl bg-mist px-3.5 py-3 text-sm leading-5 text-ink/70"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-moss/30 text-moss"><Check size={12} /></span>{requirement}</li>)}</ul>
        </section>

        <section className="rounded-[20px] bg-sand p-4 text-white">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-lime">Definition of done</p>
          <ul className="mt-3 space-y-2">{task.definitionOfDone.map((item) => <li key={item} className="flex items-center gap-2.5 text-sm text-white/80"><CheckCircle2 size={16} className="shrink-0 text-lime" />{item}</li>)}</ul>
        </section>

        <section className="rounded-[22px] border border-[#FFAA78]/30 bg-[#251B14] p-4">
          <div className="flex gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-clay text-[#0D0E0C]"><Lightbulb size={19} /></div><div><h2 className="font-extrabold tracking-[-0.025em]">Momentum note</h2><p className="mt-1 text-sm leading-5 text-ink/70">Your goal tonight is not perfection. Leave one visible proof that you showed up.</p></div></div>
          {showFallback && (
            <div className="mt-3 rounded-xl bg-mist p-3">
              <p className="text-sm leading-5 text-ink/70">That counts. Share a 15-minute progress update: what changed, what you learned, and your next step.</p>
              <button type="button" onClick={() => submitDay12("fallback")} className="mt-3 flex items-center gap-2 rounded-xl bg-clay px-3.5 py-2.5 text-xs font-extrabold text-[#0D0E0C] transition hover:brightness-95">
                Count today’s 15-minute update <Send size={14} />
              </button>
            </div>
          )}
          <button type="button" onClick={() => setShowFallback((visible) => !visible)} className="mt-3 text-sm font-extrabold text-moss underline decoration-moss/30 underline-offset-4">{showFallback ? "Hide fallback plan" : "Submit a 15-minute progress update instead"}</button>
        </section>

        <form noValidate onSubmit={submit} className="space-y-4 rounded-[24px] border border-ink/10 bg-mist p-5">
          <div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-xl bg-sand text-moss"><Github size={19} /></div><div><h2 className="font-black tracking-[-0.035em]">GitHub proof</h2><p className="text-xs text-ink/55">Link the work you want to remember.</p></div></div>
          <Field id="repository" label="Repository URL" value={fields.repository} onChange={(value) => updateField("repository", value)} error={errors.repository} placeholder="https://github.com/you/project" />
          <Field id="commit" label="Commit URL" value={fields.commit} onChange={(value) => updateField("commit", value)} error={errors.commit} placeholder="https://github.com/you/project/commit/..." />
          <div className="my-5 border-t border-ink/10" />
          <div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-xl bg-sand text-[#0A66C2]"><Linkedin size={18} /></div><div><h2 className="font-black tracking-[-0.035em]">LinkedIn proof</h2><p className="text-xs text-ink/55">Share the learning, not just the result.</p></div></div>
          <Field id="linkedin" label="LinkedIn post URL" value={fields.linkedin} onChange={(value) => updateField("linkedin", value)} error={errors.linkedin} placeholder="https://www.linkedin.com/posts/..." />
          <p className="flex gap-2 rounded-xl bg-sand px-3 py-2.5 text-xs leading-5 text-ink/55"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-moss" />Proof is here to celebrate your progress, never to punish you. This demo stores nothing externally.</p>
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-moss px-4 py-3.5 text-sm font-extrabold text-[#0D0E0C] transition hover:bg-lime focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2 focus:ring-offset-sand">Mark Day 12 complete · +20 credits <Send size={17} /></button>
        </form>

        <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-ink/45"><ExternalLink size={13} />Links are checked only for a valid-looking format in this demo.</p>
      </div>
    </main>
  );
}
