const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const html=fs.readFileSync("index.html","utf8");
assert.match(html,/<section class="tarot-view" id="tarotView">/);
assert.match(html,/id="fortuneMenuToggle"/);
assert.match(html,/id="fortuneMenuPanel"/);
assert.match(html,/class="fortune-menu-item" data-fortune="tarot"/);
for(const kind of ["tarot","angel","rune","astro","moon","numerology","yesno"])assert.match(html,new RegExp('data-fortune="'+kind+'"'));
assert.match(html,/id="fortuneComingView"/);


assert.match(html,/id="drawDailyTarot"/);
assert.match(html,/id="calculateNumerology"/);
assert.match(html,/id="gamesView"/);
assert.match(html,/id="settingsView"/);
assert.match(html,/tarot-engine\.js/);
assert.match(html,/numerology-engine\.js/);
assert.match(html,/fortune-extra-engine\.js/);
assert.match(html,/id="extraFortuneRun"/);
assert.match(html,/id="extraFortuneResult"/);
assert.match(html,/id="extraQuestion"/);
assert.match(html,/id="compatibilityDate"/);
assert.match(html,/id="calculateCompatibility"/);
assert.match(html,/id="compatibilityResult"/);

assert.match(html,/<section hidden class="settings-panel" id="gemmaExperimentPanel"/);
const scripts=html.split("<script").slice(1).filter(part=>!part.slice(0,150).includes("src=")).map(part=>part.slice(part.indexOf(">")+1,part.indexOf("</script>")));
assert.ok(scripts.length>0,"inline scripts should exist");
for(let i=0;i<scripts.length;i++)new vm.Script(scripts[i],{filename:"index-inline-"+i+".js"});
console.log("App shell checks passed: Tarot UI, daily card, numerology, preserved games/settings, inline JS syntax.");

assert.doesNotMatch(html,/Bu içerik sembolik ve eğlence\/farkındalık amaçlıdır|Yorumlar sembolik ve eğlence\/kişisel farkındalık amaçlıdır|Bu sayılar sembolik numeroloji yorumlarıdır/);

for(const id of ["randomTarotMode","manualTarotMode","manualTarotPicker","manualTarotDeck","confirmManualTarot","resetManualTarot"])assert.match(html,new RegExp('id="'+id+'"'));
