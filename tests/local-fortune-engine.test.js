"use strict";
const assert = require("node:assert/strict");
require("../local-fortune-engine.js");
const engine = globalThis.YaPaYCiNLocalFortune;

assert.equal(engine.version, "1.3.0");
assert.equal(engine.compose([
  { surface: "cup", shape: "elongated", zone: "upper", confidence: 0.91, sourceIndex: 0 }
]).reason, "insufficient-visual-evidence");

// Two separate marks in the same cup zone must not be treated as
// evidence for a multi-period reading.
const sameZone = engine.compose([
  { surface: "cup", shape: "elongated", zone: "upper", confidence: 0.91, sourceIndex: 0 },
  { surface: "cup", shape: "rounded", zone: "upper", confidence: 0.88, sourceIndex: 1 }
]);
assert.equal(sameZone.ok, false);
assert.equal(sameZone.reason, "insufficient-visual-evidence");
assert.equal(sameZone.distinctCupZones, 1);

// Two views of the same cup can expose the same mark in the same zone.
// That repeated cue must not be counted as independent evidence.
const repeatedAcrossViews = engine.compose([
  { surface: "cup", shape: "elongated", zone: "upper", confidence: 0.94, sourceIndex: 0 },
  { surface: "cup", shape: "elongated", zone: "upper", confidence: 0.91, sourceIndex: 1 }
]);
assert.equal(repeatedAcrossViews.ok, false);
assert.equal(repeatedAcrossViews.reason, "insufficient-visual-evidence");
assert.equal(repeatedAcrossViews.evidenceCount, 1);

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

// Evidence confidence boundaries are inclusive at 0.70 and reject values above 1.
assert.equal(engine.normalizeEvidence({ surface: "cup", shape: "elongated", zone: "upper", confidence: 0.70 }).confidence, 0.70);
assert.equal(engine.normalizeEvidence({ surface: "cup", shape: "elongated", zone: "upper", confidence: 1.01 }), null);
// The local engine must not turn an unrecognized animal/object label into a shape.
assert.equal(engine.extractEvidence([{
  surfaceDetected: true,
  surfaceConfidence: 0.95,
  surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
  marks: [{ label: "Kuş sembolü", confidence: 0.99, x: 500, y: 500 }]
}], ["cup"]).evidence.length, 0);

const adapted = engine.extractEvidence([
  {
    surfaceDetected: true,
    surfaceConfidence: 0.86,
    surfacePixels: 1800,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [
      { label: "Uzun-ince telve alanı", confidence: 0.82, x: 450, y: 180, features: { areaPixels: 90 } },
      { label: "Yuvarlağa yakın telve alanı", confidence: 0.79, x: 550, y: 520, features: { areaPixels: 70 } },
      { label: "Kuş sembolü", confidence: 0.99, x: 650, y: 800, features: { areaPixels: 50 } },
      { label: "Düzensiz telve alanı", confidence: 0.66, x: 650, y: 800, features: { areaPixels: 60 } }
    ]
  },
  {
    surfaceDetected: true,
    surfaceConfidence: 0.95,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [{ label: "Yuvarlağa yakın telve alanı", confidence: 0.91, x: 500, y: 500 }]
  }
], ["cup", "plate"]);
assert.equal(adapted.evidence.length, 3);
assert.equal(adapted.evidence[0].shape, "elongated");
assert.equal(adapted.evidence[0].zone, "upper");
assert.equal(adapted.evidence[0].confidence, 0.82);
assert.equal(adapted.skippedSaucer, 0);
assert.equal(adapted.evidence.some(item => item.surface === "saucer" && item.zone === "center"), true);
assert.equal(adapted.source, "geometric-analysis-only-with-surface-geometry");
assert.equal(engine.compose(adapted.evidence).ok, true);

// Reordering photos must preserve their assigned surface types and zone evidence.
const reorderedMetrics = engine.extractEvidence([
  {
    surfaceDetected: true,
    surfaceConfidence: 0.95,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [{ label: "Uzun-ince telve alanı", confidence: 0.91, x: 500, y: 180 }]
  },
  {
    surfaceDetected: true,
    surfaceConfidence: 0.95,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [{ label: "Yuvarlağa yakın telve alanı", confidence: 0.91, x: 500, y: 820 }]
  }
], ["cup", "cup"]);
const reorderedMetricsResult = engine.extractEvidence([
  {
    surfaceDetected: true,
    surfaceConfidence: 0.95,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [{ label: "Yuvarlağa yakın telve alanı", confidence: 0.91, x: 500, y: 820 }]
  },
  {
    surfaceDetected: true,
    surfaceConfidence: 0.95,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [{ label: "Uzun-ince telve alanı", confidence: 0.91, x: 500, y: 180 }]
  }
], ["cup", "cup"]);
assert.deepEqual(reorderedMetrics.evidence.map(item => [item.shape, item.zone]).sort(), reorderedMetricsResult.evidence.map(item => [item.shape, item.zone]).sort());

console.log("local-fortune-engine: all tests passed");


// Y130: plate evidence is withheld unless its own ellipse geometry exists.
const missingPlateGeometry = engine.extractEvidence([
  {
    surfaceDetected: true,
    surfaceConfidence: 0.99,
    marks: [{ label: "Yuvarlağa yakın telve alanı", confidence: 0.98, x: 500, y: 500 }]
  }
], ["plate"]);
assert.equal(missingPlateGeometry.evidence.length, 0);
assert.equal(missingPlateGeometry.skippedSaucer, 1);

// Mark confidence may never exceed the confidence of the detected surface.
const cappedConfidence = engine.extractEvidence([
  {
    surfaceDetected: true,
    surfaceConfidence: 0.73,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [{ label: "Uzun-ince telve alanı", confidence: 0.99, x: 500, y: 180 }]
  }
], ["cup"]);
assert.equal(cappedConfidence.evidence.length, 1);

assert.equal(cappedConfidence.evidence[0].confidence, 0.73);

// Impossible surface confidence and ellipse coordinates must never create
// fortune evidence, even when the mark itself looks plausible.
const invalidSurfaceMetrics = engine.extractEvidence([
  {
    surfaceDetected: true,
    surfaceConfidence: 1.01,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [{ label: "Uzun-ince telve alanı", confidence: 0.99, x: 500, y: 180 }]
  },
  {
    surfaceDetected: true,
    surfaceConfidence: 0.95,
    surfaceGeometry: { centerX: 120, centerY: 48, radiusX: 30, radiusY: 30 },
    marks: [{ label: "Yuvarlağa yakın telve alanı", confidence: 0.94, x: 500, y: 500 }]
  },
  {
    surfaceDetected: true,
    surfaceConfidence: 0.95,
    surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 120 },
    marks: [{ label: "Düzensiz telve alanı", confidence: 0.94, x: 500, y: 800 }]
  }
], ["cup", "cup", "cup"]);
assert.equal(invalidSurfaceMetrics.evidence.length, 0);
assert.equal(invalidSurfaceMetrics.skippedCup, 2);



// Y134: the installed app must precache the local engine with the same
// versioned URL that index.html loads, and rotate its service-worker cache.
const fs = require("node:fs");
const path = require("node:path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const worker = fs.readFileSync(path.join(__dirname, "..", "sw.js"), "utf8");
const memorySource = fs.readFileSync(path.join(__dirname, "..", "fortune-memory.js"), "utf8");

// Y188: verify the local composer is loaded by the app and actually participates
// in offline readings; the integration audit must not regress to a script-only check.
assert.match(html, /<script src="\.\/local-fortune-engine\.js\?v=Y182"><\/script>/);
assert.match(memorySource, /function buildLocalGeometryReading\(metrics,photoTypes=\[\],engine=window\.YaPaYCiNLocalFortune\)/);
assert.match(memorySource, /engine\.extractEvidence\(metrics,photoTypes\)/);
assert.match(memorySource, /engine\.compose\(extracted\.evidence\)/);
assert.match(memorySource, /const localGeometryReading=buildLocalGeometryReading\(metrics,resolvedPhotoTypes\)/);
assert.match(memorySource, /if\(localGeometryReading\)return \[localGeometryReading,symbolNarrative\]\.filter\(Boolean\)\.join\(" "\)\+" ☕"/);
assert.match(memorySource, /if\(!symbolReadings\.length\)return composeGeometricFallback\("",fingerprints\)/);
assert.ok(memorySource.includes('const expanded=geometry?expandPersonalGeometryReading(result,Array.from(fingerprints||[]).join("|")):""'));
assert.match(memorySource, /catch\(error\)\{\s*\/\/ Optional geometry commentary must never break the primary offline reading\.\s*return "";/);
assert.ok(worker.includes("./local-fortune-engine.js?v=Y182"));
assert.ok(worker.includes("./games.js?v=5"));

// Every local JavaScript entry point loaded by the page must be precached.
// This catches offline regressions when a new script is added to index.html.
for (const match of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
  const scriptUrl = match[1];
  if (scriptUrl.startsWith("./")) {
    assert.ok(worker.includes("'"+scriptUrl+"'") || worker.includes('"'+scriptUrl+'"'),
      `Service worker does not precache page script: ${scriptUrl}`);
  }
}

assert.match(html, /local-fortune-engine\.js\?v=Y182/);
assert.ok(worker.includes("./local-fortune-engine.js?v=Y182"));
assert.match(html, /fortune-memory\.js\?v=Y192/);
assert.ok(worker.includes("./fortune-memory.js?v=Y193"));
assert.ok(worker.includes("yapaycin-web-v129"));

// Y190: the paid personal-fortune button must use the on-device engine too.
// It must reject a previously used cup before analysis and must not create or
// poll a Gemini-backed Worker job. Daily quota reservation remains separate.
const personalHandlerStart = html.indexOf('personalRead.onclick=async()=>{');
const personalHandlerEnd = html.indexOf('\n}\n\nif(\'serviceWorker\'in navigator)', personalHandlerStart);
assert.ok(personalHandlerStart >= 0, "Personal fortune handler must exist.");
assert.ok(personalHandlerEnd > personalHandlerStart, "Personal fortune handler must have a bounded body.");
const personalHandler = html.slice(personalHandlerStart, personalHandlerEnd);
assert.match(personalHandler, /YaPaYCiNFalMemory\.fingerprintFiles\(personalFiles\)/);
assert.match(personalHandler, /YaPaYCiNFalMemory\.findRepeat\(personalFingerprints\)/);
assert.match(personalHandler, /YaPaYCiNFalMemory\.makePersonalOfflineReading\(personalFiles,personalFingerprints,personalPhotoTypes\)/);
assert.match(personalHandler, /native\.schedulePersonalFortune\(JSON\.stringify\(\{reading:localResult,fingerprints:personalFingerprints\}\)\)/);\nassert.doesNotMatch(personalHandler, /displayFortuneResult\(localResult,personalFingerprints,"personal"\)/);
assert.doesNotMatch(personalHandler, /fetch\s*\(|pollPersonalJob\s*\(|startPersonalFortuneJob\s*\(/);


// Y135: cup zones follow the detected interior ellipse, not fixed canvas rows.
const shiftedCup = engine.extractEvidence([
  {
    surfaceDetected: true,
    surfaceConfidence: 0.91,
    surfaceGeometry: { centerX: 48, centerY: 60, radiusX: 30, radiusY: 20 },
    marks: [
      { label: "Uzun-ince telve alanı", confidence: 0.88, x: 500, y: 420 },
      { label: "Yuvarlağa yakın telve alanı", confidence: 0.87, x: 500, y: 600 },
      { label: "Düzensiz telve alanı", confidence: 0.86, x: 500, y: 800 }
    ]
  }
], ["cup"]);
assert.deepEqual(shiftedCup.evidence.map(item => item.zone), ["upper", "middle", "lower"]);
assert.equal(shiftedCup.skippedCup, 0);

const missingCupGeometry = engine.extractEvidence([
  {
    surfaceDetected: true,
    surfaceConfidence: 0.95,
    marks: [{ label: "Uzun-ince telve alanı", confidence: 0.9, x: 500, y: 180 }]
  }
], ["cup"]);
assert.equal(missingCupGeometry.evidence.length, 0);
assert.equal(missingCupGeometry.skippedCup, 1);


// Y145: saved offline readings must show and share the local geometry section.
assert.match(html, /localGeometry:"Yerel geometrik yorum"/);
assert.match(html, /localGeometry:"Local geometric reading"/);
assert.match(html, /\["past","present","future","money","love","nearFuture","localGeometry"\]/);
assert.ok(worker.includes("yapaycin-web-v129"));


// Y172: offline photo annotations must be carried into the visible photo markers.
assert.match(html, /data\.offline===true&&Array\.isArray\(data\.annotations\)/);
assert.match(html, /visualAnnotations=data\.annotations\.filter\(/);
assert.match(html, /update\(targetMessage\.textContent\)/);

// Y170: the local-engine adapter must reject coerced and out-of-range coordinates.
const invalidAdapterCoordinates = engine.extractEvidence([{
  surfaceDetected: true,
  surfaceConfidence: 0.95,
  surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
  marks: [
    { label: "Uzun-ince telve alanı", confidence: 0.9, x: null, y: 500 },
    { label: "Uzun-ince telve alanı", confidence: 0.9, x: 500, y: "500" },
    { label: "Uzun-ince telve alanı", confidence: 0.9, x: -1, y: 500 },
    { label: "Uzun-ince telve alanı", confidence: 0.9, x: 1001, y: 500 },
    { label: "Uzun-ince telve alanı", confidence: 0.9, x: 500, y: 500 }
  ]
}], ["cup"]);
assert.equal(invalidAdapterCoordinates.evidence.length, 1);
assert.equal(invalidAdapterCoordinates.evidence[0].zone, "middle");

const rectangularSaucerEvidence = engine.extractEvidence([{
  surfaceDetected: true,
  surfaceConfidence: 0.95,
  surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 26, kind: "rectangle" },
  marks: [
    { label: "Yuvarlağa yakın telve alanı", confidence: 0.9, x: 500, y: 500 },
    { label: "Uzun-ince telve alanı", confidence: 0.9, x: 750, y: 500 }
  ]
}], ["plate"]);
assert.deepEqual(rectangularSaucerEvidence.evidence.map(item => item.zone), ["center", "edge"]);



const rectangularCupEvidence = engine.extractEvidence([{
  surfaceDetected: true,
  surfaceConfidence: 0.96,
  surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 26, kind: "rectangle" },
  marks: [
    { label: "Uzun-ince telve alanı", confidence: 0.92, x: 500, y: 220 },
    { label: "Yuvarlağa yakın telve alanı", confidence: 0.92, x: 500, y: 500 },
    { label: "Düzensiz telve alanı", confidence: 0.92, x: 500, y: 800 }
  ]
}], ["cup"]);
assert.deepEqual(rectangularCupEvidence.evidence.map(item => item.zone), ["upper", "middle", "lower"]);
assert.ok(rectangularCupEvidence.evidence.every(item => item.surface === "cup"));






// Y172: marker coordinates are normalized against a square analysis canvas.
// Keep the preview square and contain the full source image so letterboxing
// matches the analyzer's centered, aspect-preserving resize.
assert.match(html, /\.photo\{position:relative;aspect-ratio:1;/);
assert.match(html, /\.photo img\{width:100%;height:100%;object-fit:contain\}/);


// Y174: verify the real-photo analysis helper is exposed and the workshop is wired to the local API.
assert.match(html, /Sembol Öğrenme Atölyesi/);
assert.match(html, /trainingPhoto/);
assert.match(html, /trainingConfirm/);
assert.match(html, /trainingOverlay/);
assert.match(html, /region.addEventListener\("change",drawOverlay\)/);
assert.match(html, /surface.addEventListener\("change"[\s\S]*analyzeSelectedPhoto/);
assert.match(html, /analyzeTrainingPhoto/);
assert.match(html, /trainingExport/);
assert.match(html, /trainingImportFile/);
assert.match(html, /trainingImport/);
assert.match(html, /trainingReviewList/);
assert.match(html, /trainingValidationResult/);
assert.match(html, /trainingValidationExport/);
assert.match(html, /trainingPrivacyNote/);
assert.match(html, /Fotoğraf bu cihazda analiz edilir/);
assert.match(html, /Yedek fotoğrafın kendisini içermez/);
assert.match(html, /exportTrainingValidationReport/);
assert.match(html, /trainingCoveragePanel/);
assert.match(html, /renderTrainingCoverage/);
assert.match(html, /Eğitim verisini doğrula/);
assert.match(html, /memory\.validateTrainingSet\(\)/);
assert.match(html, /Etiketi düzelt/);
assert.match(html, /memory\.updateTrainingSample/);
assert.match(html, /memory\.exportTrainingSamples\(\)/);
assert.match(html, /memory\.importTrainingSamples\(pendingBackup\)/);
assert.match(html, /Mevcut kayıtlar silinmez/);
assert.ok(worker.includes("./fortune-memory.js?v=Y193"));
assert.ok(worker.includes("./local-fortune-engine.js?v=Y182"));
assert.ok(worker.includes("yapaycin-web-v129"));

// Y173: exercise the real-photo training API in an isolated in-memory browser store.
// These are contract tests only; synthetic vectors here are never production training data.
const memoryStore = new Map();
globalThis.window = globalThis;
globalThis.localStorage = {
  getItem(key) { return memoryStore.has(key) ? memoryStore.get(key) : null; },
  setItem(key, value) { memoryStore.set(key, String(value)); },
  removeItem(key) { memoryStore.delete(key); }
};
require("../fortune-memory.js");

const memory = globalThis.YaPaYCiNFalMemory;

const personalNarrative = memory.expandPersonalGeometryReading({ sections: { localGeometry:
  "Geride kalan dönemin ana teması, bağ ve devamlılık. Fincanda fincanın dip bölümünde seçilen iz, süren bir bağın güçlenmesi ya da verilen bir sözün yeniden gündeme gelmesi temasını çağrıştırıyor. " +
  "Şu sıralar öne çıkan konu, bağ ve devamlılık. Fincanda fincanın orta bölümünde seçilen iz, süren bir bağın güçlenmesi ya da verilen bir sözün yeniden gündeme gelmesi temasını çağrıştırıyor. " +
  "Yakın vadeye dair geleneksel yorum, ilerleme ve iletişim yönünde. Fincanda fincanın üst bölümünde seçilen iz, bir konunun adım adım ilerlemesi ve haberleşmenin yeniden hareketlenmesi temasını çağrıştırıyor. Bu, kesin bir olay değil, fincandaki izin sembolik çağrışımıdır. " +
  "Maddi konularda ilerleme ve iletişim teması öne çıkıyor. Fincanda fincanın orta bölümünde seçilen iz, bir konunun adım adım ilerlemesi ve haberleşmenin yeniden hareketlenmesi temasını çağrıştırıyor. Bunu belirli bir ödeme veya kazanç garantisi olarak okumamak gerekir. " +
  "Aşk konusunda belirgin ve ayrı bir görsel dayanak bulunmadığından belirli bir kişi veya ilişki hakkında varsayım yapmıyorum."
} });
assert.ok(personalNarrative.includes("Fincanın dibinde") || personalNarrative.includes("Dibin koyu") || personalNarrative.includes("Fincanın en alt"));
assert.ok(personalNarrative.includes("Gönül tarafında") || personalNarrative.includes("Gönül işlerinde") || personalNarrative.includes("Aşk konusunda"));
assert.doesNotMatch(personalNarrative, /kesin bir olay değil|kazanç garantisi|belirgin ve ayrı bir görsel dayanak|Fincanda fincanın/i);
assert.equal((personalNarrative.match(/süren bir bağın güçlenmesi/gi) || []).length, 1);


// Y196: each plant/tree symbol must have its own anatomical visual cues.
// Generic shared plant descriptions are not acceptable for symbol separation.
const plantVisualKeys = ["agac","cam_agaci","palmiye","zeytin_dali","asma","uzum_salkimi","gul","pap_bag","orkide","lale","papatya","menekse","aycicegi","lavanta","kaktus","diken","yonca_yapragi","mese_yapragi","akcaagac_yapragi","dal","kurumus_dal","filiz","tohum","kozalak","mant_ar","cicek_tomurcugu","cicek_buketi","cali","orman","cimen","bugday_basagi","basak","hasat_demeti","meyve_agaci","palamut","hindistan_cevizi"];
const plantDictionary = new Map(memory.getFortuneDictionary().map(item => [item.key, item]));
assert.equal(plantVisualKeys.length, 36);
const plantHintFingerprints = new Set();
for (const key of plantVisualKeys) {
  const symbol = plantDictionary.get(key);
  assert.ok(symbol, `Missing plant/tree symbol: ${key}`);
  assert.equal(symbol.shapeHints.length, 3, `${key} must have three visual cues`);
  assert.ok(symbol.shapeHints.every(hint => typeof hint === "string" && hint.length >= 18),
    `${key} has an incomplete visual cue`);
  assert.ok(!symbol.shapeHints.some(hint => /kök, gövde, dal, yaprak veya taç biçimli uzantılar/i.test(hint)),
    `${key} still uses the generic plant description`);
  const fingerprint = symbol.shapeHints.join("|");
  assert.ok(!plantHintFingerprints.has(fingerprint), `${key} duplicates another plant visual description`);
  plantHintFingerprints.add(fingerprint);
}


// A synthetic, clearly bounded ellipse must remain detectable after edge
// support is normalized by the samples that actually fit on the canvas.
const ellipseGray = new Float32Array(96 * 96).fill(220);
for (let y = 0; y < 96; y++) {
  for (let x = 0; x < 96; x++) {
    const radial = Math.hypot((x - 48) / 32, (y - 48) / 28);
    if (radial >= 0.91 && radial <= 0.99) ellipseGray[y * 96 + x] = 50;
  }
}
const syntheticEllipse = memory.detectInteriorEllipse(ellipseGray, 96);
assert.equal(syntheticEllipse.detected, true);
assert.ok(syntheticEllipse.confidence >= 0.55);

// A square/rectangular cup or saucer rim must be detected independently of an ellipse.
const syntheticRectangleGray = new Float32Array(96 * 96).fill(220);
for (let y = 22; y <= 74; y++) {
  for (let x = 18; x <= 78; x++) {
    if (x === 18 || x === 78 || y === 22 || y === 74) syntheticRectangleGray[y * 96 + x] = 50;
  }
}
const syntheticRectangle = memory.detectInteriorRectangle(syntheticRectangleGray, 96);
assert.equal(syntheticRectangle.detected, true);
assert.equal(syntheticRectangle.kind, "rectangle");
assert.ok(syntheticRectangle.confidence >= 0.55);
const genericRectangle = memory.detectInteriorSurface(syntheticRectangleGray, 96);
assert.equal(genericRectangle.detected, true);
assert.equal(genericRectangle.kind, "rectangle");

// The rectangular mask includes its interior and excludes points outside the rim.
assert.equal(syntheticRectangle.mask[48 * 96 + 48], 1);
assert.equal(syntheticRectangle.mask[10 * 96 + 48], 0);
assert.equal(memory.detectInteriorRectangle(new Float32Array(95 * 96), 96).detected, false);

// The combined detector must keep the ellipse path available for round rims.
const genericEllipse = memory.detectInteriorSurface(ellipseGray, 96);
assert.equal(genericEllipse.detected, true);
assert.equal(genericEllipse.kind, "ellipse");
assert.ok(genericEllipse.mask instanceof Uint8Array);

// A clipped rectangular boundary must not be accepted from only a few visible sides.
const clippedRectangleGray = makeRectangleSurface(8, 48, 30, 24);
assert.equal(memory.detectInteriorRectangle(clippedRectangleGray, 96).detected, false);

function makeRectangleSurface(cx, cy, halfWidth, halfHeight) {
  const gray = new Float32Array(96 * 96).fill(220);
  const left = Math.round(cx - halfWidth);
  const right = Math.round(cx + halfWidth);
  const top = Math.round(cy - halfHeight);
  const bottom = Math.round(cy + halfHeight);
  for (let y = Math.max(0, top); y <= Math.min(95, bottom); y++) {
    for (let x = Math.max(0, left); x <= Math.min(95, right); x++) {
      if (x === left || x === right || y === top || y === bottom) gray[y * 96 + x] = 50;
    }
  }
  return gray;
}
for (const [cx, cy, halfWidth, halfHeight] of [[44, 48, 30, 24], [52, 44, 34, 26], [40, 52, 26, 22]]) {
  const detectedRectangle = memory.detectInteriorRectangle(makeRectangleSurface(cx, cy, halfWidth, halfHeight), 96);
  assert.equal(detectedRectangle.detected, true, `rectangle at ${cx},${cy} should be detected`);
  assert.equal(detectedRectangle.kind, "rectangle");
}
assert.equal(memory.detectInteriorRectangle(new Float32Array(96 * 96).fill(220), 96).detected, false);

assert.ok(syntheticEllipse.mask instanceof Uint8Array);

// Reject malformed, out-of-range and featureless images instead of
// inventing a cup boundary from invalid pixel data.
assert.equal(memory.detectInteriorEllipse(null, 96).detected, false);
assert.equal(memory.detectInteriorEllipse(new Float32Array(95 * 96), 96).detected, false);
assert.equal(memory.detectInteriorEllipse(new Float32Array(96 * 96).fill(300), 96).detected, false);
const nonFiniteGray = new Float32Array(96 * 96).fill(220);
nonFiniteGray[123] = Number.NaN;
assert.equal(memory.detectInteriorEllipse(nonFiniteGray, 96).detected, false);

assert.equal(memory.detectInteriorEllipse(new Float32Array(96 * 96).fill(220), 96).detected, false);

// A partially clipped cup rim should still be judged from visible edge samples.
const clippedEllipseGray = new Float32Array(96 * 96).fill(220);
for (let y = 0; y < 96; y++) {
  for (let x = 0; x < 96; x++) {
    const radial = Math.hypot((x - 32) / 46, (y - 48) / 34);
    if (radial >= 0.91 && radial <= 0.99) clippedEllipseGray[y * 96 + x] = 50;
  }
}
const clippedEllipse = memory.detectInteriorEllipse(clippedEllipseGray, 96);
assert.equal(clippedEllipse.detected, true);

assert.ok(clippedEllipse.confidence >= 0.55);

// Surface detection must remain stable across several valid ellipse sizes.
for (const [cx, cy, rx, ry] of [
  [44, 44, 28, 24],
  [52, 48, 34, 30],
  [48, 52, 30, 26]
]) {
  const gray = new Float32Array(96 * 96).fill(220);
  for (let y = 0; y < 96; y++) {
    for (let x = 0; x < 96; x++) {
      const radial = Math.hypot((x - cx) / rx, (y - cy) / ry);
      if (radial >= 0.91 && radial <= 0.99) gray[y * 96 + x] = 50;
    }
  }
  const detected = memory.detectInteriorEllipse(gray, 96);
  assert.equal(detected.detected, true);
  assert.ok(detected.confidence >= 0.55);
}





// Saving the same completed result twice (for example, after a repeated
// native-ready callback) must not create duplicate history entries.
const repeatFingerprints = ["0123456789abcdef", "1123456789abcdef", "2123456789abcdef"];
const repeatReading = { reading: "Tek parça deneme falı." };
assert.equal(memory.save(repeatFingerprints, repeatReading, "standard"), true);
assert.equal(memory.save(repeatFingerprints, repeatReading, "standard"), true);

assert.equal(memory.getHistory("standard").length, 1);

// Small image-compression changes should still identify the same saved cup set,
// while unrelated fingerprints must not be treated as a repeat.
const nearRepeatFingerprints = ["0123456789abcdee", "1123456789abcdee", "2123456789abcdee"];
assert.ok(memory.findRepeat(nearRepeatFingerprints));
// Photo selection order must not affect matching of the same saved cup set.
const reorderedNearRepeatFingerprints = [nearRepeatFingerprints[2], nearRepeatFingerprints[0], nearRepeatFingerprints[1]];
assert.ok(memory.findRepeat(reorderedNearRepeatFingerprints));
const unrelatedFingerprints = ["ffffffffffffffff", "eeeeeeeeeeeeeeee", "dddddddddddddddd"];
assert.equal(memory.findRepeat(unrelatedFingerprints), null);
// Two photos or malformed hashes are insufficient to identify a saved cup set.
assert.equal(memory.findRepeat(nearRepeatFingerprints.slice(0, 2)), null);
assert.equal(memory.findRepeat(["not-a-hash", "also-invalid", "still-invalid"]), null);
// A saved set must match all three distinct photos, not reuse one old photo twice.
const onePhotoRepeated = ["0123456789abcdee", "0123456789abcdee", "ffffffffffffffff"];
assert.equal(memory.findRepeat(onePhotoRepeated), null);
// A two-bit compression difference remains inside the documented Hamming threshold.
const twoBitNearRepeat = ["0123456789abcdcc", "1123456789abcdcc", "2123456789abcdcc"];
assert.ok(memory.findRepeat(twoBitNearRepeat));

memoryStore.clear();
assert.equal(typeof memory.analyzeTrainingPhoto, "function");
assert.equal(typeof memory.saveTrainingSample, "function");
assert.equal(typeof memory.updateTrainingSample, "function");
assert.equal(typeof memory.validateTrainingSet, "function");
assert.ok(Array.isArray(memory.getTrainingStats().classDetails));
assert.equal(typeof memory.getTrainingStats, "function");
assert.equal(typeof memory.validateTrainingSet, "function");
const testFeatures = {
  shapeGrid: Array(64).fill(1 / 64),
  radialProfile: Array(12).fill(1 / 12),
  radialDistanceProfile: Array(8).fill(1 / 8),
  contourProfile: Array(12).fill(0.5)
};
const untrustedTraining = memory.saveTrainingSample("kus", testFeatures, {
  surface: "cup", source: "drawing", cupId: "test-cup",
  imageId: "drawing-1", zone: "upper", labelStatus: "user_labeled"
});
assert.equal(untrustedTraining.ok, false);
assert.match(untrustedTraining.reason, /gerçek fincan\/tabak fotoğrafları/);
const oneClassTraining = memory.saveTrainingSample("kus", testFeatures, {
  surface: "cup", source: "real-photo", cupId: "test-cup-1",
  imageId: "0123456789abcdef", zone: "upper", labelStatus: "user_labeled", annotator: "user"
});
assert.equal(oneClassTraining.ok, true);
assert.equal(memory.getTrainingStats().total, 1);
assert.equal(memory.getTrainingStats().recognitionReady, false);
const storedBeforeEdit = memory.getTrainingSamples()[0];
const correctedTraining = memory.updateTrainingSample(storedBeforeEdit.id, "kus", "middle");
assert.equal(correctedTraining.ok, true);
assert.equal(memory.getTrainingSamples()[0].zone, "middle");
assert.equal(memory.updateTrainingSample(storedBeforeEdit.id, "olmayan-sembol", "middle").ok, false);
assert.equal(memory.updateTrainingSample(storedBeforeEdit.id, "kus", "edge").ok, false);
assert.equal(memory.classifyShape(testFeatures, "cup").accepted, false);
assert.equal(memory.classifyShape(testFeatures, "cup").reason, "insufficient-classes");
const emptyValidation = memory.validateTrainingSet();
assert.equal(emptyValidation.tested, 0);
assert.equal(emptyValidation.totalSamples, 1);
assert.equal(emptyValidation.accuracy, 0);
assert.equal(emptyValidation.coverage, 0);
const trainingBackup = memory.exportTrainingSamples();
const parsedTrainingBackup = JSON.parse(trainingBackup);
assert.equal(parsedTrainingBackup.format, "yapaycin-symbol-training");
assert.equal(parsedTrainingBackup.version, 4);
assert.equal(parsedTrainingBackup.samples.length, 1);
const duplicateRestore = memory.importTrainingSamples(trainingBackup);
assert.equal(duplicateRestore.ok, true);
assert.equal(duplicateRestore.added, 0);
assert.equal(duplicateRestore.skipped, 1);
assert.equal(memory.getTrainingStats().total, 1);
assert.equal(memory.importTrainingSamples("{bad json").ok, false);
assert.equal(memory.importTrainingSamples("x".repeat(2000001)).ok, false);

assert.equal(trainingBackup.includes("data:image/"), false);
assert.equal(parsedTrainingBackup.samples[0].source, "real-photo");
assert.equal(parsedTrainingBackup.samples[0].labelStatus, "user_labeled");

// Y182: a fresh device can restore a current backup without losing its trusted label.
memoryStore.clear();
const freshRestore = memory.importTrainingSamples(trainingBackup);
assert.equal(freshRestore.ok, true);
assert.equal(freshRestore.added, 1);
assert.equal(memory.getTrainingStats().eligibleTotal, 0);
assert.equal(memory.getTrainingStats().pendingReview, 1);
assert.equal(memory.getTrainingSamples()[0].source, "legacy-unknown");
assert.equal(memory.getTrainingSamples()[0].labelStatus, "pending_review");
assert.equal(memory.saveTrainingSample("kus", testFeatures, {
  surface: "cup", source: "real-photo", cupId: "test-cup-invalid",
  imageId: "not-a-fingerprint", zone: "upper",
  labelStatus: "user_labeled", annotator: "user"
}).ok, false);

// A hand-edited v4 backup cannot promote a non-fingerprint image ID to
// trusted training data; it is retained only for manual review.
memoryStore.clear();
const forgedIdentityBackup = JSON.parse(trainingBackup);
forgedIdentityBackup.samples[0].imageId = "not-a-fingerprint";
const forgedIdentityRestore = memory.importTrainingSamples(JSON.stringify(forgedIdentityBackup));
assert.equal(forgedIdentityRestore.ok, true);
assert.equal(memory.getTrainingStats().eligibleTotal, 0);
assert.equal(memory.getTrainingStats().pendingReview, 1);
assert.equal(memory.getTrainingSamples()[0].source, "legacy-unknown");
assert.equal(memory.getTrainingSamples()[0].labelStatus, "pending_review");

// A fully forged but syntactically valid backup identity must still stay quarantined.
// Backup metadata alone can never establish that a photo was captured and labeled here.
memoryStore.clear();
const forgedValidMetadataBackup = JSON.parse(trainingBackup);
Object.assign(forgedValidMetadataBackup.samples[0], {
  source: "real-photo",
  labelStatus: "user_labeled",
  cupId: "forged-cup-group",
  imageId: "abcdef0123456789",
  zone: "upper",
  annotator: "user"
});
const forgedValidMetadataRestore = memory.importTrainingSamples(JSON.stringify(forgedValidMetadataBackup));
assert.equal(forgedValidMetadataRestore.ok, true);
assert.equal(forgedValidMetadataRestore.added, 1);
assert.equal(memory.getTrainingStats().eligibleTotal, 0);
assert.equal(memory.getTrainingStats().pendingReview, 1);
assert.equal(memory.getTrainingSamples()[0].source, "legacy-unknown");
assert.equal(memory.getTrainingSamples()[0].labelStatus, "pending_review");
assert.equal(memory.updateTrainingSample(memory.getTrainingSamples()[0].id, "kus", "middle").ok, false);
// Reading the quarantined record must not erase its import fingerprint or make
// a second restore create another copy.
memory.getTrainingSamples();
const forgedRepeatRestore = memory.importTrainingSamples(JSON.stringify(forgedValidMetadataBackup));
assert.equal(forgedRepeatRestore.ok, true);
assert.equal(forgedRepeatRestore.added, 0);
assert.equal(forgedRepeatRestore.skipped, 1);
assert.equal(memory.getTrainingStats().pendingReview, 1);

// Directly edited local storage must not promote a malformed photo fingerprint.
memoryStore.clear();
localStorage.setItem("yapaycin_real_telve_training_v1", JSON.stringify([{
  id: "tampered-local-row", schemaVersion: 2, symbolKey: "kus", surface: "cup",
  source: "real-photo", labelStatus: "user_labeled", cupId: "forged-local-cup",
  imageId: "not-a-fingerprint", zone: "upper", annotator: "user", features: testFeatures
}]));
const tamperedLocalRows = memory.getTrainingSamples();
assert.equal(tamperedLocalRows.length, 1);
assert.equal(tamperedLocalRows[0].source, "legacy-unknown");
assert.equal(tamperedLocalRows[0].labelStatus, "pending_review");
assert.equal(memory.getTrainingStats().eligibleTotal, 0);
assert.equal(memory.getTrainingStats().pendingReview, 1);

// Legacy backup formats are restored for review, never silently trusted for recognition.
// Isolate this scenario from the distinct forged-identity import above.
memoryStore.clear();
const legacyBackup = JSON.stringify({ ...parsedTrainingBackup, version: 3 });
const legacyRestore = memory.importTrainingSamples(legacyBackup);
assert.equal(legacyRestore.ok, true);
assert.equal(legacyRestore.added, 1);
assert.equal(legacyRestore.skipped, 0);
assert.equal(memory.getTrainingStats().eligibleTotal, 0);
assert.equal(memory.getTrainingStats().pendingReview, 1);
assert.equal(memory.getTrainingSamples().filter(sample => sample.source === "legacy-unknown" && sample.labelStatus === "pending_review").length, 1);

// Y188: cross-validation must not treat several photos of one cup as
// independent evidence for a held-out cup group.
memoryStore.clear();
function validationFeatures(seed) {
  return {
    shapeGrid: Array.from({ length: 64 }, (_, i) => ((i * 7 + seed * 11) % 23 + 1) / 100),
    radialProfile: Array.from({ length: 12 }, (_, i) => ((i * 3 + seed * 5) % 11 + 1) / 20),
    radialDistanceProfile: Array.from({ length: 8 }, (_, i) => ((i * 5 + seed * 3) % 13 + 1) / 20),
    contourProfile: Array.from({ length: 12 }, (_, i) => ((i * 11 + seed * 7) % 17 + 1) / 20)
  };
}
let validationSampleIndex = 0;
for (const symbol of ["kus", "kalp"]) {
  for (const zone of ["upper", "middle", "lower"]) {
    validationSampleIndex++;
    const saved = memory.saveTrainingSample(symbol, validationFeatures(validationSampleIndex), {
      surface: "cup", source: "real-photo", cupId: "cup-group-A",
      imageId: (validationSampleIndex + 100).toString(16).padStart(16, "0"), zone,
      labelStatus: "user_labeled", annotator: "user"
    });
    assert.equal(saved.ok, true);
  }
  const heldOut = memory.saveTrainingSample(symbol, validationFeatures(validationSampleIndex + 10), {
    surface: "cup", source: "real-photo", cupId: "cup-group-B",
    imageId: (validationSampleIndex + 200).toString(16).padStart(16, "0"), zone: "upper",
    labelStatus: "user_labeled", annotator: "user"
  });
  assert.equal(heldOut.ok, true);
}
const independentValidation = memory.validateTrainingSet();
assert.equal(independentValidation.totalSamples, 8);
assert.equal(independentValidation.tested, 0);
assert.equal(independentValidation.notEvaluable, 8);
assert.equal(independentValidation.minimumTrainingCupGroupsPerClass, 3);
assert.equal(independentValidation.accuracy, 0);
assert.equal(independentValidation.coverage, 0);

// Y189: saucer marks must never satisfy the minimum two-zone cup evidence.
// A detailed plate cannot turn a single cup mark into a full cup reading.
const plateCannotCompleteCupReading = engine.compose([
  { surface: "cup", shape: "elongated", zone: "upper", confidence: 0.91, sourceIndex: 20 },
  { surface: "saucer", shape: "rounded", zone: "center", confidence: 0.98, sourceIndex: 21 },
  { surface: "saucer", shape: "looped", zone: "edge", confidence: 0.97, sourceIndex: 22 }
]);
assert.equal(plateCannotCompleteCupReading.ok, false);
assert.equal(plateCannotCompleteCupReading.reason, "insufficient-visual-evidence");
assert.equal(plateCannotCompleteCupReading.evidenceCount, 3);
assert.equal(plateCannotCompleteCupReading.distinctCupZones, 1);

// Y190: local readings are rendered as one continuous paragraph, never section blocks.
const oneParagraph = engine.compose([
  { surface: "cup", shape: "looped", zone: "lower", confidence: 0.92, sourceIndex: 30 },
  { surface: "cup", shape: "branched", zone: "middle", confidence: 0.88, sourceIndex: 31 },
  { surface: "cup", shape: "elongated", zone: "upper", confidence: 0.91, sourceIndex: 32 }
]);
assert.equal(oneParagraph.ok, true);
assert.equal(oneParagraph.reading.includes("\\n"), false);
assert.equal(oneParagraph.reading.includes("\\n\\n"), false);


// Y191: all 54 household-object symbols must have object-specific visual cues.
// The first 40 are audited here; the 14 previously completed appliances remain included
// as regression guards and are not rewritten by this change.
const householdVisualKeys = ["koltuk","sandalye","masa","sehpa","dolap","cekmece","raf","kitaplik","ayna","cerceve","vazo","abajur","avize","perde","pencere","kapi_kolu","kilit","anahtarlik","tabak","kase","fincan","caydanlik","demlik","kasik","catal","bicak","tepsi","sise","kavanoz","bardak","surahi","samdan","mum","hali","kilim","yastik","yatak","besik","merdiven_korkulugu","duvar_saati","telefon","radyo","televizyon","hoparlor","fotograf_makinesi","valiz","canta","semsiye","sepet","camasir_makinesi","buzdolabi","firin","utu","vantilator"];
const householdDictionary = new Map(memory.getFortuneDictionary().map(item => [item.key, item]));
const householdFingerprints = new Set();
assert.equal(householdVisualKeys.length, 54);
for (const key of householdVisualKeys) {
  const symbol = householdDictionary.get(key);
  assert.ok(symbol, `Missing household symbol: ${key}`);
  assert.equal(symbol.shapeHints.length, 3, `${key} must have three visual cues`);
  assert.ok(symbol.shapeHints.every(hint => typeof hint === "string" && hint.length >= 18),
    `${key} has an incomplete visual cue`);
  assert.ok(!symbol.shapeHints.some(hint =>
    /dörtgen gövde, tutamak, ayak veya belirgin dış kontur|dış konturunda .* biçimini ayırt ettiren|siluetinin farklı açıdan görünen ana parçaları/i.test(hint)),
    `${key} still uses a generic household-object description`);
  const fingerprint = symbol.shapeHints.join("|");
  assert.ok(!householdFingerprints.has(fingerprint), `${key} duplicates another household visual description`);
  householdFingerprints.add(fingerprint);
}


// Y192: all 25 architectural and historical structures must have distinctive visual cues.
const architectureVisualKeys = ["apartman","kosk","saray","sato","kilise","kule","minare","kopru_kemeri","kemerli_kapi","kemerli_pencere","cit","duvar","sur","hisar","burc","kapi_esigi","avlu","teras","balkon","cardak","kamelya","kulube","baraka","degirmen","su_kulesi"];
const architectureDictionary = new Map(memory.getFortuneDictionary().map(item => [item.key, item]));
const architectureFingerprints = new Set();
assert.equal(architectureVisualKeys.length, 25);
for (const key of architectureVisualKeys) {
  const symbol = architectureDictionary.get(key);
  assert.ok(symbol, `Missing architectural symbol: ${key}`);
  assert.equal(symbol.shapeHints.length, 3, `${key} must have three visual cues`);
  assert.ok(symbol.shapeHints.every(hint => typeof hint === "string" && hint.length >= 18),
    `${key} has an incomplete visual cue`);
  assert.ok(!symbol.shapeHints.some(hint =>
    /çatı, kemer, sütun, kule veya cephe çizgileri|dış konturunda .* biçimini ayırt ettiren|siluetinin farklı açıdan görünen ana parçaları/i.test(hint)),
    `${key} still uses a generic architectural description`);
  const fingerprint = symbol.shapeHints.join("|");
  assert.ok(!architectureFingerprints.has(fingerprint), `${key} duplicates another architectural visual description`);
  architectureFingerprints.add(fingerprint);
}


// Y193: all eight human and personal symbols must have anatomically distinct visual cues.
const humanVisualKeys = ["insan","goz","tac","bebek","el","yuz","yurek","kalp"];
const humanDictionary = new Map(memory.getFortuneDictionary().map(item => [item.key, item]));
const humanFingerprints = new Set();
assert.equal(humanVisualKeys.length, 8);
for (const key of humanVisualKeys) {
  const symbol = humanDictionary.get(key);
  assert.ok(symbol, `Missing human/personal symbol: ${key}`);
  assert.equal(symbol.shapeHints.length, 3, `${key} must have three visual cues`);
  assert.ok(symbol.shapeHints.every(hint => typeof hint === "string" && hint.length >= 18),
    `${key} has an incomplete visual cue`);
  assert.ok(!symbol.shapeHints.some(hint =>
    /baş ve gövde ayrımı|iki kol ve iki bacak benzeri uzantı|dik insan silueti|küçük yuvarlak baş|küçük gövde|kısa uzantılar|avuç benzeri geniş bölüm|parmak gibi ince uzantılar|yüz ovali|göz ve ağız boşlukları/i.test(hint)),
    `${key} still uses a generic human/personal description`);
  const fingerprint = symbol.shapeHints.join("|");
  assert.ok(!humanFingerprints.has(fingerprint), `${key} duplicates another human/personal visual description`);
  humanFingerprints.add(fingerprint);
}

// Keep the human/personal visual audit anchored to the latest source revision.

// Y193 audit remains part of the same tested engine revision.


// Y194: residual animal, bird and citrus-tree symbols retain distinctive visual details.
const residualVisualKeys = ["kus","yilan","kopek","at","leopar","limon_agaci"];
const residualDictionary = new Map(memory.getFortuneDictionary().map(item => [item.key, item]));
const residualFingerprints = new Set();
assert.equal(residualVisualKeys.length, 6);
for (const key of residualVisualKeys) {
  const symbol = residualDictionary.get(key);
  assert.ok(symbol, `Missing residual visual symbol: ${key}`);
  assert.equal(symbol.shapeHints.length, 3, `${key} must have three visual cues`);
  assert.ok(symbol.shapeHints.every(hint => typeof hint === "string" && hint.length >= 28),
    `${key} has an incomplete visual cue`);
  const fingerprint = symbol.shapeHints.join("|");
  assert.ok(!residualFingerprints.has(fingerprint), `${key} duplicates another residual visual description`);
  residualFingerprints.add(fingerprint);
}


// Y195: every previously incomplete core symbol now has three distinctive visual cues.
const completedCoreVisualKeys = ["yildiz","merdiven","daginik_noktalar","gunes","bulut","nal","mercek","daginik_cizgiler","daginik_kume"];
const completedCoreDictionary = new Map(memory.getFortuneDictionary().map(item => [item.key, item]));
const completedCoreFingerprints = new Set();
assert.equal(completedCoreVisualKeys.length, 9);
for (const key of completedCoreVisualKeys) {
  const symbol = completedCoreDictionary.get(key);
  assert.ok(symbol, `Missing core visual symbol: ${key}`);
  assert.equal(symbol.shapeHints.length, 3, `${key} must have three visual cues`);
  assert.ok(symbol.shapeHints.every(hint => typeof hint === "string" && hint.length >= 35),
    `${key} has an incomplete visual cue`);
  assert.ok(symbol.shapeHints.every(hint => !/^(uzun devam eden iz|iki kenarı belirgin şerit|kıvrımlı dar bağlantı|merkezden yayılan sivri kollar|çok köşeli yıldız silueti|birbirine paralel iki kenar|tekrarlanan basamak çizgileri)$/i.test(hint)),
    `${key} still uses a generic visual cue`);
  const fingerprint = symbol.shapeHints.join("|");
  assert.ok(!completedCoreFingerprints.has(fingerprint), `${key} duplicates another core visual description`);
  completedCoreFingerprints.add(fingerprint);
}


// Y197: fourteen common symbols use three detailed, object-specific visual cues.
const refinedCoreVisualKeys = ["yol","anahtar","yuzuk","ev","dag","cicek","gemi","saat","ay","yildirim","kopru","kapi","makas","kelebek"];
const refinedCoreDictionary = new Map(memory.getFortuneDictionary().map(item => [item.key, item]));
const refinedCoreFingerprints = new Set();
assert.equal(refinedCoreVisualKeys.length, 14);
for (const key of refinedCoreVisualKeys) {
  const symbol = refinedCoreDictionary.get(key);
  assert.ok(symbol, `Missing refined core symbol: ${key}`);
  assert.equal(symbol.shapeHints.length, 3, `${key} must have three visual cues`);
  assert.ok(symbol.shapeHints.every(hint => typeof hint === "string" && hint.length >= 55),
    `${key} has an incomplete visual cue`);
  const fingerprint = symbol.shapeHints.join("|");
  assert.ok(!refinedCoreFingerprints.has(fingerprint), `${key} duplicates another refined core description`);
  refinedCoreFingerprints.add(fingerprint);
}


 // Y198: unknown photo surface labels must never silently become cup evidence.
 const unknownSurfaceType = engine.extractEvidence([
   {
     surfaceDetected: true,
     surfaceConfidence: 0.96,
     surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
     marks: [{ label: "Uzun-ince telve alanı", confidence: 0.94, x: 500, y: 180 }]
   },
   {
     surfaceDetected: true,
     surfaceConfidence: 0.96,
     surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
     marks: [{ label: "Yuvarlağa yakın telve alanı", confidence: 0.94, x: 500, y: 500 }]
   }
 ], ["cup", "bowl"]);
 assert.equal(unknownSurfaceType.evidence.length, 1);
 assert.equal(unknownSurfaceType.evidence[0].surface, "cup");
 assert.equal(unknownSurfaceType.skippedUnknownSurface, 1);

 // An omitted photo type keeps the legacy cup default, while explicit saucer
 // labels remain valid and use plate-relative center/edge zones.
 const defaultAndSaucerTypes = engine.extractEvidence([
   {
     surfaceDetected: true,
     surfaceConfidence: 0.96,
     surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
     marks: [{ label: "Uzun-ince telve alanı", confidence: 0.94, x: 500, y: 500 }]
   },
   {
     surfaceDetected: true,
     surfaceConfidence: 0.96,
     surfaceGeometry: { centerX: 48, centerY: 48, radiusX: 30, radiusY: 30 },
     marks: [{ label: "Yuvarlağa yakın telve alanı", confidence: 0.94, x: 500, y: 180 }]
   }
 ], ["saucer"]);
 assert.equal(defaultAndSaucerTypes.evidence.length, 2);
 assert.equal(defaultAndSaucerTypes.evidence[0].surface, "saucer");
 assert.equal(defaultAndSaucerTypes.evidence[0].zone, "center");
 assert.equal(defaultAndSaucerTypes.evidence[1].surface, "cup");
 assert.equal(defaultAndSaucerTypes.evidence[1].zone, "upper");


// Y198: fallback readings should feel like a continuous, personal story rather
// than a short generic list of fortune-symbol labels.
const sampleLongReading = memory.composeGeometricFallback("", ["sample-cup-fingerprint"]);
assert.ok(sampleLongReading.split(/\s+/).length >= 160,
  "Standard fallback reading should be meaningfully longer and more detailed.");
assert.match(sampleLongReading, /Gönül tarafında|Maddi konularda|İş ve günlük sorumluluklar tarafında|Yakın çevrende/);
assert.match(sampleLongReading, /haber|konuşma|gelişme/i);
assert.doesNotMatch(sampleLongReading, /kuş sembolü|ev sembolü/i);
