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

test('Y233 sürüm ve servis çalışanı önbelleği güncellendi', () => {
  assert.match(index, /Y233/);
  assert.match(tarot, /Y221/);
  assert.match(sw, /yapaycin-web-v221/);
  assert.match(sw, /nature-room\.html\?v=D007/);
  assert.match(sw, /tarot-room\.html\?v=Y221/);
  assert.match(sw, /tarot-engine\.js\?v=Y221/);
});

test('Tarot ve numeroloji sonuçları oluşunca e-posta/paylaşım düğmeleri görünür', () => {
  assert.match(index, /#tarotResultActions["']).hidden=false/);
  assert.match(index, /#numerologyResultActions["']).hidden=false/);
  assert.match(index, /#numerologyResultActions["']).hidden=true/);
  assert.match(index, /#emailTarotReading["']).addEventListener/);
  assert.match(index, /#shareTarotReading["']).addEventListener/);
  assert.match(index, /#emailNumerology["']).addEventListener/);
  assert.match(index, /#shareNumerology["']).addEventListener/);
});
