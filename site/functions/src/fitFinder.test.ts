import assert from "node:assert/strict";
import { test } from "node:test";
import type { Request, Response as ExpressResponse } from "express";

test("Fit Finder requests function calls and validates the final submission", async (t) => {
  process.env.GEMINI_API_KEY = "test-only";
  process.env.AI_ENABLED = "true";
  process.env.NODE_ENV = "production";
  const { handleFitFinder } = await import("./handlers.js");
  const requests: Array<{
    toolConfig: { functionCallingConfig: { mode: string } };
    tools: Array<{ functionDeclarations: Array<{ name: string }> }>;
  }> = [];
  const candidate = {
    fitScore: 85,
    fitLevel: "good",
    confidence: "medium",
    matchingSkills: [{ name: "TypeScript" }],
    matchingExperience: [],
    gaps: [],
    analysis: "The portfolio documents TypeScript experience building web applications.",
    resumeVariantRecommendation: "builder"
  };
  t.mock.method(globalThis, "fetch", async (url: string, options?: RequestInit) => {
    if (new URL(url).pathname === "/content-index-latest.json") {
      return Response.json({
        filename: "content-index.12345678.json",
        hash: "12345678",
        buildDate: "2026-12-15T00:00:00Z"
      });
    }
    if (url.endsWith("/content-index.12345678.json")) {
      return Response.json({
        skills: [{ name: "TypeScript", projects: [], blog: [] }],
        projects: [],
        experience: []
      });
    }
    requests.push(JSON.parse(String(options?.body)));
    const functionCall =
      requests.length % 2 === 1
        ? { name: "search_skills", args: { keywords: ["typescript"] } }
        : { name: "submit_analysis", args: candidate };
    return Response.json({
      candidates: [{ content: { role: "model", parts: [{ functionCall }] }, finishReason: "STOP" }]
    });
  });

  async function run() {
    let status = 0;
    let body: { code?: string; analysis?: { fitScore: number } } = {};
    const res = {
      set() {
        return this;
      },
      status(value: number) {
        status = value;
        return this;
      },
      json(value: typeof body) {
        body = value;
      }
    };
    await handleFitFinder(
      {
        method: "POST",
        headers: {},
        body: { jobDescription: "Senior TypeScript developer" }
      } as Request,
      res as unknown as ExpressResponse
    );
    return { status, ...body };
  }

  const result = await run();
  assert.equal(result.status, 200);
  assert.equal(result.analysis?.fitScore, 85);
  assert.equal(requests.length, 2);
  for (const req of requests) {
    assert.equal(req.toolConfig.functionCallingConfig.mode, "ANY");
  }
  assert.ok(!requests[0].tools[0].functionDeclarations.some((fn) => fn.name === "submit_analysis"));
  assert.ok(requests[1].tools[0].functionDeclarations.some((fn) => fn.name === "submit_analysis"));

  candidate.fitScore = 15;
  const rejected = await run();
  assert.equal(rejected.status, 503);
  assert.equal(rejected.code, "analysis_unavailable");
  assert.equal(rejected.analysis, undefined);
});
