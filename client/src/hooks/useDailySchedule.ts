import { useQuery } from "@tanstack/react-query";
import { getDailySummary } from "../api/schedule";

export function useDailySchedule(date: string) {
  return useQuery({
    queryKey: ["summary", date],
    queryFn: () => getDailySummary(date)
  });
}