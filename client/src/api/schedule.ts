import type { DailySummary } from "@meeting-scheduler/shared";
import { http } from "./http";

export function getDailySummary(date: string) {
  return http<DailySummary>(`/schedule/summary?date=${date}`);
}