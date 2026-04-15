import { useState } from "react";
import { type Meeting, type MeetingInput } from "@meeting-scheduler/shared";
import { SummaryPanel } from "../components/meeting/SummaryPanel";
import { MeetingForm } from "../components/meeting/MeetingForm";
import { MeetingList } from "../components/meeting/MeetingList";
import { Button } from "../components/ui/Button";
import { useDailySchedule } from "../hooks/useDailySchedule";
import { useMeetingMutations, useMeetings } from "../hooks/useMeetings";
import { formatDisplayDate, getTodayDateString } from "../lib/date";

function getNextStatus(status: Meeting["status"]): Meeting["status"] {
  const order: Array<Meeting["status"]> = ["upcoming", "in_progress", "completed", "missed"];
  const index = order.indexOf(status);
  return order[(index + 1) % order.length];
}

export function DashboardPage() {
  const [date, setDate] = useState(getTodayDateString());
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [showForm, setShowForm] = useState(false);

  const meetingsQuery = useMeetings(date);
  const summaryQuery = useDailySchedule(date);
  const { createMutation, deleteMutation, statusMutation, updateMutation } = useMeetingMutations(date);

  async function handleCreate(values: MeetingInput) {
    if (editingMeeting) {
      await updateMutation.mutateAsync({ id: editingMeeting.id, payload: values });
      setEditingMeeting(null);
    } else {
      await createMutation.mutateAsync(values);
    }

    setShowForm(false);
  }

  return (
    <div className="grid gap-8">
      <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-teal-300/60">Today at a glance</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight text-white">
            Track every meeting, stay ahead of the next one, and protect your free time.
          </h2>
          <p className="mt-4 max-w-xl text-slate-300">
            Keep your day readable with a calm schedule view, live meeting status, and open-slot
            visibility.
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
          <label className="text-sm text-slate-300">Selected date</label>
          <input
            className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-white"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
          <p className="mt-3 text-sm text-slate-400">{formatDisplayDate(date)}</p>
        </div>
      </section>

      <SummaryPanel summary={summaryQuery.data} />

      <section className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="grid gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white">
                {editingMeeting ? "Edit meeting" : "Add a meeting"}
              </h3>
              <p className="text-sm text-slate-400">Plan the day with times, notes, and status.</p>
            </div>
            {!showForm ? (
              <Button onClick={() => setShowForm(true)}>New meeting</Button>
            ) : null}
          </div>

          {showForm ? (
            <MeetingForm
              date={date}
              initialValue={editingMeeting}
              isSubmitting={createMutation.isPending || updateMutation.isPending}
              onCancel={() => {
                setEditingMeeting(null);
                setShowForm(false);
              }}
              onSubmit={handleCreate}
            />
          ) : (
            <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-8 text-slate-400">
              Use <span className="text-white">New meeting</span> to add your first schedule item for{" "}
              {formatDisplayDate(date)}.
            </div>
          )}
        </div>

        <div className="grid gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">Meetings</h3>
            <p className="text-sm text-slate-400">Your day in chronological order.</p>
          </div>
          {meetingsQuery.isLoading ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-slate-400">
              Loading meetings...
            </div>
          ) : meetingsQuery.error ? (
            <div className="rounded-3xl border border-rose-400/20 bg-rose-500/10 p-8 text-rose-200">
              {(meetingsQuery.error as Error).message}
            </div>
          ) : (
            <MeetingList
              meetings={meetingsQuery.data ?? []}
              onEdit={(meeting) => {
                setEditingMeeting(meeting);
                setShowForm(true);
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
      </section>
    </div>
  );
}