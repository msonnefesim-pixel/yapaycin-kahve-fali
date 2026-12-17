"use strict";
const assert = require("node:assert/strict");
require("../local-fortune-engine.js");
const engine = globalThis.YaPaYCiNLocalFortune;

assert.equal(engine.version, "1.0.0");
assert.equal(engine.compose([
  { surface: "cup", shape: "elongated", zone: "upper", confidence: 0.91, sourceIndex: 0 }
]).reason, "insufficient-visual-evidence");

const result = engine.compose([
  { surface: "cup", shape: "looped", zone: "lower", confidence: 0.92, sourceIndex: 0 },
  { surface: "cup", shape: "branched", zone: "middle", confidence: 0.88, sourceIndex: 1 },
  { surface: "cup", shape: "elongated", zone: "upper", confidence: 0.91, sourceIndex: 2 },
  { surface: "saucer", shape: "rounded", zone: "center", confidence: 0.90, sourceIndex: 3 }
]);
assert.equal(result.ok, true);
assert.deepEqual(Object.keys(result.sections), ["past", "present", "future", "money", "love", "nearFuture"]);
assert.equal(result.evidenceCount, 4);
assert.match(result.sections.nearFuture, /tabakta/);
assert.doesNotMatch(result.sections.money, /tabakta/);
assert.equal(engine.normalizeEvidence({
  surface: "cup", shape: "elongated", zone: "upper", confidence: 0.4
}), null);
console.log("local-fortune-engine: all tests passed");
