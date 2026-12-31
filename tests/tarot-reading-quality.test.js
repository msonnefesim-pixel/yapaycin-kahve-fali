"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
require("../tarot-engine.js");

const tarot = globalThis.YaPaYCiNTarot;
const card = name => tarot.cards.find(item => item.name === name);

test("three-card Tarot reading tells a concise connected story without repeated explanations", () => {
  const spread = [
    { card: card("Ermiş"), orientation: "upright" },
    { card: card("Değnekler İki"), orientation: "reversed" },
    { card: card("Kılıçlar Şövalye"), orientation: "reversed" }
  ];
  const reading = tarot.reading(spread, "genel yaşam");

  assert.match(reading, /Geçmişte Ermiş \(düz\)/);
  assert.match(reading, /Bugün Değnek İkilisi \(ters\)/);
  assert.match(reading, /Yakın olasılıkta Kılıç Şövalyesi \(ters\)/);
  assert.equal((reading.match(/Kendi sesini duymak için yalnızlığa ihtiyaç/g) || []).length, 0);
  assert.equal((reading.match(/Günlük yaşamında motivasyonunu yükselten/g) || []).length, 1);
  assert.doesNotMatch(reading, /Bugünkü meselenin altında duran ihtiyaç/);
  assert.doesNotMatch(reading, /Bu kart, önceki mesajın üzerine yeni bir ayrıntı ekliyor/);
  assert.doesNotMatch(reading, /Büyük ve Küçük Arkana birlikte yer alıyor/);
  assert.match(reading, /Önce bugünkü ihtiyacını netleştir, ardından sakin ve tutarlı bir adım seç/);
});

test("five-card Tarot reading connects root cause, past influence, present, advice and likely direction", () => {
  const spread = [
    { card: card("Ermiş"), orientation: "upright" },
    { card: card("Değnekler İki"), orientation: "reversed" },
    { card: card("Kılıçlar Şövalye"), orientation: "reversed" },
    { card: card("Güneş"), orientation: "upright" },
    { card: card("Dünya"), orientation: "upright" }
  ];
  const reading = tarot.reading(spread, "genel yaşam");

  for (const label of ["Kök neden:", "Geçmiş etkisi:", "Şimdiki durum:", "Öneri:", "Olası yön:"]) {
    assert.ok(reading.includes(label), "missing position: " + label);
  }
  for (const name of ["Ermiş", "Değnek İkilisi", "Kılıç Şövalyesi", "Güneş", "Dünya"]) {
    assert.ok(reading.includes(name), "missing card: " + name);
  }
  assert.match(reading, /İlk kartın .* teması, geçmiş etkisi kartında bugüne taşınan deneyimle birleşiyor/);
  assert.match(reading, /öneri kartı bu tabloyu değiştirebilecek en yararlı adımı işaret ediyor/);
  assert.doesNotMatch(reading, /Açılımın ilk katmanında|Bu çizgide|Bir sonraki halkada/);
  assert.doesNotMatch(reading, /Bu kart, önceki mesajın üzerine yeni bir ayrıntı ekliyor/);
});

test("seven-card Tarot reading tells a deeper connected story and links the outcome to its opening theme", () => {
  const spread = [
    { card: card("İmparator"), orientation: "upright" },
    { card: card("Ermiş"), orientation: "upright" },
    { card: card("Ay"), orientation: "reversed" },
    { card: card("Kule"), orientation: "upright" },
    { card: card("Kupalar On"), orientation: "upright" },
    { card: card("Denge"), orientation: "upright" },
    { card: card("Dünya"), orientation: "upright" }
  ];
  const reading = tarot.reading(spread, "genel yaşam");

  for (const label of ["Temel enerji:", "Geçmiş:", "Bilinçaltı etki:", "Engel:", "Dış etki:", "Öneri:", "Olası sonuç:"]) {
    assert.ok(reading.includes(label), "missing position: " + label);
  }
  for (const name of ["İmparator", "Ermiş", "Ay", "Kule", "Kupa Onlusu", "Denge", "Dünya"]) {
    assert.ok(reading.includes(name), "missing card: " + name);
  }
  assert.match(reading, /Temel enerji kartı açılımın ana temasını kuruyor/);
  assert.match(reading, /Olası sonuç kartı, ilk kartta açılan temanın bu adımlarla hangi yöne dönüşebileceğini gösteriyor/);
  assert.doesNotMatch(reading, /Bu kart, önceki mesajın üzerine yeni bir ayrıntı ekliyor/);
});

test("Tarot card display names use correct Turkish form", () => {
  assert.equal(tarot.displayName(card("Kılıçlar Şövalye")), "Kılıç Şövalyesi");
});

test("five-card reversed Emperor uses a reversed-specific message and the requested closing", () => {
  const spread = [
    { card: card("Ermiş"), orientation: "upright" },
    { card: card("Değnekler İki"), orientation: "reversed" },
    { card: card("Kılıçlar Şövalye"), orientation: "reversed" },
    { card: card("İmparator"), orientation: "reversed" },
    { card: card("Dünya"), orientation: "upright" }
  ];
  const reading = tarot.reading(spread, "genel yaşam");
  assert.match(reading, /İmparator \(ters\) burada kontrolü tek elde tutmanın yükünü hatırlatıyor/);
  assert.match(reading, /Bugün tek bir soruya odaklan: Kontrolü bırakıp attığım bu adım gerçekten bana ne kazandırıyor\?/);
  assert.doesNotMatch(reading, /İmparator kartının düzen mesajı/);
  assert.doesNotMatch(reading, /Büyük ve Küçük Arkana birlikte yer alıyor/);
});

test("seven-card Mahkeme uses its specific message and the requested closing", () => {
  const spread = [
    { card: card("İmparator"), orientation: "upright" },
    { card: card("Ermiş"), orientation: "upright" },
    { card: card("Ay"), orientation: "reversed" },
    { card: card("Kule"), orientation: "upright" },
    { card: card("Kupalar On"), orientation: "upright" },
    { card: card("Mahkeme"), orientation: "upright" },
    { card: card("Dünya"), orientation: "upright" }
  ];
  const reading = tarot.reading(spread, "genel yaşam");
  assert.match(reading, /Bu aşama geçmişten kalan dersi netleştirip yeni bir sayfa açmanı istiyor; yargılamadan değerlendir\./);
  assert.match(reading, /Tüm tablo tek bir netliğe çıkıyor: Hızlanmadan önce hangi sınırını koruman gerektiğini seç\./);
  assert.doesNotMatch(reading, /Büyük ve Küçük Arkana birlikte yer alıyor/);
});

test("reversed Seven of Pentacles uses the reversed-specific life message", () => {
  const spread = [
    { card: card("İmparator"), orientation: "upright" },
    { card: card("Ermiş"), orientation: "upright" },
    { card: card("Tılsımlar Yedi"), orientation: "reversed" },
    { card: card("Kule"), orientation: "upright" },
    { card: card("Dünya"), orientation: "upright" }
  ];
  const reading = tarot.reading(spread, "genel yaşam");
  assert.match(reading, /Acele sonuç beklemek yerine adımlarının sırasını kontrol et; sabırla kurulan düzen kalıcı olur\./);
});
