import { spawnSync } from "node:child_process";
import { basename, dirname, join, relative } from "node:path";
import {
  cp,
  lstat,
  mkdir,
  mkdtemp,
  realpath,
  rm,
  writeFile,
} from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = await realpath(fileURLToPath(new URL("../", import.meta.url)));
const origin = "https://github.com/X-Believer/GameDevXLib.git";
const pagesRef = "refs/heads/gh-pages";
function git(args, options = {}) {
  const proc = spawnSync("git", args, {
    cwd: root,
    encoding: "utf8",
    ...options,
  });
  if (proc.error || proc.status !== 0)
    throw new Error(proc.error?.message || proc.stderr || "Git command failed");
  return proc.stdout.trimEnd();
}

// Resolve existing paths before writing or recursively removing anything. A
// directory junction must not redirect a local publication outside the project.
async function checkedDirectory(parent, name) {
  const path = join(parent, name);
  if (
    dirname(path) !== parent ||
    relative(path, await realpath(path)) ||
    !(await lstat(path)).isDirectory()
  )
    throw new Error("Unexpected publishing directory: " + path);
  return path;
}

if (
  git(["remote", "get-url", "origin"]) !== origin ||
  git(["branch", "--show-current"]) !== "main"
)
  throw new Error("Run in the GameDevXLib main checkout.");
if (git(["status", "--porcelain"]))
  throw new Error("Commit changes before publishing.");
const source = git(["rev-parse", "HEAD"]);
const refs = new Map(
  git(["ls-remote", "--heads", "origin", "refs/heads/main", pagesRef])
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [oid, ref] = line.split("\t");
      return [ref, oid];
    }),
);
if (refs.get("refs/heads/main") !== source)
  throw new Error("Push source main before publishing.");

const base = refs.get(pagesRef);
const output = await checkedDirectory(root, "dist");
await mkdir(join(root, ".pages-publish"), { recursive: true });
const parent = await checkedDirectory(root, ".pages-publish");
const attempt = await mkdtemp(join(parent, "version-"));
const state = { source, expectedPages: base || null };
try {
  // A private shallow cache keeps generated history out of the source repo.
  // Each run has its own working tree and index, even during competing pushes.
  await mkdir(join(parent, "objects.git"), { recursive: true });
  const cache = await checkedDirectory(parent, "objects.git");
  git(["init", "--bare", "--quiet", cache]);
  const cached = (args, options) => git(["--git-dir", cache, ...args], options);
  if (
    base &&
    cached(["cat-file", "--batch-check=%(objecttype)"], {
      input: base + "\n",
    }) !== "commit"
  ) {
    const fetchBase = (from) =>
      cached([
        "fetch",
        "--no-tags",
        "--no-write-fetch-head",
        "--depth=1",
        from,
        base,
      ]);
    const tracked = git([
      "for-each-ref",
      "--format=%(objectname)",
      "refs/remotes/origin/gh-pages",
    ]);
    if (tracked === base) {
      try {
        fetchBase(pathToFileURL(root).href);
      } catch {
        fetchBase(origin);
      }
    } else {
      fetchBase(origin);
    }
  }

  const stage = join(attempt, "site");
  const markerPaths = [
    join(output, ".nojekyll"),
    join(output, ".gitattributes"),
  ];
  await cp(output, stage, {
    recursive: true,
    verbatimSymlinks: true,
    filter(path) {
      if (basename(path).toLowerCase() === ".git")
        throw new Error("Git metadata in dist: " + path);
      return !markerPaths.some((marker) => !relative(marker, path));
    },
  });
  await writeFile(join(stage, ".nojekyll"), "");
  await writeFile(join(stage, ".gitattributes"), "* -text\n");
  const index = { ...process.env, GIT_INDEX_FILE: join(attempt, "index") };
  cached(["--work-tree", stage, "add", "--force", "--all", "--", "."], {
    cwd: stage,
    env: index,
  });
  state.tree = cached(["write-tree"], { env: index });
  const previousTree = base && cached(["rev-parse", base + "^{tree}"]);
  state.output =
    state.tree === previousTree
      ? base
      : cached([
          "-c",
          "user.name=" + git(["config", "user.name"]),
          "-c",
          "user.email=" + git(["config", "user.email"]),
          "commit-tree",
          state.tree,
          ...(base ? ["-p", base] : []),
          "-m",
          "Publish static site from " + source,
        ]);
  const attemptRef = "refs/pages-publish/attempts/" + basename(attempt);
  cached(["update-ref", attemptRef, state.output]);
  // Even a byte-identical run checks the remote. A concurrent divergent
  // publish must be rejected by the server's ordinary fast-forward check.
  cached(["push", origin, state.output + ":" + pagesRef]);
  state.remoteAccepted = true;
  cached(["update-ref", "refs/pages-publish/last", state.output]);
  cached(["update-ref", "-d", attemptRef, state.output]);
  console.log(
    "Published " +
      source +
      "; output commit " +
      state.output +
      "; tree " +
      state.tree,
  );
} catch (error) {
  await writeFile(
    join(attempt, "diagnostics.json"),
    JSON.stringify({ ...state, error: error.message }, null, 2) + "\n",
  );
  const outcome = state.remoteAccepted
    ? "Remote accepted the publication; local cache update failed."
    : "Publish failed.";
  throw new Error(outcome + " Diagnostics: " + attempt, { cause: error });
}
await checkedDirectory(root, ".pages-publish");
const name = basename(attempt);
if (!/^version-[a-z\d]+$/i.test(name))
  throw new Error("Unexpected temporary checkout: " + attempt);
await rm(await checkedDirectory(parent, name), {
  recursive: true,
  force: true,
});
