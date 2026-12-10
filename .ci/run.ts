// Runs a CI step inside its time budget. A step over its budget fails, even
// when the command passed, so CI cannot get slower without anyone noticing.
// The command gets a process group of its own, so at the budget the whole
// command stops (next build's workers too), not only its first process.
import { spawn } from "node:child_process";
import { once } from "node:events";

export interface Outcome {
  /** The command's exit code; 1 when it was stopped or died from a signal. */
  code: number;
  seconds: number;
  /** It ran past its budget, so the step fails. */
  over: boolean;
}

const groups = new Set<number>();

function signalGroup(pid: number, signal: NodeJS.Signals) {
  try {
    process.kill(-pid, signal);
  } catch {
    // the group is already gone
  }
}

// When the gate stops this script, stop the commands it started as well.
// The caller decides when to exit: these listeners only pass the signal on.
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
  process.on(signal, () => {
    for (const pid of groups) signalGroup(pid, signal);
  });
}

export async function runWithin(
  budget: number,
  command: readonly [string, ...string[]],
  cwd?: string,
): Promise<Outcome> {
  const [file, ...args] = command;
  const started = performance.now();
  const child = spawn(file, args, { cwd, detached: true, stdio: "inherit" });
  const { pid } = child;
  // An object, so the type checker sees the timer change it.
  const stopped = { over: false };
  if (pid !== undefined) groups.add(pid);
  const timer = setTimeout(
    () => {
      stopped.over = true;
      if (pid === undefined) return;
      signalGroup(pid, "SIGTERM");
      setTimeout(() => signalGroup(pid, "SIGKILL"), 5000).unref();
    },
    Math.max(0, budget * 1000),
  );
  let code: number;
  try {
    // `once` rejects when the command cannot start (an "error" event).
    const [exit] = (await once(child, "exit")) as [number | null];
    code = exit ?? 1;
  } catch (error) {
    console.error(`[budget] ${file}: ${(error as Error).message}`);
    code = 127;
  }
  clearTimeout(timer);
  if (pid !== undefined) {
    groups.delete(pid);
    if (stopped.over) signalGroup(pid, "SIGKILL");
  }
  const seconds = (performance.now() - started) / 1000;
  return { code, over: stopped.over || seconds > budget, seconds };
}

/** Prints the step's time against its budget; returns the step's exit code. */
export function verdict(label: string, budget: number, outcome: Outcome) {
  const took = outcome.seconds.toFixed(1);
  if (outcome.over) {
    console.error(
      `[budget] ${label}: ${took} s, over its budget of ${budget} s. ` +
        "Find what got slower and fix that; raise a budget only on purpose, in a change of its own.",
    );
    return 1;
  }
  console.log(`[budget] ${label}: ${took} s of ${budget} s`);
  return outcome.code;
}
