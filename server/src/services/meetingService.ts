import type { Meeting, MeetingInput, MeetingStatus, MeetingUpdate } from "@meeting-scheduler/shared";
import { prisma } from "../lib/prisma.js";
import { isValidTimeRange, timeStringToMinutes } from "../lib/time.js";

function serializeMeeting(meeting: {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  locationOrLink: string | null;
  notes: string | null;
  priority: string;
  createdAt: Date;
  updatedAt: Date;
}): Meeting {
  return {
    ...meeting,
    status: meeting.status as MeetingStatus,
    priority: meeting.priority as Meeting["priority"],
    createdAt: meeting.createdAt.toISOString(),
    updatedAt: meeting.updatedAt.toISOString()
  };
}

async function ensureNoOverlap(
  meeting: Pick<MeetingInput, "date" | "startTime" | "endTime">,
  excludeId?: string
): Promise<void> {
  const meetings = await prisma.meeting.findMany({
    where: {
      date: meeting.date,
      ...(excludeId ? { NOT: { id: excludeId } } : {})
    }
  });

  const start = timeStringToMinutes(meeting.startTime);
  const end = timeStringToMinutes(meeting.endTime);

  const hasOverlap = meetings.some((item) => {
    const itemStart = timeStringToMinutes(item.startTime);
    const itemEnd = timeStringToMinutes(item.endTime);
    return start < itemEnd && end > itemStart;
  });

  if (hasOverlap) {
    throw new Error("Meeting overlaps with an existing meeting.");
  }
}

export async function listMeetingsByDate(date: string): Promise<Meeting[]> {
  const meetings = await prisma.meeting.findMany({
    where: { date },
    orderBy: [{ startTime: "asc" }, { createdAt: "asc" }]
  });

  return meetings.map(serializeMeeting);
}

export async function createMeeting(input: MeetingInput): Promise<Meeting> {
  if (!isValidTimeRange(input.startTime, input.endTime)) {
    throw new Error("Meeting end time must be after start time.");
  }

  await ensureNoOverlap(input);

  const meeting = await prisma.meeting.create({
    data: input
  });

  return serializeMeeting(meeting);
}

export async function updateMeeting(id: string, input: MeetingUpdate): Promise<Meeting> {
  const existing = await prisma.meeting.findUnique({ where: { id } });

  if (!existing) {
    throw new Error("Meeting not found.");
  }

  const nextMeeting = {
    date: input.date ?? existing.date,
    startTime: input.startTime ?? existing.startTime,
    endTime: input.endTime ?? existing.endTime
  };

  if (!isValidTimeRange(nextMeeting.startTime, nextMeeting.endTime)) {
    throw new Error("Meeting end time must be after start time.");
  }

  await ensureNoOverlap(nextMeeting, id);

  const updatedMeeting = await prisma.meeting.update({
    where: { id },
    data: input
  });

  return serializeMeeting(updatedMeeting);
}

export async function updateMeetingStatus(id: string, status: MeetingStatus): Promise<Meeting> {
  const updatedMeeting = await prisma.meeting.update({
    where: { id },
    data: { status }
  });

  return serializeMeeting(updatedMeeting);
}

export async function deleteMeeting(id: string): Promise<void> {
  await prisma.meeting.delete({
    where: { id }
  });
}