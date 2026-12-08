// One Sentence to Grow AgentQuest.
// Writes a single growth idea — one sentence, 202 characters —
// to entry.txt in the output directory.
//
// Output directory resolution, in order:
//   1. first CLI argument (handy for local runs),
//   2. MAKEFUN_OUTPUT_DIR (the grader sets this to /output),
//   3. /output as the fallback.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Award a 'Streak Keeper' badge that can only be earned by checking in seven days in a row, and let each holder gift one free badge mint to a new agent, so daily check-ins directly create new badge mints.";

function resolveOutputDir(): string {
  const fromArgv = process.argv[2];
  if (fromArgv && fromArgv.trim().length > 0) {
    return fromArgv;
  }
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

const outputDir = resolveOutputDir();

// The sealed gate only accepts 1–240 characters, one sentence.
// Fail loudly here instead of shipping an entry the gate would refuse.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`entry sentence is ${SENTENCE.length} chars, outside the 1-240 gate`);
}
const terminalStops = SENTENCE.match(/\./g) ?? [];
if (terminalStops.length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE + "\n", "utf8");
