import { zodResolver } from "@hookform/resolvers/zod";
import { meetingInputSchema, type Meeting, type MeetingInput } from "@meeting-scheduler/shared";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";

type Props = {
  date: string;
  initialValue?: Meeting | null;
  onCancel?: () => void;
  onSubmit: (value: MeetingInput) => Promise<void> | void;
  isSubmitting?: boolean;
};

const defaultValues = (date: string): MeetingInput => ({
  title: "",
  date,
  startTime: "09:00",
  endTime: "09:30",
  status: "upcoming",
  locationOrLink: "",
  notes: "",
  priority: "medium"
});

export function MeetingForm({ date, initialValue, onCancel, onSubmit, isSubmitting }: Props) {
  const form = useForm<MeetingInput>({
    resolver: zodResolver(meetingInputSchema),
    defaultValues: initialValue ?? defaultValues(date)
  });

  useEffect(() => {
    form.reset(initialValue ?? defaultValues(date));
  }, [date, form, initialValue]);

  return (
    <form
      className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/60 p-6 shadow-panel"
      onSubmit={form.handleSubmit(async (values) => onSubmit(values))}
    >
      <div className="grid gap-2">
        <label className="text-sm text-slate-300">Meeting title</label>
        <Input placeholder="Team standup" {...form.register("title")} />
        <p className="text-xs text-rose-300">{form.formState.errors.title?.message}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">Date</label>
          <Input type="date" {...form.register("date")} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">Priority</label>
          <Select {...form.register("priority")}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">Start</label>
          <Input type="time" {...form.register("startTime")} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">End</label>
          <Input type="time" {...form.register("endTime")} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">Status</label>
          <Select {...form.register("status")}>
            <option value="upcoming">Upcoming</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
            <option value="missed">Missed</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-2">
        <label className="text-sm text-slate-300">Location or link</label>
        <Input placeholder="Zoom / Meeting room A" {...form.register("locationOrLink")} />
      </div>

      <div className="grid gap-2">
        <label className="text-sm text-slate-300">Notes</label>
        <Input placeholder="Agenda or prep notes" {...form.register("notes")} />
      </div>

      <div className="flex gap-3">
        <Button disabled={isSubmitting} type="submit">
          {initialValue ? "Save changes" : "Add meeting"}
        </Button>
        {onCancel ? (
          <Button disabled={isSubmitting} type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}