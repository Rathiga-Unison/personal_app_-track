import { Router } from "express";
import { getScheduleSummary } from "../controllers/scheduleController.js";

export const scheduleRouter = Router();

scheduleRouter.get("/summary", getScheduleSummary);