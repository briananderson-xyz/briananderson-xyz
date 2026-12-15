import { ApiError } from "@google/genai";
import type { Response } from "express";

// An SDK exception can include user text or request details. Keep the upstream
// status in private logs and expose only whether a retry could help.
export function logAiFailure(operation: string, error: unknown): void {
  if (error instanceof ApiError) {
    console.error(operation, "Gemini HTTP", error.status);
  } else {
    console.error(operation, "internal error");
  }
}

export function sendAiFailure(res: Response, operation: string, error: unknown): void {
  logAiFailure(operation, error);
  if (!(error instanceof ApiError)) {
    res.status(500).json({ error: "Internal server error" });
    return;
  }
  const retryable = error.status === 408 || error.status === 429 || error.status >= 500;
  res.status(503).json({
    code: retryable ? "ai_busy" : "ai_unavailable",
    error: "AI is temporarily unavailable. You can still browse the résumé and projects."
  });
}
