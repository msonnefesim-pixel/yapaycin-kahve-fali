"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

test("fortune generation is local-only and the Worker exposes quota endpoints only", () => {
  const worker = read("backend/worker.js");
  const html = read("index.html");
  assert.doesNotMatch(worker, /GEMINI_API_KEY|generativelanguage\.googleapis\.com|askGemini|generateContent|imageParts/);
  assert.doesNotMatch(worker, /url\.pathname === "\/jobs"[^\n]*POST/);
  assert.match(worker, /url\.pathname === "\/quota\/check"/);
  assert.match(worker, /url\.pathname === "\/quota\/reserve"/);
  assert.match(worker, /url\.pathname === "\/quota\/release"/);
  assert.match(worker, /Fal üretimi yalnızca uygulamanın cihaz içi motorunda yapılır/);
  assert.match(html, /YaPaYCiNFalMemory\.makeOfflineReading\(files,fingerprints,photoTypes\)/);
  assert.match(html, /YaPaYCiNFalMemory\.makePersonalOfflineReading\(personalFiles,personalFingerprints,personalPhotoTypes\)/);
  // Quota endpoints are enforced by the Worker; the HTML fortune flow is local.
  assert.ok(worker.includes('url.pathname === "/quota/check"'));
  assert.ok(worker.includes('url.pathname === "/quota/reserve"'));
  assert.ok(worker.includes('url.pathname === "/quota/release"'));
  const personalStart = html.indexOf("personalRead.onclick=async()=>{");
  const personalEnd = html.indexOf("if('serviceWorker'in navigator)", personalStart);
  const personalHandler = html.slice(personalStart, personalEnd);
  assert.doesNotMatch(personalHandler, /reserveDailyQuota|releaseDailyQuota|DAILY_QUOTA_MESSAGE/);
  assert.match(personalHandler, /makePersonalOfflineReading/);
  assert.doesNotMatch(html, /WORKER_URL|pollPersistentJob|pollPersonalJob|onNativeFortuneReady|onNativeJobState|startFortuneJob|startPersonalFortuneJob|\/jobs\//);
});

test("Android bridge retains device identity and sharing but cannot enqueue remote fortune jobs", () => {
  const activity = read("app/src/main/java/com/yapaycin/kahvefali/MainActivity.kt");
  const legacyWorker = read("app/src/main/java/com/yapaycin/kahvefali/FortuneJobWorker.kt");
  assert.match(activity, /fun getDeviceId\(\)/);
  assert.match(activity, /fun shareFortuneCard\(/);
  // WorkManager schedules only a local notification for a reading already generated on-device.
  assert.match(activity, /fun schedulePersonalFortune\(payload: String\): Boolean/);
  assert.match(activity, /OneTimeWorkRequestBuilder<PersonalFortuneNotificationWorker>/);
  assert.doesNotMatch(activity, /startFortuneJob|startPersonalFortuneJob|enqueueFortuneJob|deliverSavedFortune|deliverActiveJob|ackFortune|jobs\//);
  assert.doesNotMatch(activity, /HttpURLConnection|generativelanguage|workers\.dev|URL\(/);
  assert.doesNotMatch(legacyWorker, /HttpURLConnection|generativelanguage|workers\.dev|URL\(/);
  assert.match(legacyWorker, /return Result\.failure\(\)/);
});

test("quota Durable Object keeps its existing class name and namespace migration", () => {
  const worker = read("backend/worker.js");
  const wrangler = read("wrangler.toml");
  assert.match(worker, /export class FortuneJob/);
  assert.match(worker, /async alarm\(\)/);
  assert.match(worker, /delete job\.images/);
  assert.match(worker, /used:" \+ data\.deviceHash/);
  assert.match(wrangler, /name = "FORTUNE_JOBS"/);
  assert.match(wrangler, /class_name = "FortuneJob"/);
  assert.match(wrangler, /tag = "v1"/);
});


test("Doğa Rehberi kapanışı seçilen kartlara göre değişir ve yeni önbellek sürümü kullanılır", () => {
  const nature = read("nature-room.html");
  const worker = read("sw.js");
  assert.match(nature, /<span class="version">D006<\/span>/);
  assert.match(nature, /selected\.map\(c=>c\[2\]\)/);
  assert.match(nature, /Son kartın önerisi: Sadece bu ay kontrol edebileceğin tek bir adımı seç ve ona odaklan\./);
  assert.doesNotMatch(nature, /Kartların ortak çağrısı, acele etmeden netleşmen/);
  assert.match(worker, /yapaycin-web-v219/);
  assert.match(worker, /nature-room\.html\?v=D006/);
});


test("Doğa Rehberi ortak dayanıklılık temasını yalnızca üç kartta da varsa ekler", () => {
  const nature = read("nature-room.html");
  assert.match(nature, /selected\.every\(c=>resilienceWords\.test/);
  assert.match(nature, /Bu üçlü, sabır ve sadeleşmeyi aynı eksende buluşturuyor\./);
  assert.doesNotMatch(nature, /Son kartın önerisi: "\+lastGuidance/);
});


test("Fal geçmişi Türkçe yerel tarihleri doğru çözer ve Tarot açılım sayısını kaydeder", () => {
  const html = read("index.html");
  const tarot = read("tarot-room.html");
  const worker = read("sw.js");
  assert.ok(html.includes("function parseHistoryDate(value)"));
  assert.ok(html.includes("parsed?"));
  assert.ok(!html.includes("new Date(item.date).toLocaleString"));
  assert.ok(html.includes("Tarot Açılımı · "));
  assert.ok(tarot.includes("createdAt:now.toISOString()"));
  assert.ok(tarot.includes('date:now.toLocaleString("tr-TR")'));
  assert.ok(worker.includes("yapaycin-web-v219"));
  assert.ok(worker.includes("tarot-room.html?v=Y221"));
});
