"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
require("../secret-seal-engine.js");

const engine = globalThis.YaPaYCiNSecretSeal;
const base = {
  name: "Mehmet Şavk",
  gender: "Erkek",
  birth: "1983-05-18",
  number: "9",
  color: "Turuncu"
};
const seals = ["Kıvılcım", "Ayna", "Ses", "Temel", "Eşik", "Ocak", "Derinlik", "Denge", "Tamamlanış", "Sezgi", "Mimar", "Şefkat"];

test("Sır Mührü tek cihaz içi motorla kişisel, bağlı ve akıcı bir anlatı üretir", () => {
  const result = engine.analyze(base);
  assert.ok(seals.includes(result.sealName));
  assert.equal(result.reading.split("\n\n").length, 7);
  assert.match(result.reading, /Mehmet/);
  assert.match(result.reading, /Doğum tarihinin kişisel hikâyendeki sembolik teması başlangıç ve bağımsızlık\./);
  assert.doesNotMatch(result.reading, /18 Mayıs 1983|1983-05-18|\\b\\d{1,2} [A-ZÇĞİÖŞÜa-zçğıöşü]+ 19\\d{2}\\b/);
  assert.match(result.reading, /9 sayısı/);
  assert.match(result.reading, /turuncu rengi/);
  assert.ok(result.reading.includes(result.sealName + " mührü:"));
  assert.ok(result.closing.length > 25);
  assert.ok(result.reading.length > 1000);
});

test("aynı kişisel girdiler aynı sonucu verir; her girdi yorumun ilgili kısmına yansır", () => {
  const first = engine.analyze(base);
  assert.deepEqual(engine.analyze(base), first);
  assert.notEqual(engine.analyze({...base, name: "Ayşe Demir"}).reading, first.reading);
  assert.notEqual(engine.analyze({...base, birth: "1984-05-18"}).reading, first.reading);
  assert.notEqual(engine.analyze({...base, number: "8"}).reading, first.reading);
  assert.notEqual(engine.analyze({...base, color: "Mor"}).reading, first.reading);
});

test("on iki mühür de ayrı ad, karakter, gölge, tavsiye ve kapanış taşır", () => {
  const found = new Map();
  for (let i = 0; i < 1200; i++) {
    const input = {...base, name: "Kişi" + i, number: String(i % 100), color: ["Mor", "Mavi", "Turuncu", "Yeşil"][i % 4]};
    const result = engine.analyze(input);
    found.set(result.sealName, result);
  }
  assert.deepEqual([...found.keys()].sort(), [...seals].sort());
  for (const result of found.values()) {
    assert.ok(result.reading.includes(result.sealName + " mührü:"));
    assert.ok(result.closing.length > 25);
  }
});

test("sıfır sayısı ve Türkçe renk adları geçerli özel yorum üretir", () => {
  const zero = engine.analyze({...base, number: "0", color: "Açık Mavi"});
  assert.match(zero.reading, /Seçtiğin 0 sayısı/);
  assert.match(zero.reading, /açık mavi rengi/);
  const fuchsia = engine.analyze({...base, color: "Fuşya"});
  assert.match(fuchsia.reading, /fuşya rengi/);
});

test("geçersiz tarih, sayı, renk ve eksik ad güvenli biçimde reddedilir", () => {
  assert.throws(() => engine.analyze({...base, name: "   "}), /Adını yazmalısın/);
  assert.throws(() => engine.analyze({...base, birth: "1983-02-29"}), /Geçerli bir doğum tarihi/);
  assert.throws(() => engine.analyze({...base, number: "1.5"}), /sayıyı rakamla yaz/);
  assert.throws(() => engine.analyze({...base, color: "Neon"}), /Listeden bir renk seç/);
});
