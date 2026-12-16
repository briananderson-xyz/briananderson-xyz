import { readFileSync, readdirSync } from "node:fs";
import matter from "gray-matter";
import { load } from "js-yaml";
import { describe, expect, it } from "vitest";

const config = load(readFileSync("ai-evals/chat.promptfoo.yaml", "utf8")) as {
  tests: { description: string; assert: { type: string; value: string }[] }[];
};
const assertion = config.tests
  .find(
    (test) => test.description === "Projects query returns concrete project names (search_projects)"
  )
  ?.assert.find((check) => check.type === "javascript");
if (!assertion) throw new Error("Missing project evaluation");
const passes = new Function("output", assertion.value);
const projects = readdirSync("content/projects")
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const { title } = matter.read("content/projects/" + file).data;
    return `[${title}](/projects/${file.slice(0, -3)}/)`;
  });

describe("project name evaluation", () => {
  it("recognizes every pair of distinct linked titles in the portfolio", () => {
    for (const [i, project] of projects.entries()) {
      expect(passes(project), project).toBe(false);
      for (const other of projects.slice(i + 1)) {
        const output = project + "\n" + other;
        expect(passes(output), output).toBe(true);
      }
    }
  });

  it("recognizes independent Kontour tools by qualified name or matching link", () => {
    expect(passes("Kontour Console and Kontour Survey")).toBe(true);
    expect(
      passes(
        "[Flow](/projects/kontour-flow/) and [Survey](https://briananderson.xyz/projects/kontour-survey/)"
      )
    ).toBe(true);
  });

  it.each([
    "A survey about the flow through a console",
    "Station by Kontour AI",
    "Trident and Golden Paths",
    "Kontour Flow Agents",
    "Kontour Console and [Console](/projects/kontour-console/)",
    "[Console](https://example.org/projects/kontour-console/) and [Survey](/projects/kontour-flow/)"
  ])("rejects generic or duplicate references in %s", (output) => {
    expect(passes(output)).toBe(false);
  });
});
