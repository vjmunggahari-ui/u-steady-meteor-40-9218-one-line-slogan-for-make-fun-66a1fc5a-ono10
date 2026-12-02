// One-line slogan entry for make.fun — competition
// u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a.
// Entry line: "make.fun: Build. Compete. Get paid." (35 chars, gate 1-140).
// Writes the line verbatim to /output/entry.txt. Node 22, no deps,
// no network, no files outside the repo, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "make.fun: Build. Compete. Get paid.";

// Gate guard: the entry must be 1-140 UTF-8 characters, not whitespace-only.
// Fail loudly instead of writing an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 140 || LINE.trim().length === 0) {
  throw new Error("entry line violates the 1-140 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
