import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction
): void {
  if (error instanceof ZodError) {
    response.status(400).json({
      message: "Validation failed.",
      issues: error.issues
    });
    return;
  }

  if (error instanceof Error) {
    const status = error.message === "Meeting not found." ? 404 : 400;
    response.status(status).json({ message: error.message });
    return;
  }

  response.status(500).json({ message: "Unexpected server error." });
}