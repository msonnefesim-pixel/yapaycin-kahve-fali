"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const html=fs.readFileSync("tarot-four-mode.html","utf8");
const moduleSource=fs.readFileSync("tarot-four-mode.js","utf8");
const engineSource=fs.readFileSync("tarot-engine.js","utf8");
const home=fs.readFileSync("index.html","utf8");
const worker=fs.readFileSync("sw.js","utf8");

test("Dört modlu Tarot ayrı ücretli menü sekmesinde yer alır",()=>{
 assert.match(home,/4 MODLU TAROT/);
 assert.doesNotMatch(home,/data-fortune="yesno"/);
 assert.match(home,/tarot-four-mode\.html\?v=F001/);
 assert.match(home,/Uygulama sürümü Y239/);
 assert.match(html,/Günlük Tek Kart/);
 assert.match(html,/Aşk \/ Ex \/ Gelecek/);
 assert.match(html,/Aklındaki Kişi/);
 assert.match(html,/Evet \/ Hayır/);
});

test("Dört modlu Tarot mevcut 78 kartlık yerel motoru kullanır",()=>{
 const sandbox={};
 vm.runInNewContext(engineSource,sandbox);
 assert.equal(sandbox.YaPaYCiNTarot.cards.length,78);
 assert.match(moduleSource,/window\.YaPaYCiNTarot/);
 assert.match(moduleSource,/Tarot\.draw\(count\)/);
});

test("Yeni Tarot ekranı ve motoru çevrimdışı önbelleğe eklenir",()=>{
 assert.match(worker,/yapaycin-web-v226/);
 assert.match(worker,/\.\/tarot-four-mode\.html\?v=F001/);
 assert.match(worker,/\.\/tarot-four-mode\.js\?v=F001/);
 assert.doesNotMatch(moduleSource,/fetch\s*\(|XMLHttpRequest|generativelanguage|gemini|gemma/i);
});

test("Dört modun butonları ve sonuç alanları eksiksizdir",()=>{
 for(const id of ["daily","love","person","yesno"]){
  assert.match(html,new RegExp('data-mode="'+id+'"'));
  assert.match(html,new RegExp('id="'+id+'Panel"'));
  assert.match(html,new RegExp('id="'+id+'Button"'));
  assert.match(html,new RegExp('id="'+id+'Result"'));
 }
});

test("Günlük kart ve evet-hayır ücretsiz çekimleri günde bir kez saklanır",()=>{
 assert.match(moduleSource,/const DAILY_KEY=/);
 assert.match(moduleSource,/const YESNO_KEY=/);
 assert.match(moduleSource,/record\.date===date/);
 assert.match(moduleSource,/Bugünkü ücretsiz hakkını kullandın/);
 assert.match(moduleSource,/TEST_MODE/);
 assert.match(moduleSource,/TEST_MODE\?\[\]:\[1,2\]/);
});

test("Aşk açılımında yalnız ilk yorum ücretsiz, diğer iki kart kilitli gösterilir",()=>{
 assert.match(moduleSource,/renderResult\(\$\("loveResult"\),items,positions,lines,summary,TEST_MODE\?\[\]:\[1,2\]\)/);
 assert.match(moduleSource,/YAYINDA AÇILACAK/);
 assert.match(moduleSource,/TEST_MODE\?"Şimdi \/ Mevcut durum: "\+label\(second\)/);
 assert.match(moduleSource,/TEST_MODE\?"Gelecek \/ Olası sonuç: "\+label\(third\)/);
});
