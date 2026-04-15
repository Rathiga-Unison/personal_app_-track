import type { DailySummary, Meeting } from "@meeting-scheduler/shared";
import { listMeetingsByDate } from "./meetingService.js";
import { minutesToTimeString, timeStringToMinutes } from "../lib/time.js";

function getCurrentTimeString(): string {
  const now = new Date();
  return `${now.getHours().toString().padStart(2, "0")}:${now
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;
}

export async function getDailySummary(date: string): Promise<DailySummary> {
  const meetings = await listMeetingsByDate(date);
  const currentTime = getCurrentTimeString();
  const currentMinutes = timeStringToMinutes(currentTime);

  let currentMeeting: Meeting | null = null;
  let nextMeeting: Meeting | null = null;
  const freeSlots: DailySummary["freeSlots"] = [];

  for (const meeting of meetings) {
    const start = timeStringToMinutes(meeting.startTime);
    const end = timeStringToMinutes(meeting.endTime);

    if (currentMinutes >= start && currentMinutes < end) {
      currentMeeting = meeting;
    } else if (!nextMeeting && start > currentMinutes) {
      nextMeeting = meeting;
    }
  }

  const businessDayStart = 8 * 60;
  const businessDayEnd = 18 * 60;
  const sortedMeetings = meetings.toSorted(
    (a, b) => timeStringToMinutes(a.startTime) - timeStringToMinutes(b.startTime)
  );

  let cursor = businessDayStart;
  for (const meeting of sortedMeetings) {
    const start = timeStringToMinutes(meeting.startTime);
    const end = timeStringToMinutes(meeting.endTime);

    if (start > cursor) {
      freeSlots.push({
        startTime: minutesToTimeString(cursor),
        endTime: minutesToTimeString(start),
        durationMinutes: start - cursor
      });
    }

    cursor = Math.max(cursor, end);
  }

  if (cursor < businessDayEnd) {
    freeSlots.push({
      startTime: minutesToTimeString(cursor),
      endTime: minutesToTimeString(businessDayEnd),
      durationMinutes: businessDayEnd - cursor
    });
  }

  return {
    date,
    totalMeetings: meetings.length,
    completedMeetings: meetings.filter((meeting) => meeting.status === "completed").length,
    nextMeeting,
    currentMeeting,
    freeSlots
  };
}