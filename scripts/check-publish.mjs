import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rename,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: Object.fromEntries(
    ["work", "dist", "baseline", "candidate"].map((key) => [
      key,
      { type: "string" },
    ]),
  ),
});
const parent = resolve(values.work);
await mkdir(parent, { recursive: true });
const root = await mkdtemp(join(parent, "publication fixture "));
const allowed = {
  ...process.env,
  GIT_ALLOW_PROTOCOL: "file",
  GIT_TERMINAL_PROMPT: "0",
};
const official = "https://github.com/X-Believer/GameDevXLib.git";
const pages = "refs/heads/gh-pages";
const report = {
  git: "",
  dist: values.dist ? "production" : "small-fixture",
  variants: {},
  checks: [],
};
function command(bin, args, cwd, extra = {}, expectSuccess = true) {
  const child = spawnSync(bin, args, {
    cwd,
    env: { ...allowed, ...extra },
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  if (child.error) throw child.error;
  if (expectSuccess && child.status !== 0)
    throw new Error(bin + " " + args[0] + ": " + child.stderr);
  return child;
}
const git = (cwd, args) => command("git", args, cwd).stdout.trimEnd();
report.git = git(root, ["--version"]);

async function makeRepo(name, script, full = true) {
  const area = join(root, name),
    repo = join(area, "source checkout"),
    remote = join(area, "remote pages.git");
  await mkdir(repo, { recursive: true });
  git(area, ["init", "--bare", "-q", "--initial-branch=main", remote]);
  git(repo, ["init", "-q", "--initial-branch=main"]);
  git(repo, ["config", "user.name", "Publisher QA"]);
  git(repo, ["config", "user.email", "local@example.test"]);
  const url = pathToFileURL(remote).href;
  git(repo, ["remote", "add", "origin", url]);
  await mkdir(join(repo, "scripts"));
  const original = await readFile(script, "utf8");
  assert.equal(
    original.split(official).length,
    2,
    "Fixture must replace exactly the pinned URL",
  );
  await writeFile(
    join(repo, "scripts/publish-pages.mjs"),
    original.replace(official, url),
  );
  await writeFile(join(repo, ".gitignore"), "dist/\n.pages-publish/\n");
  await writeFile(join(repo, "edition.txt"), "first\n");
  git(repo, ["add", "."]);
  git(repo, ["commit", "-qm", "First source"]);
  git(repo, ["push", "-q", "origin", "main"]);
  const dist = join(repo, "dist");
  if (full && values.dist)
    await cp(resolve(values.dist), dist, { recursive: true });
  else {
    await mkdir(dist);
    await writeFile(join(dist, "index.html"), "<html>initial</html>\n");
  }
  await mkdir(join(dist, "空 格"));
  await writeFile(
    join(dist, "空 格/asset.txt"),
    Buffer.from("one\r\ntwo\n\0three\r\n"),
  );
  await writeFile(join(dist, "stale asset.txt"), "remove next time\n");
  return { area, repo, remote, dist, url };
}
async function fingerprint(ctx) {
  const files = new Map();
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) await walk(path);
      else
        files.set(
          relative(ctx.dist, path).split(sep).join("/"),
          await readFile(path),
        );
    }
  }
  await walk(ctx.dist);
  files.set(".nojekyll", Buffer.alloc(0));
  files.set(".gitattributes", Buffer.from("* -text\n"));
  const tree = git(ctx.remote, ["ls-tree", "-rz", "--full-tree", pages]);
  const entries = tree
    .split("\0")
    .filter(Boolean)
    .map((row) => row.split("\t"));
  assert.equal(entries.length, files.size);
  for (const [meta, path] of entries) {
    const bytes = files.get(path);
    assert.ok(bytes, path);
    const oid = createHash("sha1")
      .update("blob " + bytes.length + "\0")
      .update(bytes)
      .digest("hex");
    assert.equal(meta, "100644 blob " + oid, path);
  }
  return {
    count: files.size,
    tree: git(ctx.remote, ["rev-parse", pages + "^{tree}"]),
  };
}
async function publish(ctx, label, extra = {}, ok = true) {
  const trace = join(ctx.area, label + ".pack");
  const start = performance.now();
  const proc = command(
    process.execPath,
    ["scripts/publish-pages.mjs"],
    ctx.repo,
    {
      GIT_TRACE_PACKFILE: trace,
      ...extra,
    },
    ok,
  );
  const milliseconds = Math.round(performance.now() - start);
  const pack = await readFile(trace).catch((error) => {
    if (error.code === "ENOENT") return Buffer.alloc(0);
    throw error;
  });
  if (pack.length) assert.equal(pack.subarray(0, 4).toString(), "PACK");
  return {
    milliseconds,
    receivedPackBytes: pack.length,
    exit: proc.status,
    stdout: proc.stdout,
    stderr: proc.stderr,
  };
}
async function releaseTwo(ctx) {
  await rm(join(ctx.dist, "stale asset.txt"));
  const index = join(ctx.dist, "index.html");
  await writeFile(
    index,
    Buffer.concat([
      await readFile(index),
      Buffer.from("\n<!-- edition two -->\n"),
    ]),
  );
  await writeFile(join(ctx.repo, "edition.txt"), "second\n");
  git(ctx.repo, ["add", "edition.txt"]);
  git(ctx.repo, ["commit", "-qm", "Second source"]);
  git(ctx.repo, ["push", "-q", "origin", "main"]);
}
function brief(run) {
  return {
    milliseconds: run.milliseconds,
    receivedPackBytes: run.receivedPackBytes,
  };
}
for (const variant of ["baseline", "candidate"]) {
  if (!values[variant]) continue;
  const ctx = await makeRepo(variant, resolve(values[variant]));
  const first = await publish(ctx, "bootstrap");
  const firstCommit = git(ctx.remote, ["rev-parse", pages]);
  assert.equal(
    git(ctx.remote, ["rev-list", "--parents", "-n1", pages]),
    firstCommit,
  );
  const initial = await fingerprint(ctx);
  await releaseTwo(ctx);
  const second = await publish(ctx, "second");
  const secondCommit = git(ctx.remote, ["rev-parse", pages]);
  assert.equal(git(ctx.remote, ["rev-parse", pages + "^"]), firstCommit);
  const revised = await fingerprint(ctx);
  const unchanged = await publish(ctx, "unchanged");
  assert.equal(git(ctx.remote, ["rev-parse", pages]), secondCommit);
  let cold, localCold;
  if (variant === "candidate") {
    const parentDir = join(ctx.repo, ".pages-publish");
    assert.deepEqual(await readdir(parentDir), ["objects.git"]);
    assert.equal(
      git(ctx.repo, ["rev-parse", "--is-shallow-repository"]),
      "false",
    );
    await rename(
      join(parentDir, "objects.git"),
      join(ctx.area, "warm cache backup"),
    );
    cold = await publish(ctx, "cold-existing");
    assert.ok(cold.receivedPackBytes > 0);
    assert.equal(git(ctx.remote, ["rev-parse", pages]), secondCommit);

    // A normal clone can already contain the exact advertised Pages tip.
    git(ctx.repo, [
      "fetch",
      "--no-tags",
      "origin",
      pages + ":refs/remotes/origin/gh-pages",
    ]);
    await rename(
      join(parentDir, "objects.git"),
      join(ctx.area, "cold cache backup"),
    );
    const trace = join(ctx.area, "source-cache-trace.jsonl");
    localCold = await publish(ctx, "source-cache", { GIT_TRACE2_EVENT: trace });
    const events = (await readFile(trace, "utf8"))
      .trim()
      .split("\n")
      .map(JSON.parse);
    const fetches = events
      .filter((e) => e.event === "start" && e.argv?.includes("fetch"))
      .map((e) => e.argv);
    assert.equal(fetches.length, 1);
    assert.ok(fetches[0].includes(pathToFileURL(ctx.repo).href));
    assert.ok(!fetches[0].includes(ctx.url));
    assert.equal(git(ctx.remote, ["rev-parse", pages]), secondCommit);

    const other = join(ctx.area, "competing producer");
    git(ctx.area, [
      "clone",
      "-q",
      "--single-branch",
      "--branch",
      "gh-pages",
      ctx.url,
      other,
    ]);
    await writeFile(
      join(other, "remote changes.txt"),
      "preserve concurrent release\n",
    );
    git(other, ["add", "remote changes.txt"]);
    git(other, [
      "-c",
      "user.name=Competitor",
      "-c",
      "user.email=local@example.test",
      "commit",
      "-qm",
      "Concurrent release",
    ]);
    const winner = git(other, ["rev-parse", "HEAD"]);
    await writeFile(
      join(ctx.dist, "competing local build.txt"),
      "rejected build\n",
    );
    const hooks = join(ctx.area, "concurrency hooks");
    await mkdir(hooks);
    const noHooks = join(ctx.area, "empty hooks");
    await mkdir(noHooks);
    const quote = (p) =>
      "'" + p.replaceAll("\\", "/").replaceAll("'", "'\\''") + "'";
    await writeFile(
      join(hooks, "pre-push"),
      "#!/bin/sh\n" +
        "unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_PREFIX GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES\n" +
        "git -C " +
        quote(other) +
        " -c core.hooksPath=" +
        quote(noHooks) +
        " push origin HEAD:" +
        pages +
        " </dev/null\n",
      { mode: 0o755 },
    );
    const conflict = await publish(
      ctx,
      "conflict",
      {
        GIT_CONFIG_COUNT: "1",
        GIT_CONFIG_KEY_0: "core.hooksPath",
        GIT_CONFIG_VALUE_0: hooks,
      },
      false,
    );
    assert.notEqual(conflict.exit, 0);
    assert.equal(git(ctx.remote, ["rev-parse", pages]), winner);
    const attempts = (await readdir(parentDir)).filter((n) =>
      n.startsWith("version-"),
    );
    assert.equal(attempts.length, 1);
    const diagnostic = JSON.parse(
      await readFile(join(parentDir, attempts[0], "diagnostics.json"), "utf8"),
    );
    assert.equal(diagnostic.expectedPages, secondCommit);
    assert.match(
      diagnostic.error,
      /failed to push|rejected|failed to update ref/i,
    );
    const cache = join(parentDir, "objects.git");
    assert.equal(
      git(cache, ["rev-parse", diagnostic.output + "^"]),
      secondCommit,
    );
    assert.equal(
      git(cache, ["rev-parse", "refs/pages-publish/attempts/" + attempts[0]]),
      diagnostic.output,
    );
    const retry = await publish(ctx, "retry");
    assert.equal(git(ctx.remote, ["rev-parse", pages + "^"]), winner);
    await fingerprint(ctx);
    report.checks.push({
      conflict:
        "Remote winner preserved, failed stage/index and commit retained, retry fast-forwarded the winner.",
      retry: brief(retry),
    });
  }
  report.variants[variant] = {
    first: brief(first),
    second: brief(second),
    unchanged: brief(unchanged),
    initial,
    revised,
    ...(cold
      ? {
          coldExisting: brief(cold),
          coldWithSourceTrackingRef: brief(localCold),
        }
      : {}),
  };
}
if (report.variants.baseline) {
  assert.deepEqual(
    report.variants.candidate.initial,
    report.variants.baseline.initial,
  );
  assert.deepEqual(
    report.variants.candidate.revised,
    report.variants.baseline.revised,
  );
}
{
  const ctx = await makeRepo(
    "local cache failure",
    resolve(values.candidate),
    false,
  );
  await publish(ctx, "bootstrap");
  const first = git(ctx.remote, ["rev-parse", pages]);
  const parentDir = join(ctx.repo, ".pages-publish");
  const lock = join(parentDir, "objects.git", "refs/pages-publish/last.lock");
  await writeFile(lock, "fixture lock\n");
  await writeFile(join(ctx.dist, "edition-two.txt"), "two\n");
  const failed = await publish(ctx, "blocked-local-ref", {}, false);
  assert.notEqual(failed.exit, 0);
  const published = git(ctx.remote, ["rev-parse", pages]);
  assert.notEqual(first, published);
  const attempt = (await readdir(parentDir)).find((name) =>
    name.startsWith("version-"),
  );
  const state = JSON.parse(
    await readFile(join(parentDir, attempt, "diagnostics.json"), "utf8"),
  );
  assert.ok(state.remoteAccepted && state.output === published);
  await rm(lock);
  await publish(ctx, "repair-cache");
  assert.equal(git(ctx.remote, ["rev-parse", pages]), published);
  await writeFile(join(ctx.repo, "edition.txt"), "unpublished\n");
  assert.match(
    (await publish(ctx, "dirty", {}, false)).stderr,
    /Commit changes before publishing/,
  );
  git(ctx.repo, ["add", "edition.txt"]);
  git(ctx.repo, ["commit", "-qm", "Unpushed source"]);
  assert.match(
    (await publish(ctx, "unpushed", {}, false)).stderr,
    /Push source main before publishing/,
  );
  assert.equal(git(ctx.remote, ["rev-parse", pages]), published);
  report.checks.push(
    "Distinguished remote acceptance from a later cache-lock failure; retry preserved the remote commit. Dirty and unpushed source were rejected.",
  );
}
for (const name of ["dist", ".pages-publish", "objects.git"]) {
  const ctx = await makeRepo(
    "junction-" + name,
    resolve(values.candidate),
    false,
  );
  const sentinel = join(ctx.area, "outside tree");
  await mkdir(sentinel);
  await writeFile(join(sentinel, "keep"), "outside\n");
  let target = join(ctx.repo, name);
  if (name === "dist") await rename(target, join(ctx.area, "original dist"));
  if (name === "objects.git") {
    await mkdir(join(ctx.repo, ".pages-publish"));
    target = join(ctx.repo, ".pages-publish", name);
  }
  await symlink(
    sentinel,
    target,
    process.platform === "win32" ? "junction" : "dir",
  );
  const run = await publish(ctx, "junction", {}, false);
  assert.notEqual(run.exit, 0);
  assert.deepEqual(await readdir(sentinel), ["keep"]);
  assert.equal(await readFile(join(sentinel, "keep"), "utf8"), "outside\n");
  report.checks.push(
    "Rejected redirected " + name + " without modifying its target.",
  );
}
await writeFile(
  join(root, "report.json"),
  JSON.stringify(report, null, 2) + "\n",
);
console.log(root);
console.log(JSON.stringify(report, null, 2));
