const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, '..', 'kalp-uyumu.html'), 'utf8');
const home = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');

test('Kalp Uyumu tek, okunabilir anlatı üretir ve yerel numeroloji motorunu kullanır', () => {
  assert.match(page, /function buildNarrative/);
  assert.match(page, /id="fullStory"/);
  assert.doesNotMatch(page, /id="resultCards"|id="strength"|id="balance"|id="questionCard"/);
  assert.match(page, /YaPaYCiNNumerology\.compatibility\(firstDate,secondDate\)/);
  assert.match(page, /function questionInsight/);
  assert.match(page, /id="questionCard" hidden/);
  assert.match(page, /id="questionAnswer"/);
  assert.match(page, /function normalizeQuestion/);
  assert.match(page, /pair\.summary/);
  assert.match(page, /pair\.strength/);
  assert.match(page, /pair\.balance/);
  assert.match(page, /paragraphs\.join\("\\n\\n"\)/);
  assert.doesNotMatch(page, /Biri daha hızlı konuşup sonuca ulaşmak isterken/);
});

test('Kalp Uyumu ilişki türü seçimi olmadan tek anlatım motoru kullanır', () => {
  assert.doesNotMatch(page, /id="relationship"|relationshipFrames|relationText|profiles=/);
  assert.doesNotMatch(page, /function coupleLens|function strengthInsight|function balanceInsight/);
  assert.match(page, /buildNarrative\(firstName,secondName,pair,question\)/);
  assert.match(page, /Evet, anlaşmanız/);
  assert.match(page, /Numeroloji gerçek duyguları/);
});

test('Kalp Uyumu premium sütununda Doğa Rehberi satırının hemen altında görünür', () => {
  const nature = home.indexOf('id="openNatureGuide"');
  const heart = home.indexOf('id="openHeartCompatibility"');
  assert.ok(nature >= 0 && heart > nature);
  assert.ok(home.slice(nature, heart).includes('DOĞA REHBERİ'));
  assert.ok(home.slice(heart, heart + 350).includes('KALP UYUMU'));
  assert.doesNotMatch(home.slice(heart, heart + 350), /49,99 TL/);
  assert.ok(home.includes('aria-label="Uygulama sürümü Y228">Y228</span>'));
});

test('Kalp Uyumu çevrimdışı önbelleğe alınır ve harici AI/ağ çağrısı kullanmaz', () => {
  assert.match(sw, /kalp-uyumu\.html\?v=K015/);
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

test('Y227 uygulama sürümü ve önbellek sürümü günceldir', () => {
  assert.match(page, /<span class="version">K014<\/span>/);
  assert.match(sw, /yapaycin-web-v212/);
});

test('Y227 anlatım isim ve özellikleri dilbilgisi doğru, doğal kalıplarla birleştirir', () => {
  assert.match(page, /tarafında .* teması, .* tarafında ise .* teması öne çıkabilir/);
  assert.match(page, /İletişimde .* için .* yaklaşımı öne çıkabilir/);
  assert.match(page, /Güven ve gelecek planlarında .* için .* önem kazanabilir/);
  assert.match(page, /Güven ve gelecek planlarında/);
  assert.match(page, /Birbirinizi destekleyebileceğiniz yön:/);
  assert.doesNotMatch(page, /eğilimi taşırken|ihtiyacını daha belirgin yaşayabilir|Uyumunuzu destekleyen taraf,/);
});

test('Kalp Uyumu özel soruyu tekrar etmeden yeterli uzunlukta yanıtlar ve konuya göre ayrı yanıt üretir', () => {
  assert.match(page, /function questionInsight/);
  assert.match(page, /normalizeQuestion/);
  assert.match(page, /return response;/);
  assert.match(page, /const answer=question\?questionInsight\(question,firstName,secondName,pair\):""/);
  assert.match(page, /\$\("questionCard"\)\.hidden=!question/);
  assert.doesNotMatch(page, /paragraphs\.push\(questionInsight/);
  assert.match(page, /compatibility:\(\)=>yes/);
  assert.match(page, /asıl gösterge zaman içinde kurduğunuz iletişim/);
  assert.doesNotMatch(page, /Sorduğunuz konuya gelirsek/);
  assert.match(page, /key:"feelings"/);
  assert.match(page, /key:"trust"/);
  assert.match(page, /key:"separation"/);
  assert.match(page, /key:"future"/);
  assert.match(page, /key:"money"/);
  assert.match(page, /key:"family"/);
  assert.match(page, /key:"communication"/);
  assert.match(page, /sürdürebileceği bir ritim/);
  assert.match(page, /function buildNarrative/);
  assert.match(page, /<span class="version">K014<\/span>/);
});
