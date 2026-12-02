import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, cp, writeFile, rm, access } from "node:fs/promises";
import { resolve, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const origin = "https://github.com/X-Believer/GameDevXLib.git";
const git = (args, cwd = root) => {
  const proc = spawnSync("git", args, { cwd, encoding: "utf8" });
  if (proc.error || proc.status !== 0)
    throw new Error(proc.error?.message || proc.stderr || "Git command failed");
  return proc.stdout.trimEnd();
};
if (
  git(["remote", "get-url", "origin"]) !== origin ||
  git(["branch", "--show-current"]) !== "main"
)
  throw new Error("Run in the GameDevXLib main checkout.");
if (git(["status", "--porcelain"]))
  throw new Error("Commit changes before publishing.");
const sha = git(["rev-parse", "HEAD"]);
if (!git(["ls-remote", "origin", "refs/heads/main"]).startsWith(sha))
  throw new Error("Push source main before publishing.");
// Lifecycle command "npm run publish:pages" builds and validates the same checkout first.
const parent = resolve(root, ".pages-publish");
await mkdir(parent, { recursive: true });
const checkout = await mkdtemp(resolve(parent, "version-"));
const branch = "gh-pages";
if (git(["ls-remote", "--heads", "origin", branch]))
  git(
    [
      "clone",
      "--depth",
      "1",
      "--single-branch",
      "--branch",
      branch,
      origin,
      ".",
    ],
    checkout,
  );
else {
  git(["init", "-b", branch], checkout);
  git(["remote", "add", "origin", origin], checkout);
}
git(["config", "user.name", git(["config", "user.name"])], checkout);
git(["config", "user.email", git(["config", "user.email"])], checkout);
const output = resolve(root, "dist");
for (const file of git(["ls-files", "-z"], checkout)
  .split("\0")
  .filter(Boolean)) {
  if (file === ".nojekyll" || file === ".gitattributes") continue;
  try {
    await access(resolve(output, file));
  } catch {
    const target = resolve(checkout, file);
    if (!target.startsWith(checkout + sep))
      throw new Error("Invalid generated file: " + file);
    await rm(target, { force: true });
  }
}
await cp(output, checkout, { recursive: true });
await writeFile(resolve(checkout, ".nojekyll"), "");
// Hashed chunks and search fragments must retain their exact build bytes on Windows.
await writeFile(resolve(checkout, ".gitattributes"), "* -text\n");
git(["add", "--all"], checkout);
if (git(["status", "--porcelain"], checkout)) {
  git(["commit", "-m", "Publish static site from " + sha], checkout);
  git(["push", "origin", "HEAD:refs/heads/" + branch], checkout);
}
console.log(
  "Published " +
    sha +
    "; output commit " +
    git(["rev-parse", "HEAD"], checkout),
);
// Remove only this invocation's generated checkout after a successful push.
if (relative(parent, checkout).match(/^version-[\w-]+$/))
  await rm(checkout, { recursive: true, force: true });
