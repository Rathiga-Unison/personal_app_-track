import { z } from "zod";

export const meetingStatusSchema = z.enum([
  "upcoming",
  "in_progress",
  "completed",
  "missed"
]);

export const meetingPrioritySchema = z.enum([
  "low",
  "medium",
  "high"
]);

export const meetingSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  status: meetingStatusSchema,
  locationOrLink: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  priority: meetingPrioritySchema,
  createdAt: z.string(),
  updatedAt: z.string()
});

export const meetingInputSchema = meetingSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const meetingUpdateSchema = meetingInputSchema.partial();

export const dailySummarySchema = z.object({
  date: z.string(),
  totalMeetings: z.number().int().nonnegative(),
  completedMeetings: z.number().int().nonnegative(),
  nextMeeting: meetingSchema.nullable(),
  currentMeeting: meetingSchema.nullable(),
  freeSlots: z.array(
    z.object({
      startTime: z.string(),
      endTime: z.string(),
      durationMinutes: z.number().int().nonnegative()
    })
  )
});

export type MeetingStatus = z.infer<typeof meetingStatusSchema>;
export type MeetingPriority = z.infer<typeof meetingPrioritySchema>;
export type Meeting = z.infer<typeof meetingSchema>;
export type MeetingInput = z.infer<typeof meetingInputSchema>;
export type MeetingUpdate = z.infer<typeof meetingUpdateSchema>;
export type DailySummary = z.infer<typeof dailySummarySchema>;