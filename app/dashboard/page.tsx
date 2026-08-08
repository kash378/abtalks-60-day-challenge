import { DashboardClient } from "@/components/dashboard-client";
import { student, studentStates } from "@/data/challenge";

type DashboardPageProps = {
  searchParams: Promise<{ state?: string }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const { state } = await searchParams;
  const profile = state === "fresh" ? studentStates.newStudent : state === "recovery" ? studentStates.recovery : state === "incomplete" ? studentStates.incompleteProfile : student;

  // Live credits/streak wiring (context-driven) only applies to the default
  // profile — the fresh/recovery/incomplete states are fixed demo snapshots
  // of other points in the journey and stay static regardless of Day 12.
  return <DashboardClient profile={profile} isDefaultProfile={!state} />;
}
