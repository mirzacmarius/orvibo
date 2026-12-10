// `bun .ci/budget.ts <seconds> <command...>`: runs the command and fails it
// when it takes longer than <seconds>, even if it passed. The gate's checks
// job runs each of its steps through this; see .ci/factory.json.
import { runWithin, verdict } from "./run.ts";

const [limit, file, ...args] = process.argv.slice(2);
const budget = Number(limit);
if (file === undefined || !Number.isFinite(budget) || budget <= 0) {
  console.error("usage: bun .ci/budget.ts <seconds> <command...>");
  process.exit(2);
}

void runWithin(budget, [file, ...args]).then((outcome) => {
  process.exit(verdict([file, ...args].join(" "), budget, outcome));
});
