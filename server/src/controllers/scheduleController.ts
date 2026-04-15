import type { Request, Response } from "express";
import { getDailySummary } from "../services/scheduleService.js";

export async function getScheduleSummary(request: Request, response: Response): Promise<void> {
  const date = request.query.date;

  if (typeof date !== "string") {
    response.status(400).json({ message: "Query param 'date' is required." });
    return;
  }

  const summary = await getDailySummary(date);
  response.json(summary);
}