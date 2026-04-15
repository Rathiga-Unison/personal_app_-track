import type { Meeting, MeetingInput, MeetingStatus, MeetingUpdate } from "@meeting-scheduler/shared";
import { http } from "./http";

export function getMeetings(date: string) {
  return http<Meeting[]>(`/meetings?date=${date}`);
}

export function createMeeting(payload: MeetingInput) {
  return http<Meeting>("/meetings", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function updateMeeting(id: string, payload: MeetingUpdate) {
  return http<Meeting>(`/meetings/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export function updateMeetingStatus(id: string, status: MeetingStatus) {
  return http<Meeting>(`/meetings/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
}

export function deleteMeeting(id: string) {
  return http<void>(`/meetings/${id}`, {
    method: "DELETE"
  });
}