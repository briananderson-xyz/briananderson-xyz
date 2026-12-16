import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";

// Cloudflare rewrites email links and injects analytics, so compare release
// markers and page identities in HTML. JSON must match the build byte for byte.
export async function verifyRelease(
  origin,
  directory,
  { restored = false, request = fetch, attempts = 8, pause = delay } = {}
) {
  const local = (file) => readFile(join(directory, file), "utf8");
  const pointer = await local("content-index-latest.json");
  const { filename, hash } = JSON.parse(pointer);
  assert.match(hash, /^[a-f0-9]{8}$/);
  assert.equal(filename, `content-index.${hash}.json`);
  const version = await local("_app/version.json");
  const release = encodeURIComponent(JSON.parse(version).version);
  const index = await local(filename);
  assert.equal(
    index === (await local("content-index.json")),
    true,
    "Local index differs from pointer"
  );
  const paths = ["/", "/projects/", "/blog/", "/resume/"];
  if (!restored) paths.push("/proof/", "/projects/station/", "/projects/campfit/");
  const pages = await Promise.all(
    paths.map(async (path) => {
      const html = await local(path.slice(1) + "index.html");
      const title = html.match(/<title[^>]*>.*?<\/title>/s)?.[0];
      const entry = html.match(/\/_app\/immutable\/entry\/app\.[\w-]+\.js/)?.[0];
      assert(title && entry, `Missing page markers for ${path}`);
      return { path, title, entry };
    })
  );

  async function read(path, fresh = false) {
    const response = await request(origin + path + (fresh ? "?release=" + release : ""), {
      redirect: "manual",
      signal: AbortSignal.timeout(15000)
    });
    assert.equal(response.status, 200, `HTTP ${response.status} on ${path}`);
    return response.text();
  }

  for (let n = 1; ; n++) {
    try {
      // Use the same short-lived cache key as Cloud Run, even during a rollback.
      const refresh = "?minute=" + Math.floor(Date.now() / 60000);
      assert(
        (await read("/content-index-latest.json" + refresh)) === pointer,
        "Stale content pointer"
      );
      assert((await read("/" + filename)) === index, "Versioned index mismatch");
      assert((await read("/content-index.json" + refresh)) === index, "Unversioned index mismatch");
      assert((await read("/_app/version.json", true)) === version, "Wrong application version");
      await Promise.all(
        pages.map(async ({ path, title, entry }) => {
          const html = await read(path, true);
          assert(html.includes(title) && html.includes(entry), `Wrong release or page at ${path}`);
        })
      );
      const bundle = await read(pages[0].entry);
      assert(bundle.trim() && !bundle.trimStart().startsWith("<"), "Invalid application bundle");
      if (!restored)
        assert(bundle === (await local(pages[0].entry)), "Application bundle mismatch");
      console.log(`Verified ${origin} release ${release}, index ${hash} and ${paths.length} pages`);
      return;
    } catch (error) {
      if (n >= attempts) throw error;
      console.warn(`Release not visible yet (attempt ${n}): ${error.message}`);
      await pause(10000);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [target, mode] = process.argv.slice(2);
  assert(["prod", "dev"].includes(target) && (!mode || mode === "restored"));
  const restored = mode === "restored";
  const origin = target === "prod" ? "https://briananderson.xyz" : "https://dev.briananderson.xyz";
  await verifyRelease(origin, restored ? join(process.env.RUNNER_TEMP, "restored-site") : "build", {
    restored
  });
}
