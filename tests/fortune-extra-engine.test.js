const assert=require("node:assert/strict");
require("../fortune-extra-engine.js");
const e=globalThis.YaPaYCiNExtraFortunes;
assert.ok(e,"extra fortune engine must be exposed globally");
assert.equal(e.angelDeck.length,44,"44 melek kartı olmalı");
assert.equal(e.runes.length,24,"24 Elder Futhark rünü olmalı");
assert.equal(new Set(e.angelDeck.map(x=>x.id)).size,44);
assert.equal(new Set(e.runes.map(x=>x.name)).size,24);
for(const n of [1,3,5]){
 assert.equal(e.angelReading(n,()=>0).length,n);
 assert.equal(e.runeReading(n,()=>0).length,n);
}
assert.equal(e.astroReading("2000-01-20").sign,"Kova");
assert.equal(e.astroReading("2000-03-21").sign,"Koç");
assert.equal(e.astroReading("2000-12-25").sign,"Oğlak");
assert.throws(()=>e.astroReading("2000-02-30"));
assert.equal(e.moonReading("2026-12-26").name.length>0,true);
assert.equal(e.yesNoReading("Bu iş için adım atmalı mıyım?",()=>0).answer,"EVET");
assert.throws(()=>e.yesNoReading("hi",()=>0));
console.log("Ek fal motorları başarılı: 44 melek kartı, 24 rün, astroloji, Ay evresi ve evet/hayır.");
