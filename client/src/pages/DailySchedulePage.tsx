import { useMemo, useState } from "react";
import type { Meeting } from "@meeting-scheduler/shared";
import { MeetingList } from "../components/meeting/MeetingList";
import { Button } from "../components/ui/Button";
import { useMeetingMutations, useMeetings } from "../hooks/useMeetings";
import { formatDisplayDate, getTodayDateString } from "../lib/date";

type Filter = "all" | "upcoming" | "completed" | "missed";

function getNextStatus(status: Meeting["status"]): Meeting["status"] {
  const order: Array<Meeting["status"]> = ["upcoming", "in_progress", "completed", "missed"];
  const index = order.indexOf(status);
  return order[(index + 1) % order.length];
}

export function DailySchedulePage() {
  const [date, setDate] = useState(getTodayDateString());
  const [filter, setFilter] = useState<Filter>("all");
  const meetingsQuery = useMeetings(date);
  const { deleteMutation, statusMutation } = useMeetingMutations(date);

  const filteredMeetings = useMemo(() => {
    const meetings = meetingsQuery.data ?? [];

    if (filter === "all") {
      return meetings;
    }

    return meetings.filter((meeting) => meeting.status === filter);
  }, [filter, meetingsQuery.data]);

  return (
    <div className="grid gap-6">
      <section className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-teal-300/60">Schedule view</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{formatDisplayDate(date)}</h2>
          <p className="mt-2 text-slate-300">Filter the day and focus on what still needs attention.</p>
        </div>

        <div className="grid gap-3 md:grid-cols-[200px_auto]">
          <input
            className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-white"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {(["all", "upcoming", "completed", "missed"] as const).map((item) => (
              <Button
                key={item}
                variant={filter === item ? "primary" : "secondary"}
                onClick={() => setFilter(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {meetingsQuery.isLoading ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-slate-400">
          Loading schedule...
        </div>
      ) : meetingsQuery.error ? (
        <div className="rounded-3xl border border-rose-400/20 bg-rose-500/10 p-8 text-rose-200">
          {(meetingsQuery.error as Error).message}
        </div>
      ) : (
        <MeetingList
          meetings={filteredMeetings}
          onEdit={() => {
            return;
          }}
          onDelete={(id) => {
            void deleteMutation.mutateAsync(id);
          }}
          onCycleStatus={(meeting) => {
            void statusMutation.mutateAsync({
              id: meeting.id,
              status: getNextStatus(meeting.status)
            });
          }}
        />
      )}
    </div>
  );
}