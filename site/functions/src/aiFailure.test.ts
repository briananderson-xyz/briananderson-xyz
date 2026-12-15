import assert from "node:assert/strict";
import { test } from "node:test";
import { ApiError } from "@google/genai";
import type { Response } from "express";
import { sendAiFailure } from "./aiFailure.js";

function captureFailure(error: unknown) {
  let status = 0;
  let body: { code?: string; error: string } | undefined;
  const res = {
    status(value: number) {
      status = value;
      return this;
    },
    json(payload: { code?: string; error: string }) {
      body = payload;
    }
  };
  sendAiFailure(res as unknown as Response, "Chat", error);
  return { status, body };
}

test("keeps provider status in logs and private details out of logs and responses", (t) => {
  const log = t.mock.method(console, "error", () => {});
  for (const status of [400, 401, 402, 403, 404, 408, 429, 500, 503]) {
    const result = captureFailure(new ApiError({ status, message: "private request" }));
    assert.equal(result.status, 503);
    assert.equal(
      result.body?.code,
      [408, 429, 500, 503].includes(status) ? "ai_busy" : "ai_unavailable"
    );
    assert.doesNotMatch(JSON.stringify(result.body), /private|\d{3}/);
    assert.deepEqual(log.mock.calls.at(-1)?.arguments, ["Chat", "Gemini HTTP", status]);
  }
});

test("preserves internal errors without logging their contents", (t) => {
  const log = t.mock.method(console, "error", () => {});
  assert.deepEqual(captureFailure(new Error("private input")), {
    status: 500,
    body: { error: "Internal server error" }
  });
  assert.deepEqual(log.mock.calls[0].arguments, ["Chat", "internal error"]);
});
