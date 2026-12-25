import fs from "node:fs";
import assert from "node:assert/strict";

const worker = fs.readFileSync(new URL("../backend/worker.js", import.meta.url), "utf8");
const gemma = fs.readFileSync(new URL("../backend/gemma-experiment.js", import.meta.url), "utf8");
const wrangler = fs.readFileSync(new URL("../wrangler.toml", import.meta.url), "utf8");

assert.match(worker, /handleGemmaExperiment/);
assert.match(worker, /\/experiment\/gemma/);
assert.match(worker, /\/experiment\/reserve/);
assert.match(gemma, /@cf\/google\/gemma-4-26b-a4b-it/);
assert.match(gemma, /GEMMA_EXPERIMENT_TOKEN/);
assert.match(gemma, /images\.length > 4/);
assert.match(gemma, /kind === "personal" \? 4000 : 1500/);
assert.match(gemma, /experimentOnly: true/);
assert.match(wrangler, /binding = "AI"/);
assert.match(wrangler, /remote = true/);
assert.match(worker, /count >= 20/);
console.log("Gemma experiment safety and routing tests passed.");
