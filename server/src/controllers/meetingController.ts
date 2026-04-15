import type { Request, Response } from "express";
import { createMeetingSchema, updateMeetingSchema, updateMeetingStatusSchema } from "../schemas/meetingSchema.js";
import {
  createMeeting,
  deleteMeeting,
  listMeetingsByDate,
  updateMeeting,
  updateMeetingStatus
} from "../services/meetingService.js";

export async function getMeetings(request: Request, response: Response): Promise<void> {
  const date = request.query.date;

  if (typeof date !== "string") {
    response.status(400).json({ message: "Query param 'date' is required." });
    return;
  }

  const meetings = await listMeetingsByDate(date);
  response.json(meetings);
}

export async function postMeeting(request: Request, response: Response): Promise<void> {
  const payload = createMeetingSchema.parse(request.body);
  const meeting = await createMeeting(payload);
  response.status(201).json(meeting);
}

export async function putMeeting(request: Request, response: Response): Promise<void> {
  const payload = updateMeetingSchema.parse(request.body);
  const meeting = await updateMeeting(request.params.id, payload);
  response.json(meeting);
}

export async function patchMeetingStatus(request: Request, response: Response): Promise<void> {
  const payload = updateMeetingStatusSchema.parse(request.body);
  const meeting = await updateMeetingStatus(request.params.id, payload.status);
  response.json(meeting);
}

export async function removeMeeting(request: Request, response: Response): Promise<void> {
  await deleteMeeting(request.params.id);
  response.status(204).send();
}