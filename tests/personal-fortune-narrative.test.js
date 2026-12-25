"use strict";
const assert = require("node:assert/strict");
globalThis.window = globalThis;
globalThis.localStorage = {
  getItem() { return null; },
  setItem() {},
  removeItem() {}
};
require("../fortune-memory.js");

const expand = globalThis.YaPaYCiNFalMemory.expandPersonalGeometryReading;
assert.equal(typeof expand, "function");

const localGeometry = [
  "Geride kalan dönemin ana teması, bağ ve devamlılık. Fincanın dip bölümünde seçilen iz, süren bir bağın güçlenmesi ya da verilen bir sözün yeniden gündeme gelmesi temasını çağrıştırıyor.",
  "Şu sıralar öne çıkan konu, ilerleme ve iletişim. Fincanın orta bölümünde seçilen iz, bir konunun adım adım ilerlemesi ve haberleşmenin yeniden hareketlenmesi temasını çağrıştırıyor.",
  "Yakın vadeye dair geleneksel yorum, yeni başlangıç yönünde. Fincanın üst bölümünde seçilen iz, yeni bir başlangıç ve fırsat kapısı temasını çağrıştırıyor.",
  "Maddi konularda tamamlanma teması öne çıkıyor. Fincanın orta bölümünde seçilen iz, bekleyen bir işin sonuçlanması temasını çağrıştırıyor.",
  "Gönül tarafında yakınlaşma çağrışımı var.",
  "Yakın dönemin kapanış teması tabakta görülen ferahlama çağrışımı. Tabakta merkezindeki seçilen iz, yüklerin hafiflemesi temasını çağrıştırıyor."
].join(" ");

const result = { sections: { localGeometry } };
const first = expand(result, "photo-set-alpha");
const second = expand(result, "photo-set-beta");

assert.ok(!first.startsWith("Fincanın dibinde biriken telve"), "The personal reading must not reuse the same fixed opening");
assert.ok(first.length > 500, "The personal reading should remain a connected, detailed narrative");
assert.ok(first.includes("Gönül tarafında"));
assert.ok(first.includes("İş hayatında") || first.includes("Günlük sorumluluklarında") || first.includes("İş ve düzen tarafında"));
assert.ok(!first.includes("hareketi beliriyor"));
assert.ok(!first.includes("Fincanda fincanın"));
assert.notEqual(first, second, "Different photo fingerprints should select different natural narrative variants");
console.log("Personal fortune narrative regression tests passed.");
