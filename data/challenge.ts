export type DayStatus = "complete" | "current" | "missed" | "upcoming" | "frozen";

export type Student = {
  name?: string;
  track?: string;
  currentDay: number;
  streak: number;
  longestStreak: number;
  completion: number;
  standing: string;
  hasMissedDay?: boolean;
};

export const student: Student = {
  name: "Aarav Sharma",
  track: "Full-stack development",
  currentDay: 12,
  streak: 11,
  longestStreak: 11,
  completion: 18,
  standing: "Top 18% this week",
};

// These variants keep the UI resilient when a student is new, has missed a day,
// or has not finished setting up their profile.
export const studentStates = {
  newStudent: { currentDay: 1, streak: 0, longestStreak: 0, completion: 0, standing: "Your first check-in awaits" },
  recovery: { name: "Aarav Sharma", track: "Full-stack development", currentDay: 12, streak: 0, longestStreak: 11, completion: 18, standing: "Come back when you are ready", hasMissedDay: true },
  incompleteProfile: { currentDay: 12, streak: 0, longestStreak: 0, completion: 18, standing: "A good start is still a start" },
} satisfies Record<string, Student>;

export const todayTask = {
  day: 12,
  title: "Build a responsive pricing page",
  deadline: "Tonight, 11:59 PM",
  estimate: "45–60 min",
  intro: "Make something clear, polished, and useful — then leave a visible trace of the work.",
  build: "Create a pricing page for any product you care about. It should help a visitor compare plans and confidently choose one.",
  requirements: [
    "Include at least 3 pricing tiers with a clear CTA",
    "Make the layout work at mobile and desktop sizes",
    "Use visual hierarchy to highlight one recommended plan",
    "Add a concise FAQ or comparison detail",
  ],
  technologies: ["HTML + CSS", "React", "Tailwind CSS", "Figma to code"],
  definitionOfDone: ["A live or local page you can show", "A meaningful GitHub commit", "A short LinkedIn reflection"],
};

export type ProofType = "commit" | "post" | "both" | "fallback";

export type DayLogEntry = {
  day: number;
  title: string;
  time: string;
  type: ProofType;
  credits: number;
};

// Credits awarded per submission. A full submission (GitHub + LinkedIn proof)
// earns more than the smaller "15-minute update" fallback — the fallback still
// counts toward the streak, it just isn't worth as much, which keeps the
// incentive honest rather than turning the fallback into a loophole.
export const creditsConfig = { full: 20, fallback: 10 } as const;

// Days 1–11 of Aarav's history. Order is oldest → newest; the dashboard/context
// reverses this for display and prepends Day 12 once it's submitted.
export const pastDaysLog: DayLogEntry[] = [
  { day: 1, title: "Personal profile card", time: "11 days ago", type: "both", credits: creditsConfig.full },
  { day: 2, title: "Todo list with local storage", time: "10 days ago", type: "both", credits: creditsConfig.full },
  { day: 3, title: "Recipe search UI", time: "9 days ago", type: "commit", credits: creditsConfig.full },
  { day: 4, title: "Markdown notes editor", time: "8 days ago", type: "both", credits: creditsConfig.full },
  { day: 5, title: "Quick fix: navbar bug", time: "7 days ago", type: "fallback", credits: creditsConfig.fallback },
  { day: 6, title: "Expense tracker chart", time: "6 days ago", type: "both", credits: creditsConfig.full },
  { day: 7, title: "Movie search with API", time: "5 days ago", type: "commit", credits: creditsConfig.full },
  { day: 8, title: "Dark mode toggle system", time: "4 days ago", type: "post", credits: creditsConfig.full },
  { day: 9, title: "Accessible login form", time: "3 days ago", type: "commit", credits: creditsConfig.full },
  { day: 10, title: "Pomodoro timer", time: "2 days ago", type: "post", credits: creditsConfig.full },
  { day: 11, title: "Weather card with loading states", time: "Yesterday", type: "commit", credits: creditsConfig.full },
];

export function getProgress(currentDay = student.currentDay, hasMissedDay = false, frozenDay?: number): DayStatus[] {
  return Array.from({ length: 60 }, (_, index) => {
    const day = index + 1;
    if (frozenDay && day === frozenDay) return "frozen";
    if (day < currentDay) return hasMissedDay && day === currentDay - 1 ? "missed" : "complete";
    if (day === currentDay) return "current";
    return "upcoming";
  });
}

// --- Streak freeze -----------------------------------------------------

export const streakFreezeCost = 15;

// --- Milestone badges ----------------------------------------------------
// Unlocked purely as a function of completedDays.length — never stored
// separately, so they can never drift out of sync with actual progress.

export type Badge = { id: string; threshold: number; name: string; description: string };

export const badges: Badge[] = [
  { id: "week-one", threshold: 7, name: "First week", description: "7 days of visible proof." },
  { id: "fortnight", threshold: 14, name: "Fortnight streak", description: "14 days without breaking the chain." },
  { id: "halfway", threshold: 30, name: "Halfway there", description: "30 days — half the journey done." },
  { id: "finisher", threshold: 60, name: "60-day finisher", description: "The full trail, start to finish." },
];

// --- Rewards (cosmetic credit sink) ---------------------------------------

export type Reward = { id: string; name: string; cost: number; description: string };

export const rewards: Reward[] = [
  { id: "lime-accent", name: "Alternate accent color", cost: 25, description: "Swap the lime accent for a warmer tone across the app." },
  { id: "profile-badge", name: "Founding builder badge", cost: 40, description: "A small badge on your profile marking an early cohort." },
  { id: "day13-preview", name: "Day 13 sneak peek", cost: 60, description: "See tomorrow's brief a little early." },
  { id: "custom-title", name: "Custom dashboard title", cost: 15, description: "A personalized one-line tagline under your name." },
];

// --- Peer leaderboard (mock, clearly illustrative) ------------------------

export type LeaderboardEntry = { name: string; track: string; streak: number };

export const leaderboard: LeaderboardEntry[] = [
  { name: "Priya Nair", track: "Data & AI", streak: 14 },
  { name: "Marcus Webb", track: "Frontend systems", streak: 13 },
  { name: "Aarav Sharma", track: "Full-stack development", streak: 11 },
  { name: "Sofia Reyes", track: "Full-stack development", streak: 10 },
  { name: "Kenji Ito", track: "Your own mix", streak: 9 },
  { name: "Elena Petrova", track: "Data & AI", streak: 8 },
  { name: "Oluwaseun Ade", track: "Frontend systems", streak: 6 },
].sort((a, b) => b.streak - a.streak);

// --- Track-aware tasks -----------------------------------------------------

export type Task = typeof todayTask;

export const tasksByTrack: Record<string, Task> = {
  "Full-stack development": todayTask,
  "Frontend systems": {
    day: 12,
    title: "Build an accessible dropdown component",
    deadline: "Tonight, 11:59 PM",
    estimate: "45–60 min",
    intro: "Make something clear, polished, and useful — then leave a visible trace of the work.",
    build: "Create a reusable dropdown/select component that works with keyboard, screen readers, and touch.",
    requirements: [
      "Full keyboard navigation (arrow keys, escape, enter)",
      "Correct ARIA roles and states",
      "Make the layout work at mobile and desktop sizes",
      "Add a short usage note or demo page",
    ],
    technologies: ["HTML + CSS", "React", "Tailwind CSS", "ARIA"],
    definitionOfDone: ["A live or local page you can show", "A meaningful GitHub commit", "A short LinkedIn reflection"],
  },
  "Data & AI": {
    day: 12,
    title: "Build a small data-exploration notebook or dashboard",
    deadline: "Tonight, 11:59 PM",
    estimate: "45–60 min",
    intro: "Make something clear, polished, and useful — then leave a visible trace of the work.",
    build: "Take any small public dataset and produce three clear, honest visualizations with a short written takeaway.",
    requirements: [
      "Include at least 3 distinct charts or summaries",
      "Label axes/units clearly and cite the data source",
      "Write a 2–3 sentence takeaway per chart",
      "Keep the notebook or page readable top to bottom",
    ],
    technologies: ["Python", "Pandas", "Jupyter", "Plotly / matplotlib"],
    definitionOfDone: ["A live or local page you can show", "A meaningful GitHub commit", "A short LinkedIn reflection"],
  },
  "Your own mix": todayTask,
};

export function getTaskForTrack(track?: string): Task {
  if (!track) return todayTask;
  return tasksByTrack[track] ?? todayTask;
}
