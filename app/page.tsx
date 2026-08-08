import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  Code2,
  Flame,
  Github,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { ProgressGrid } from "@/components/progress-grid";
import { TrackPicker } from "@/components/track-picker";
import { getProgress } from "@/data/challenge";

const dailyLoop = [
  { number: "01", title: "Choose one clear task", copy: "A practical prompt that fits around classes, assignments, and real life." },
  { number: "02", title: "Make it before you overthink it", copy: "Build the smallest useful version. Polished enough to show, not perfect." },
  { number: "03", title: "Leave visible proof", copy: "Save your GitHub commit and share the learning behind it." },
];

const faqs = [
  ["What if I’m still a beginner?", "That is exactly where this works best. You bring the curiosity; the daily structure helps you build proof as you learn."],
  ["What happens if I miss a day?", "You are not kicked out or shamed. Use a smaller recovery action, show up again, and keep your longer story moving."],
  ["Do I have to post something impressive?", "No. Share what you made, what challenged you, and what you will try next. Honest progress is the point."],
];

export default function HomePage() {
  const preview = getProgress(18);

  return (
    <main className="app-shell safe-bottom overflow-hidden bg-sand">
      <header className="flex items-center justify-between px-5 py-5">
        <Brand />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-mist px-3 py-1.5 text-[11px] font-extrabold text-ink"><span className="h-1.5 w-1.5 rounded-full bg-moss" />For college builders</span>
      </header>

      <div className="px-5 pb-10">
        <section className="relative overflow-hidden rounded-[30px] bg-sand px-6 pb-6 pt-7 text-white shadow-lift">
          <div className="absolute -right-10 top-10 h-40 w-40 rounded-full border border-lime/20" />
          <div className="absolute -right-2 top-20 h-24 w-24 rounded-full border border-lime/10" />
          <div className="absolute bottom-0 right-0 h-44 w-44 bg-[radial-gradient(circle_at_bottom_right,rgba(210,242,121,0.18),transparent_65%)]" />

          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold tracking-[0.04em] text-lime"><span className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_0_4px_rgba(210,242,121,0.12)]" />60 days of visible progress</p>
            <h1 className="mt-5 max-w-[19rem] text-[42px] font-black leading-[0.94] tracking-[-0.075em]">You’re closer than your resume can show.</h1>
            <p className="mt-5 max-w-[19rem] text-[15px] leading-6 text-white/70">ABTalks gives your late-night coding practice a simple rhythm: build one thing, leave one visible proof, repeat.</p>

            <div className="mt-6 grid grid-cols-3 border-y border-white/10 py-4">
              <div><p className="text-[22px] font-black tracking-[-0.06em] text-lime">60</p><p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white/45">days</p></div>
              <div className="border-x border-white/10 px-4"><p className="text-[22px] font-black tracking-[-0.06em] text-lime">1</p><p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white/45">build daily</p></div>
              <div className="pl-4"><p className="text-[22px] font-black tracking-[-0.06em] text-lime">2</p><p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white/45">proofs</p></div>
            </div>

            <Link href="/dashboard" className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-lime px-4 py-4 text-sm font-extrabold text-[#0D0E0C] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-2 focus:ring-offset-sand">Start your 60-day journey <ArrowRight size={18} strokeWidth={2.8} /></Link>
            <p className="mt-3 text-center text-xs font-medium text-white/45">A calm commitment. No perfection required.</p>
          </div>
        </section>

        <section className="relative -mt-1 mx-3 rounded-b-[24px] border-x border-b border-moss/25 bg-[#172016] px-4 pb-4 pt-5">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand text-lime"><BadgeCheck size={20} /></div>
            <div><p className="text-sm font-extrabold tracking-[-0.025em]">Your work should have a trail.</p><p className="mt-1 text-sm leading-5 text-ink/60">Not just a final project—60 small receipts that you kept showing up.</p></div>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div><p className="text-xs font-extrabold uppercase tracking-[0.14em] text-moss">Built for 11:40 PM</p><h2 className="mt-2 text-[29px] font-black leading-[1.02] tracking-[-0.06em]">A challenge with a human pace.</h2></div>
            <Clock3 size={24} className="mb-1 text-moss" />
          </div>
          <p className="mt-4 max-w-[21rem] text-[15px] leading-6 text-ink/65">You don’t need a free weekend or a viral project. You need a focused prompt, a believable next step, and a reason to return tomorrow.</p>

          <div className="mt-5 grid gap-3">
            <article className="rounded-[21px] bg-mist p-4 shadow-card">
              <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#38231B] text-[#FFAA78]"><Flame size={20} /></span><div><h3 className="font-extrabold tracking-[-0.025em]">Motivation that doesn’t shout</h3><p className="mt-0.5 text-sm leading-5 text-ink/60">Encouragement when you need it; a smaller fallback when you don’t have much left.</p></div></div>
            </article>
            <article className="rounded-[21px] bg-mist p-4 shadow-card">
              <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#172A2D] text-[#80C8FF]"><Code2 size={20} /></span><div><h3 className="font-extrabold tracking-[-0.025em]">Practice that becomes evidence</h3><p className="mt-0.5 text-sm leading-5 text-ink/60">Every day ends with work you can point to, reuse, and explain in an interview.</p></div></div>
            </article>
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-[28px] bg-sand p-5 text-white">
          <div className="flex items-start justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.14em] text-lime">The daily loop</p><h2 className="mt-2 text-[27px] font-black leading-[1.03] tracking-[-0.055em]">One small win.<br />A real record.</h2></div><span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-lime"><Sparkles size={19} /></span></div>
          <div className="mt-6 space-y-0">
            {dailyLoop.map((step, index) => <div key={step.number} className={`flex gap-4 ${index ? "border-t border-white/10 pt-4" : ""} ${index < dailyLoop.length - 1 ? "pb-4" : ""}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-lime text-xs font-black text-[#0D0E0C]">{step.number}</span><div><h3 className="font-extrabold">{step.title}</h3><p className="mt-1 text-sm leading-5 text-white/60">{step.copy}</p></div></div>)}
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-start justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.14em] text-moss">What Day 60 looks like</p><h2 className="mt-2 text-[29px] font-black leading-[1.02] tracking-[-0.06em]">Less explaining. More showing.</h2></div><ArrowUpRight size={25} className="mt-1 text-moss" /></div>
          <p className="mt-4 text-[15px] leading-6 text-ink/65">Choose the track that gives your next opportunity something concrete to notice.</p>
          <div className="mt-5 rounded-[24px] border border-moss/25 bg-[#172016] p-4">
            <div className="flex items-center justify-between"><div><p className="text-xs font-bold text-moss">A real 60-day trail</p><h3 className="mt-1 text-xl font-black tracking-[-0.045em]">60 builds. 60 lessons.</h3></div><span className="rounded-full bg-sand px-3 py-1.5 text-xs font-extrabold text-lime">Your pace</span></div>
            <div className="mt-5 rounded-[18px] bg-mist p-3.5"><div className="mb-3 flex items-center justify-between"><span className="text-xs font-extrabold text-ink/60">Day 18 of 60</span><span className="text-xs font-bold text-moss">Progress, not pressure</span></div><ProgressGrid days={preview} compact /></div>
            <div className="mt-4 grid grid-cols-2 gap-2"><span className="inline-flex items-center gap-2 rounded-xl bg-mist/70 px-3 py-2.5 text-xs font-bold text-ink/70"><Github size={15} className="text-moss" />GitHub commits</span><span className="inline-flex items-center gap-2 rounded-xl bg-mist/70 px-3 py-2.5 text-xs font-bold text-ink/70"><Linkedin size={15} className="text-[#0A66C2]" />Learning notes</span></div>
          </div>
        </section>

        <section className="mt-10 rounded-[26px] border border-ink/10 bg-mist p-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-moss">Pick your direction</p>
          <h2 className="mt-2 text-[27px] font-black leading-tight tracking-[-0.055em]">The structure adapts to your path.</h2>
          <TrackPicker />
          <p className="mt-4 text-sm leading-5 text-ink/60">The prompts give you momentum. The work becomes yours.</p>
        </section>

        <section className="mt-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-moss">Before you commit</p>
          <h2 className="mt-2 text-[28px] font-black tracking-[-0.06em]">A few honest answers.</h2>
          <div className="mt-4 divide-y divide-ink/10 rounded-[22px] border border-ink/10 bg-mist px-4">{faqs.map(([question, answer]) => <details key={question} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold"><span>{question}</span><ChevronDown size={18} className="shrink-0 transition group-open:rotate-180" /></summary><p className="pt-2 pr-6 text-sm leading-5 text-ink/60">{answer}</p></details>)}</div>
        </section>

        <section className="mt-10 rounded-[28px] bg-sand px-6 py-7 text-center text-white">
          <CircleCheck size={23} className="mx-auto text-lime" />
          <h2 className="mt-3 text-[28px] font-black leading-tight tracking-[-0.06em]">Give tonight’s effort a future.</h2>
          <p className="mt-3 text-sm leading-6 text-white/65">Start with one task. End with evidence that you showed up.</p>
          <Link href="/dashboard" className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-lime px-4 py-4 text-sm font-extrabold text-[#0D0E0C] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-2 focus:ring-offset-sand">I’m ready to build <ArrowRight size={18} strokeWidth={2.8} /></Link>
        </section>
      </div>

      <footer className="border-t border-white/10 bg-sand px-5 py-7 text-white"><Brand /><div className="mt-5 flex items-center gap-2 text-xs text-white/50"><Check size={14} className="text-lime" />Start where you are. Keep what you build.</div></footer>
    </main>
  );
}
