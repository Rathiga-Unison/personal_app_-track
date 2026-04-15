import type { DailySummary } from "@meeting-scheduler/shared";

type Props = {
  summary: DailySummary | undefined;
};

export function SummaryPanel({ summary }: Props) {
  if (!summary) {
    return null;
  }

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-teal-400 to-cyan-300 p-6 text-slate-950 shadow-panel">
        <p className="text-xs uppercase tracking-[0.25em]">Next meeting</p>
        <h2 className="mt-3 text-2xl font-semibold">
          {summary.nextMeeting ? summary.nextMeeting.title : "You are clear"}
        </h2>
        <p className="mt-2 text-sm">
          {summary.nextMeeting
            ? `${summary.nextMeeting.startTime} - ${summary.nextMeeting.endTime}`
            : "No more meetings scheduled today."}
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Today</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">{summary.totalMeetings}</h2>
        <p className="mt-2 text-sm text-slate-300">Total meetings planned.</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Free slots</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">{summary.freeSlots.length}</h2>
        <p className="mt-2 text-sm text-slate-300">Open windows between 08:00 and 18:00.</p>
      </div>
    </section>
  );
}