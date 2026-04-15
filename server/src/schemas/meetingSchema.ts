import { meetingInputSchema, meetingStatusSchema, meetingUpdateSchema } from "@meeting-scheduler/shared";
import { z } from "zod";

export const createMeetingSchema = meetingInputSchema;

export const updateMeetingSchema = meetingUpdateSchema;

export const updateMeetingStatusSchema = z.object({
  status: meetingStatusSchema
});