import type { Meeting } from "@meeting-scheduler/shared";
import { MeetingCard } from "./MeetingCard";

type Props = {
  meetings: Meeting[];
  onEdit: (meeting: Meeting) => void;
  onDelete: (id: string) => void;
  onCycleStatus: (meeting: Meeting) => void;
};

export function MeetingList({ meetings, onEdit, onDelete, onCycleStatus }: Props) {
  if (meetings.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-10 text-center text-slate-400">
        No meetings yet for this day. Add one to start tracking your schedule.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {meetings.map((meeting) => (
        <MeetingCard
          key={meeting.id}
          meeting={meeting}
          onEdit={onEdit}
          onDelete={onDelete}
          onCycleStatus={onCycleStatus}
        />
      ))}
    </div>
  );
}