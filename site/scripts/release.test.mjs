import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { verifyRelease } from "./verify-release.mjs";

test("the Node mirror and Docker Hub fallback use the Dockerfile digest", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "node-image-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const script = fileURLToPath(new URL("./select-node-image.sh", import.meta.url));
  const digest = "sha256:" + "a".repeat(64);
  const pinned = "node:22.23.1-slim@" + digest;
  const mirror = "mirror.gcr.io/library/node@" + digest;
  await writeFile(join(dir, "Dockerfile"), "ARG NODE_IMAGE=" + pinned + "\n");
  await writeFile(
    join(dir, "docker"),
    `#!/bin/sh
echo "pull output"
[ "$*" = "pull --platform linux/amd64 ${mirror}" ] && [ "$AVAILABLE" = yes ]`,
    { mode: 0o700 }
  );
  const select = (available) =>
    spawnSync("bash", [script], {
      cwd: dir,
      encoding: "utf8",
      env: { PATH: dir + ":" + process.env.PATH, AVAILABLE: available }
    });
  assert.equal(select("yes").stdout.trim(), mirror);
  assert.equal(select("no").stdout.trim(), pinned);
  await writeFile(join(dir, "Dockerfile"), "ARG NODE_IMAGE=node:latest\n");
  assert.equal(select("yes").status, 1);
});

async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), "release-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const put = async (file, data) => {
    const path = join(dir, file);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, data);
  };
  for (const [folder, hash] of [
    ["bucket", "abcd1234"],
    ["build", "1234abcd"]
  ]) {
    const index = JSON.stringify({ projects: [hash], blog: [hash] });
    const filename = "content-index." + hash + ".json";
    await put(folder + "/content-index-latest.json", JSON.stringify({ filename, hash }));
    await put(folder + "/content-index.json", index);
    await put(folder + "/" + filename, index);
    await put(folder + "/_app/version.json", JSON.stringify({ version: hash }));
    const entry = "/_app/immutable/entry/app." + hash + ".js";
    await put(folder + entry, "application");
    for (const route of [
      "/",
      "/projects/",
      "/blog/",
      "/resume/",
      "/projects/station/",
      "/projects/campfit/",
      "/proof/"
    ]) {
      await put(
        folder + route + "index.html",
        `<title>${route}</title><script src="${entry}"></script>`
      );
    }
  }
  return dir;
}

test("a stale 200, broken index, wrong document, missing bundle or wrong version blocks release", async (t) => {
  const build = join(await fixture(t), "build");
  let broken = "";
  const request = async (url) => {
    const { pathname, search } = new URL(url);
    if (["/content-index-latest.json", "/content-index.json"].includes(pathname)) {
      assert.match(search, /^\?minute=\d+$/);
    }
    const file = pathname.endsWith("/") ? pathname + "index.html" : pathname;
    const data = await readFile(join(build, file), "utf8");
    if (file !== broken) return new Response(data);
    if (file.endsWith(".js")) return new Response("different application");
    return new Response("stale");
  };
  const run = (attempts = 1) =>
    verifyRelease("https://example.org", build, {
      request,
      attempts,
      pause: async () => {
        broken = "";
      }
    });
  for (broken of [
    "/content-index-latest.json",
    "/content-index.1234abcd.json",
    "/content-index.json",
    "/_app/version.json",
    "/proof/index.html",
    "/_app/immutable/entry/app.1234abcd.js"
  ])
    await assert.rejects(run());
  broken = "/content-index-latest.json";
  await run(2);
});

// Exercise the real snapshot and restore commands with an isolated bucket.
// No subprocess has cloud credentials or a path to the real gcloud executable.
async function storage(t) {
  const dir = await fixture(t);
  const bucket = join(dir, "bucket");
  const script = fileURLToPath(new URL("./production-static.sh", import.meta.url));
  await writeFile(
    join(dir, "gcloud"),
    `#!/usr/bin/env python3
from pathlib import Path
import os,re,sys,shutil
_,storage,action,src,dst,*flags=sys.argv
assert storage=='storage' and action in ('cp','rsync')
def path(value):
    return Path(value.replace('gs://briananderson.xyz',os.environ['BUCKET']))
src,dst=path(src),path(dst)
if action=='cp':
    shutil.copyfile(src,dst)
    sys.exit()
excluded=re.compile(next((v.split('=',1)[1] for v in flags if v.startswith('--exclude=')),r'(?!)'))
def files(root):
    return {p.relative_to(root) for p in root.rglob('*') if p.is_file() and not excluded.search(str(p.relative_to(root)))}
if '--delete-unmatched-destination-objects' in flags:
    for f in files(dst)-files(src): (dst/f).unlink()
    if os.getenv('FAIL_SYNC'): sys.exit(1)
for f in files(src):
    (dst/f).parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(src/f,dst/f)
`,
    { mode: 0o700 }
  );
  const invoke = (cmd, extra = {}) => {
    const { status, stderr } = spawnSync("bash", [script, cmd], {
      cwd: dir,
      encoding: "utf8",
      env: {
        PATH: dir + ":" + process.env.PATH,
        BUCKET: bucket,
        RUNNER_TEMP: dir,
        CONFIRMATION: "DEPLOY_PRODUCTION",
        ...extra
      }
    });
    assert.equal(status, 0, stderr);
  };
  return { dir, bucket, invoke };
}

for (const partial of [false, true]) {
  test(`restore after ${partial ? "interrupted sync" : "post-upload failure"} keeps immutable assets`, async (t) => {
    const { dir, bucket, invoke } = await storage(t);
    await writeFile(join(bucket, "old.html"), "previous");
    await writeFile(join(dir, "build/new.html"), "candidate");
    const text = (name) => readFile(join(bucket, name), "utf8");
    const previous = await text("content-index-latest.json");
    invoke("snapshot");
    if (partial) {
      assert.throws(() => invoke("publish", { FAIL_SYNC: "1" }));
      assert.equal(await text("content-index-latest.json"), previous);
    } else {
      invoke("publish");
      assert.notEqual(await text("content-index-latest.json"), previous);
      assert.equal(await text("new.html"), "candidate");
    }
    await assert.rejects(text("old.html"));
    invoke("restore");
    assert.equal(await text("old.html"), "previous");
    await assert.rejects(text("new.html"));
    assert.equal(await text("content-index-latest.json"), previous);
    assert.equal(await text("content-index.json"), await text("content-index.abcd1234.json"));
    assert.match(await text("index.html"), /abcd1234/);
    for (const hash of ["abcd1234", "1234abcd"]) {
      assert.equal(await text("_app/immutable/entry/app." + hash + ".js"), "application");
      assert.match(await text("content-index." + hash + ".json"), new RegExp(hash));
    }
  });
}

test("rehearsal forbids writes and damaged archives fail before deleting anything", async (t) => {
  const { dir, bucket, invoke } = await storage(t);
  const check = { CONFIRMATION: "CHECK_PRODUCTION" };
  invoke("snapshot", check);
  invoke("unpack", check);
  assert.throws(() => invoke("publish", check));
  assert.throws(() => invoke("restore", check));
  await writeFile(join(dir, "previous-site.tar.gz"), "damaged");
  await rm(join(dir, "restored-site"), { recursive: true });
  assert.throws(() => invoke("restore"));
  assert.match(await readFile(join(bucket, "index.html"), "utf8"), /abcd1234/);
});
