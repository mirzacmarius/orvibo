// The gate's `build` check. heavy unpacks every tree it tests into a new
// folder, so `next build` would always start without its webpack cache and
// compile every page from scratch. This script builds in a kept folder per
// host instead ("slot"), the way a developer's checkout or Vercel's build
// cache keeps .next/cache between builds:
//
// 1. Take a free slot (a lock per slot; two builds can run at once on a host).
//    With no free slot, build in place, cold.
// 2. Make the slot's files equal to this tree. Only files whose content
//    differs are written, so they get a new mtime and unchanged files keep
//    theirs; files not in this tree are deleted. node_modules, .next and
//    .turbo are kept.
// 3. If bun.lock or a package.json changed since the slot's last install,
//    delete its node_modules first, so a package removed from the lockfile
//    cannot linger and hide a missing dependency.
// 4. `bun install --frozen-lockfile`, then `bun run ci:build` (next build
//    without turbo's cache, then `bun check` on the app), each phase inside
//    its time budget (BUDGET below).
import { createHash } from "node:crypto";
import {
  type Dirent,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import nodePath from "node:path";

import { runWithin, verdict } from "./run.ts";

const SLOTS = 2;
const KEPT = new Set(["node_modules", ".next", ".turbo", ".git"]);
// A lock older than this is from a build that was killed without cleaning up.
const STALE_LOCK_MS = 30 * 60 * 1000;

const source = process.cwd();
const root =
  process.env.ORVIBO_CI_SLOTS ??
  nodePath.join(homedir(), ".cache", "orvibo-ci");

function alive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "EPERM";
  }
}

function takeLock(lock: string): boolean {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      mkdirSync(lock);
      writeFileSync(nodePath.join(lock, "pid"), String(process.pid));
      return true;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    }
    let pid = 0;
    try {
      pid = Number(readFileSync(nodePath.join(lock, "pid"), "utf8"));
    } catch {
      // no pid file yet: the lock was just made
    }
    const age = Date.now() - statSync(lock).mtimeMs;
    if (pid > 0 && alive(pid) && age < STALE_LOCK_MS) return false;
    rmSync(lock, { recursive: true, force: true });
  }
  return false;
}

function walk(dir: string, into: Map<string, Dirent>, base = dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (KEPT.has(entry.name)) continue;
    const path = nodePath.join(dir, entry.name);
    into.set(nodePath.relative(base, path), entry);
    if (entry.isDirectory()) walk(path, into, base);
  }
}

function sameFile(a: string, b: string): boolean {
  const target = lstatSync(b, { throwIfNoEntry: false });
  if (!target?.isFile()) return false;
  if (target.size !== statSync(a).size) return false;
  return readFileSync(a).equals(readFileSync(b));
}

function sync(from: string, to: string): number {
  const want = new Map<string, Dirent>();
  const have = new Map<string, Dirent>();
  walk(from, want);
  if (existsSync(to)) walk(to, have);
  let written = 0;
  // Delete what this tree does not have, deepest paths first.
  for (const path of [...have.keys()].sort().reverse()) {
    const wanted = want.get(path);
    const held = have.get(path);
    if (
      wanted &&
      held &&
      wanted.isDirectory() === held.isDirectory() &&
      wanted.isSymbolicLink() === held.isSymbolicLink()
    )
      continue;
    rmSync(nodePath.join(to, path), { recursive: true, force: true });
  }
  for (const [path, entry] of [...want].sort(([a], [b]) => (a < b ? -1 : 1))) {
    const src = nodePath.join(from, path);
    const dst = nodePath.join(to, path);
    if (entry.isDirectory()) {
      mkdirSync(dst, { recursive: true });
    } else if (entry.isSymbolicLink()) {
      const link = readlinkSync(src);
      if (existsSync(dst) || lstatSync(dst, { throwIfNoEntry: false })) {
        if (readlinkSync(dst) === link) continue;
        rmSync(dst, { force: true });
      }
      symlinkSync(link, dst);
      written++;
    } else if (!sameFile(src, dst)) {
      mkdirSync(nodePath.dirname(dst), { recursive: true });
      writeFileSync(dst, readFileSync(src), { mode: statSync(src).mode });
      written++;
    }
  }
  return written;
}

function installKey(dir: string): string {
  const hash = createHash("sha256");
  const files = new Map<string, Dirent>();
  walk(dir, files);
  for (const path of [...files.keys()].sort()) {
    if (path === "bun.lock" || path.endsWith("package.json")) {
      hash
        .update(path)
        .update("\0")
        .update(readFileSync(nodePath.join(dir, path)));
    }
  }
  return hash.digest("hex");
}

function removeNodeModules(dir: string) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === ".git") continue;
    const path = nodePath.join(dir, entry.name);
    if (entry.name === "node_modules")
      rmSync(path, { recursive: true, force: true });
    else if (!KEPT.has(entry.name)) removeNodeModules(path);
  }
}

// Budgets in seconds; a build over one fails even when it passed (see
// run.ts). A cache hit is the usual case: the slot kept its node_modules and
// its webpack cache. A cache miss is a dependency change (node_modules are
// installed again), a slot's first build, or a build in place; it should be
// under 5% of runs, and gets the larger budget.
// The budgets fit the slower of heavy's two hosts while it is busy: the gate
// shares Marius's Mac and iMac with everything else they run. On 2026-12-10 a
// warm build on an idle iMac took about 35 s (heavy's gate report on PR 30),
// and a 35 s budget stopped two of its builds at exactly 35.0 s. A busy host
// can take twice as long, so a cache hit gets 120 s: enough to never fail a
// build for the host's load, and still a failure when a change makes the
// build several times slower. The brief's 35 s needs hosts that run only CI.
const BUDGET = {
  hit: { build: 120, setup: 15 },
  miss: { build: 300, setup: 60 },
};

function since(started: number): number {
  return (performance.now() - started) / 1000;
}

async function setupAndBuild(
  dir: string,
  hit: boolean,
  started: number,
  installed?: () => void,
): Promise<number> {
  const budget = hit ? BUDGET.hit : BUDGET.miss;
  console.log(`[ci build] cache ${hit ? "hit" : "miss"}`);
  // Setup is everything before the build: the slot's lock, copying the
  // tree into it and the install.
  const install = await runWithin(
    budget.setup - since(started),
    ["bun", "install", "--frozen-lockfile"],
    dir,
  );
  const seconds = since(started);
  const setup = verdict("setup (slot, copy, install)", budget.setup, {
    code: install.code,
    over: install.over || seconds > budget.setup,
    seconds,
  });
  if (setup !== 0) return setup;
  installed?.();
  const build = await runWithin(budget.build, ["bun", "run", "ci:build"], dir);
  return verdict("build (next build, then bun check)", budget.build, build);
}

async function main(): Promise<number> {
  const started = performance.now();
  mkdirSync(root, { recursive: true });
  let slot: string | undefined;
  for (let index = 0; index < SLOTS && !slot; index++) {
    if (takeLock(nodePath.join(root, `slot-${index}.lock`)))
      slot = nodePath.join(root, `slot-${index}`);
  }

  if (!slot) {
    console.log("[ci build] every slot is busy: building in place, cold");
    return setupAndBuild(source, false, started);
  }

  const lock = `${slot}.lock`;
  const release = () => rmSync(lock, { recursive: true, force: true });
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
    process.on(signal, () => {
      release();
      process.exit(
        128 + (signal === "SIGINT" ? 2 : signal === "SIGTERM" ? 15 : 1),
      );
    });
  }

  try {
    const warmed = existsSync(nodePath.join(slot, "apps/web/.next/cache"));
    const written = sync(source, slot);
    // The key names the lockfile and package.json files that the slot's
    // node_modules were installed from. It is written only after an install
    // succeeds, and removed before node_modules change.
    const key = installKey(slot);
    const keyFile = nodePath.join(slot, ".turbo", "orvibo-ci-install-key");
    const kept = existsSync(keyFile) && readFileSync(keyFile, "utf8") === key;
    if (!kept) {
      rmSync(keyFile, { force: true });
      removeNodeModules(slot);
    }
    console.log(
      `[ci build] ${slot}: ${written} files written, node_modules ${kept ? "kept" : "reinstalled"}, ` +
        `webpack cache ${warmed ? "kept" : "empty"}`,
    );
    return await setupAndBuild(slot, kept && warmed, started, () => {
      mkdirSync(nodePath.dirname(keyFile), { recursive: true });
      writeFileSync(keyFile, key);
    });
  } finally {
    release();
  }
}

void main().then((code) => process.exit(code));
