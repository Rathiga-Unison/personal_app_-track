import type { Meeting } from "@meeting-scheduler/shared";
import { Button } from "../ui/Button";

type Props = {
  meeting: Meeting;
  onEdit: (meeting: Meeting) => void;
  onDelete: (id: string) => void;
  onCycleStatus: (meeting: Meeting) => void;
};

const statusLabel: Record<Meeting["status"], string> = {
  upcoming: "Upcoming",
  in_progress: "In progress",
  completed: "Completed",
  missed: "Missed"
};

export function MeetingCard({ meeting, onEdit, onDelete, onCycleStatus }: Props) {
  return (
    <article className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-teal-300/70">{meeting.priority}</p>
          <h3 className="text-lg font-semibold text-white">{meeting.title}</h3>
          <p className="mt-1 text-sm text-slate-300">
            {meeting.startTime} - {meeting.endTime}
          </p>
          {meeting.locationOrLink ? (
            <p className="mt-2 text-sm text-slate-400">{meeting.locationOrLink}</p>
          ) : null}
          {meeting.notes ? <p className="mt-2 text-sm text-slate-400">{meeting.notes}</p> : null}
        </div>
        <span className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-xs text-slate-300">
          {statusLabel[meeting.status]}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => onCycleStatus(meeting)}>
          Update status
        </Button>
        <Button variant="secondary" onClick={() => onEdit(meeting)}>
          Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(meeting.id)}>
          Delete
        </Button>
      </div>
    </article>
  );
}