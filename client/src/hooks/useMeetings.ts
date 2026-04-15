import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { MeetingInput, MeetingStatus, MeetingUpdate } from "@meeting-scheduler/shared";
import {
  createMeeting,
  deleteMeeting,
  getMeetings,
  updateMeeting,
  updateMeetingStatus
} from "../api/meetings";

export function useMeetings(date: string) {
  return useQuery({
    queryKey: ["meetings", date],
    queryFn: () => getMeetings(date)
  });
}

export function useMeetingMutations(date: string) {
  const queryClient = useQueryClient();

  const invalidate = async () => {
    await queryClient.invalidateQueries({ queryKey: ["meetings", date] });
    await queryClient.invalidateQueries({ queryKey: ["summary", date] });
  };

  return {
    createMutation: useMutation({
      mutationFn: (payload: MeetingInput) => createMeeting(payload),
      onSuccess: invalidate
    }),
    updateMutation: useMutation({
      mutationFn: ({ id, payload }: { id: string; payload: MeetingUpdate }) => updateMeeting(id, payload),
      onSuccess: invalidate
    }),
    statusMutation: useMutation({
      mutationFn: ({ id, status }: { id: string; status: MeetingStatus }) =>
        updateMeetingStatus(id, status),
      onSuccess: invalidate
    }),
    deleteMutation: useMutation({
      mutationFn: (id: string) => deleteMeeting(id),
      onSuccess: invalidate
    })
  };
}