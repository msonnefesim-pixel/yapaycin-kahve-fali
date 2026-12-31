const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, '..', 'kalp-uyumu.html'), 'utf8');
const home = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');

test('Kalp Uyumu tek parça anlatı üretir ve yerel numeroloji motorunu kullanır', () => {
  assert.match(page, /function buildNarrative/);
  assert.match(page, /id="fullStory"/);
  assert.doesNotMatch(page, /id="resultCards"|id="strength"|id="balance"|id="questionCard"/);
  assert.match(page, /YaPaYCiNNumerology\.compatibility\(firstDate,secondDate\)/);
  assert.match(page, /function questionInsight/);\n  assert.match(page, /function normalizeQuestion/);\n  assert.match(page, /pair\.summary/);\n  assert.match(page, /pair\.strength/);\n  assert.match(page, /pair\.balance/);\n  assert.match(page, /anlas\|uyum/);\n  assert.match(page, /anlasilmaz/);
  assert.doesNotMatch(page, /id="relationship"|relationshipFrames|relationText|profiles=/);
  assert.match(page, /buildNarrative\(firstName,secondName,pair,question\)/);
  assert.match(page, /Birbirinizi daha iyi anlamak için şu soruyla başlayabilirsiniz/);
  assert.match(page, /Merak ettiğiniz soru/);
  assert.match(page, /nameGenitive/);
  assert.match(page, /fullStory/);
  assert.match(page, /score/);
});

test('Kalp Uyumu premium sütununda Doğa Rehberi satırının hemen altında görünür', () => {
  const nature = home.indexOf('id="openNatureGuide"');
  const heart = home.indexOf('id="openHeartCompatibility"');
  assert.ok(nature >= 0 && heart > nature);
  assert.ok(home.slice(nature, heart).includes('DOĞA REHBERİ'));
  assert.ok(home.slice(heart, heart + 350).includes('KALP UYUMU'));
  assert.doesNotMatch(home.slice(heart, heart + 350), /49,99 TL/);
  assert.ok(home.includes('aria-label="Uygulama sürümü Y225">Y225</span>'));
});

test('Kalp Uyumu çevrimdışı önbelleğe alınır ve harici AI/ağ çağrısı kullanmaz', () => {
  assert.match(sw, /kalp-uyumu\.html\?v=K012/);
  assert.doesNotMatch(page, /fetch\s*\(|XMLHttpRequest|gemini|gemma|api\.google/i);
});

test('mevcut numeroloji motoru aynı ve farklı yaşam yolu sayılarını hesaplayabilir', () => {
  require('../numerology-engine.js');
  const engine = globalThis.YaPaYCiNNumerology;
  assert.ok(engine && typeof engine.compatibility === 'function');
  const same = engine.compatibility('1983-05-18', '1983-05-18');
  const different = engine.compatibility('1983-05-18', '1990-11-02');
  assert.equal(same.score, 5);
  assert.ok(different.score >= 1 && different.score <= 5);
  assert.ok(Number.isInteger(same.first) && Number.isInteger(same.second));
});

test('Y225 tek çatı altında ilişki türü seçmeden iki kişinin temalarını ve özel soruyu birleştirir', () => {
  for (const theme of ['emotion', 'talk', 'trust', 'goal', 'rhythm']) assert.match(page, new RegExp(theme));
  assert.match(page, /function buildNarrative/);
  assert.match(page, /function questionInsight/);
  assert.match(page, /function nameGenitive/);
  assert.match(page, /if\(question\)paragraphs\.push/);
  assert.match(page, /paragraphs\.join/);
  assert.doesNotMatch(page, /function coupleLens|function strengthInsight|function balanceInsight|relationshipFrames|relationText/);
  assert.doesNotMatch(page, /id="relationship"/);
  assert.match(page, /lastReport=/);\n  assert.doesNotMatch(page, /Biri daha hızlı konuşup sonuca ulaşmak isterken/);
});
