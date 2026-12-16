// Compare public GET responses with the generated policy. No Cloudflare credentials required.
import policy from "../security/cloudflare-activation-policy.json" with { type: "json" };

const { headers } = policy.responseHeadersTransform.body.action_parameters;
const origin = process.argv[2];
if (!["https://dev.briananderson.xyz", "https://briananderson.xyz"].includes(origin)) {
  throw new Error("Expected the dev or production site origin");
}

const paths = ["/", "/resume/", "/projects/", "/proof/", "/robots.txt", "/header-check-404/"];
await Promise.all(
  paths.map(async (path) => {
    const expected = path === "/header-check-404/" ? 404 : 200;
    const problems = [];
    try {
      // A previously missing page can have a cached 404 from the prior release.
      const response = await fetch(origin + path + "?headers=" + Date.now(), {
        redirect: "manual",
        signal: AbortSignal.timeout(15000)
      });
      await response.body?.cancel();
      if (response.status !== expected) problems.push("HTTP " + response.status);
      for (const [name, { value }] of Object.entries(headers)) {
        const actual = response.headers.get(name);
        if (actual !== value) problems.push((actual ? "different " : "missing ") + name);
      }
    } catch {
      problems.push("GET failed");
    }
    if (problems.length) {
      console.warn("::warning::" + origin + path + " " + problems.join(", "));
      process.exitCode = 1;
    } else {
      console.log(origin + path + " matches the edge header policy");
    }
  })
);
