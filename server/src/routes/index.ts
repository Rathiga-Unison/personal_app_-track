import { Router } from "express";
import { meetingRouter } from "./meetingRoutes.js";
import { scheduleRouter } from "./scheduleRoutes.js";

export const apiRouter = Router();

apiRouter.use("/meetings", meetingRouter);
apiRouter.use("/schedule", scheduleRouter);