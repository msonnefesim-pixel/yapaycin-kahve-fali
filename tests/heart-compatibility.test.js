const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, '..', 'kalp-uyumu.html'), 'utf8');
const home = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');

test('Kalp Uyumu sayfası beş ilişki başlığını ve yerel numeroloji motorunu kullanır', () => {
  for (const title of ['Duygusal bağ', 'İletişim', 'Güven ve kişisel alan', 'Ortak hedefler', 'Günlük yaşam ritmi']) {
    assert.ok(page.includes(title), 'Eksik uyum başlığı: ' + title);
  }
  assert.match(page, /YaPaYCiNNumerology\.compatibility\(firstDate,secondDate\)/);
  assert.match(page, /numerology-engine\.js\?v=3/);
  assert.match(page, /Kalp uyum haritamızı çıkar/);
  assert.match(page, /function coupleLens/);
  assert.match(page, /const relationshipFrames=/);
  assert.match(page, /Buluşma sıklığı, özel alan ve iletişim konusunda/);
  assert.match(page, /Buluşmaların keyifli geçmesi/);
  assert.match(page, /let lastReport=""/);
  assert.match(page, /\$\("calculate"\)\.addEventListener\("click",render\)/);
  assert.match(page, /\$\("share"\)\.addEventListener\("click"/);
  assert.match(page, /\$\("again"\)\.addEventListener\("click"/);
  assert.match(page, /function strengthInsight/);
  assert.match(page, /function balanceInsight/);
  assert.match(page, /function questionInsight/);
  assert.match(page, /function nameGenitive/);
  assert.match(page, /flört sürecinizde/);
  assert.match(page, /evliliğinizde/);
  assert.match(page, /Evlilikte sevgi kadar güven/);
  assert.match(page, /Nazlı/);
  assert.match(page, /numberThemes/);
  assert.match(page, /scoreNotes/);
  assert.match(page, /const insights=/);
  assert.match(page, /const actions=/);
  assert.match(page, /const insights=/);
  assert.match(page, /function questionInsight/);
  assert.match(page, /ortak yasam|ev ici|butce/);
  assert.doesNotMatch(page, /Farklılıklarınız daha fazla açıklık ve karşılıklı anlayış gerektirebilir/);
});

test('Kalp Uyumu premium sütununda Doğa Rehberi satırının hemen altında görünür', () => {
  const nature = home.indexOf('id="openNatureGuide"');
  const heart = home.indexOf('id="openHeartCompatibility"');
  assert.ok(nature >= 0 && heart > nature);
  assert.ok(home.slice(nature, heart).includes('DOĞA REHBERİ'));
  assert.ok(home.slice(heart, heart + 350).includes('KALP UYUMU'));
  assert.doesNotMatch(home.slice(heart, heart + 350), /49,99 TL/);
  assert.ok(home.includes('aria-label="Uygulama sürümü Y222">Y222</span>'));
});

test('Kalp Uyumu çevrimdışı önbelleğe alınır ve harici AI/ağ çağrısı kullanmaz', () => {
  assert.match(sw, /kalp-uyumu\.html\?v=K009/);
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

test('Y222 Kalp Uyumu raporunun her bölümü iki kişinin sayı temalarını ve ilişki türünü kullanır', () => {
  for (const theme of ['emotion', 'talk', 'trust', 'goal', 'rhythm']) assert.match(page, new RegExp(theme));
  assert.match(page, /nameGenitive\(firstName\)/);
  assert.match(page, /nameGenitive\(secondName\)/);
  assert.match(page, /function coupleLens/);
  assert.match(page, /function strengthInsight/);
  assert.match(page, /function balanceInsight/);
  assert.match(page, /function questionInsight/);
  assert.match(page, /function nameGenitive/);
  assert.match(page, /lastReport=/);
});
