const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const index = fs.readFileSync('index.html', 'utf8');
const tarot = fs.readFileSync('tarot-room.html', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');

test('Keşfet ekranındaki iki paylaşım düğmesi aynı güvenli paylaşım akışına bağlı', () => {
  assert.match(index, /#shareDaily["']\)\.addEventListener\(["']click["']/);
  assert.match(index, /#shareLuck["']\)\.onclick/);
  assert.match(index, /async function shareQuoteCard\(content\)/);
  assert.match(index, /navigator\.share\(\{title:'YaPaYCiN',text:shareText\}\)/);
  assert.ok(index.includes('writeText(shareText)'));
});

test('Tarot geçmişi eski ve yeni kayıt biçimlerini güvenli açar', () => {
  assert.match(tarot, /const savedCards=Array\.isArray\(item\.cards\)\?item\.cards:\[\]/);
  assert.match(tarot, /const c=saved\?\.card\|\|saved/);
  assert.match(tarot, /YaPaYCiNTarot\.cards\.find\(card=>card\.id===c\.id\)/);
  assert.match(tarot, /item\.text\|\|item\.reading/);
  assert.match(tarot, /reading\.scrollIntoView/);
});

test('Y251 sürüm ve servis çalışanı önbelleği güncellendi', () => {
  assert.match(index, /Y251/);
  assert.match(tarot, /Y222/);
  assert.match(sw, /yapaycin-web-y251/);
  assert.match(sw, /nature-room\.html\?v=D009/);
  assert.match(sw, /tarot-room\.html\?v=Y222/);
  assert.match(sw, /tarot-engine\.js\?v=Y221/);
});

test('Tarot ve numeroloji sonuçları oluşunca e-posta/paylaşım düğmeleri görünür', () => {
  assert.ok(index.includes('querySelector("#tarotResultActions").hidden=false'));
  assert.ok(index.includes('querySelector("#numerologyResultActions").hidden=false'));
  assert.ok(index.includes('querySelector("#numerologyResultActions").hidden=true'));
  assert.ok(index.includes('querySelector("#emailTarotReading").addEventListener'));
  assert.ok(index.includes('querySelector("#shareTarotReading").addEventListener'));
  assert.ok(index.includes('querySelector("#emailNumerology").addEventListener'));
  assert.ok(index.includes('querySelector("#shareNumerology").addEventListener'));
});
