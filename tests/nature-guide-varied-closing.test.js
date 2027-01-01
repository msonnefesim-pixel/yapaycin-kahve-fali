import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const nature = fs.readFileSync(new URL("../nature-room.html", import.meta.url), "utf8");
const sw = fs.readFileSync(new URL("../sw.js", import.meta.url), "utf8");

test("Doğanın Rehberi kapanışı seçilen son kartın önerisini kullanır", () => {
  assert.ok(nature.includes("selected[2][4]"));
  assert.ok(nature.includes("Son kartın sana bıraktığı kişisel öneri: "));
  assert.ok(!nature.includes("Sadece bu ay kontrol edebileceğin tek bir adımı seç ve ona odaklan."));
  assert.ok(nature.includes("D008"));
});

test("Doğanın Rehberi yeni sürümü servis çalışanı önbelleğine alınır", () => {
  assert.ok(sw.includes("./nature-room.html?v=D008"));
  assert.ok(sw.includes("yapaycin-web-v224"));
});
