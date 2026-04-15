import { Router } from "express";
import {
  getMeetings,
  patchMeetingStatus,
  postMeeting,
  putMeeting,
  removeMeeting
} from "../controllers/meetingController.js";

export const meetingRouter = Router();

meetingRouter.get("/", getMeetings);
meetingRouter.post("/", postMeeting);
meetingRouter.put("/:id", putMeeting);
meetingRouter.patch("/:id/status", patchMeetingStatus);
meetingRouter.delete("/:id", removeMeeting);