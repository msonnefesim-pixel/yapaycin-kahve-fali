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
  assert.doesNotMatch(reading, /Bu deneyim bugünkü yaklaşımının nereden geldiğini/);
  assert.doesNotMatch(reading, /Bu kart, önceki mesajın üzerine yeni bir ayrıntı ekliyor/);
  assert.doesNotMatch(reading, /Büyük ve Küçük Arkana birlikte yer alıyor/);
  assert.match(reading, /Önce bugünkü ihtiyacını netleştir, ardından sakin ve tutarlı bir adım seç/);
});

test("five-card readings keep their position guidance and established narrative format", () => {
  const spread = [
    { card: card("Ermiş"), orientation: "upright" },
    { card: card("Değnekler İki"), orientation: "reversed" },
    { card: card("Kılıçlar Şövalye"), orientation: "reversed" },
    { card: card("Güneş"), orientation: "upright" },
    { card: card("Dünya"), orientation: "upright" }
  ];
  const reading = tarot.reading(spread, "genel yaşam");
  assert.match(reading, /kök neden/i);
  assert.match(reading, /Kartların önerdiği tutum/);
  assert.match(reading, /Bu deneyim bugünkü yaklaşımının nereden geldiğini/);
});
