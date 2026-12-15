/**
 * Markdown sanitization utility for AI chat output
 * Renders markdown to HTML and strips dangerous content (scripts, event
 * handlers, javascript: URLs) before it is injected via {@html}
 */

import { marked } from "marked";
import DOMPurify from "isomorphic-dompurify";

// Only published paths may appear in links and subsequent analytics pageviews.
const articles = Object.keys(import.meta.glob("/content/{blog,projects}/*.md"))
  .map((path) => path.slice("/content/".length, -3))
  .filter((path) => /^(?:blog|projects)\/[a-z0-9-]+$/.test(path));
const routes = [
  "projects",
  "blog",
  "resume",
  "proof",
  "interests",
  "trace-one-answer",
  "ops",
  "builder",
  "ops/resume",
  "builder/resume",
  ...articles
];
const portfolioLink = new RegExp(
  "^(?:https://briananderson\\.xyz)?/(?:" + routes.join("|") + ")/?$"
);

marked.setOptions({
  breaks: true,
  gfm: true
});

/**
 * Convert raw markdown to sanitized, safe-to-render HTML
 * @param raw - Raw markdown string (e.g. assistant chat message content)
 * @returns Sanitized HTML string safe for use with {@html}
 */
export function sanitizeMarkdown(raw: string): string {
  if (typeof raw !== "string" || raw.length === 0) return "";
  const html = marked.parse(raw) as string;
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["p", "br", "strong", "em", "ul", "ol", "li", "blockquote", "code", "pre", "a"],
    ALLOWED_ATTR: ["href"],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    ALLOWED_URI_REGEXP: portfolioLink
  });
}
