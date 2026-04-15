import { format } from "date-fns";

export function getTodayDateString(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = `${today.getMonth() + 1}`.padStart(2, "0");
  const day = `${today.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDisplayDate(date: string): string {
  return format(new Date(`${date}T00:00:00`), "EEEE, MMM d, yyyy");
}