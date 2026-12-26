const assert=require("node:assert/strict");
require("../tarot-engine.js");
require("../numerology-engine.js");
const tarot=globalThis.YaPaYCiNTarot, num=globalThis.YaPaYCiNNumerology;
assert.equal(tarot.cards.length,78,"78 kart olmalı");
assert.equal(tarot.cards.filter(c=>c.arcana==="Büyük Arkana").length,22);
assert.equal(tarot.cards.filter(c=>c.arcana==="Küçük Arkana").length,56);
assert.equal(new Set(tarot.cards.map(c=>c.id)).size,78,"Kart kimlikleri benzersiz olmalı");
const suits=["Değnekler","Kupalar","Kılıçlar","Tılsımlar"];
const ranks=["As","İki","Üç","Dört","Beş","Altı","Yedi","Sekiz","Dokuz","On","Uşak","Şövalye","Kraliçe","Kral"];
for(const suit of suits){
 const suitCards=tarot.cards.filter(c=>c.suit===suit);
 assert.equal(suitCards.length,14,suit+" serisinde 14 kart olmalı");
 for(const rank of ranks)assert.ok(suitCards.some(c=>c.name===suit+" "+rank),suit+" "+rank+" eksik");
}
assert.deepEqual(tarot.positions[3],["Geçmiş","Şimdi","Yakın olasılık"]);
assert.deepEqual(tarot.positions[5],["Kök neden","Geçmiş etkisi","Şimdiki durum","Öneri","Olası yön"]);
assert.deepEqual(tarot.positions[7],["Temel enerji","Geçmiş","Bilinçaltı etki","Engel","Dış etki","Öneri","Olası sonuç"]);

for(const c of tarot.cards){assert.ok(c.name&&c.upright&&c.reversed);assert.notEqual(c.upright,c.reversed);}
let seq=0;const rng=()=>((seq++*37)%101)/101;
const hand=tarot.draw(7,rng);
assert.equal(hand.length,7);
assert.equal(new Set(hand.map(x=>x.card.id)).size,7,"Aynı açılımda tekrar kart olmamalı");
assert.ok(hand.every(x=>["upright","reversed"].includes(x.orientation)));
assert.doesNotMatch(tarot.reading(hand,"genel yaşam"),/Kartlar kesin gelecek|garanti bildirmez/);
const sampleCards=[
 {card:tarot.cards.find(c=>c.name==="Değnekler İki"),orientation:"reversed"},
 {card:tarot.cards.find(c=>c.name==="Kılıçlar On"),orientation:"upright"},
 {card:tarot.cards.find(c=>c.name==="Değnekler Şövalye"),orientation:"reversed"},
 {card:tarot.cards.find(c=>c.name==="Kılıçlar Üç"),orientation:"upright"},
 {card:tarot.cards.find(c=>c.name==="Kupalar Yedi"),orientation:"reversed"},
 {card:tarot.cards.find(c=>c.name==="Değnekler Altı"),orientation:"upright"},
 {card:tarot.cards.find(c=>c.name==="Ay"),orientation:"upright"}
];
const connected=tarot.reading(sampleCards,"genel yaşam");
assert.ok(!connected.includes("Bu tema diğer kartlarla birlikte değerlendirilmelidir"),"Tekrarlanan dolgu cümlesi olmamalı");
assert.match(connected,/kartların birbirini tamamladığı sembolik bir hikâye/);
assert.match(connected,/başlangıçtaki temanın süreç içinde dönüşebileceği/);
assert.match(connected,/Büyük ve Küçük Arkana birlikte/);
const loveCards=[
 {card:tarot.cards.find(c=>c.name==="Değnekler İki"),orientation:"upright"},
 {card:tarot.cards.find(c=>c.name==="Değnekler Sekiz"),orientation:"upright"},
 {card:tarot.cards.find(c=>c.name==="Değnekler Dört"),orientation:"reversed"}
];
const loveReading=tarot.reading(loveCards,"aşk ve ilişkiler");
assert.match(loveReading,/İlişkide iki ihtimal ya da iki farklı beklenti/);
assert.match(loveReading,/Beklenen mesaj, telefon veya buluşma/);
assert.match(loveReading,/İlişkide güvenli ve huzurlu bir düzen kurmakta zorlanma/);
assert.match(loveReading,/ilişkinin yönünü büyük kader işaretlerinden çok günlük iletişim/);
assert.doesNotMatch(loveReading,/Bu kart, açılımın genel akışına kendi yönünden katkı sağlıyor/);
assert.doesNotMatch(loveReading,/Önümüzdeki adım, şu anki yaklaşımını sürdürmen/);
const majorLove=tarot.reading([
 {card:tarot.cards.find(c=>c.name==="Ölüm"),orientation:"reversed"},
 {card:tarot.cards.find(c=>c.name==="Güç"),orientation:"reversed"},
 {card:tarot.cards.find(c=>c.name==="Mahkeme"),orientation:"upright"}
],"aşk ve ilişkiler");
assert.match(majorLove,/Geçmişte bitmesi gereken bir ilişkiyi/);
assert.match(majorLove,/Reddedilme korkusu, özgüven eksikliği/);
assert.match(majorLove,/Geçmişte yaşananları yeniden değerlendirme/);
assert.match(majorLove,/Geçmişte yaşanan bu durum, bugün güven kurma/);
assert.doesNotMatch(majorLove,/Geride kalan deneyim bugünkü tavrını etkiliyor/);

const topicCards=[
 {card:tarot.cards.find(c=>c.name==="Değnekler As"),orientation:"upright"},
 {card:tarot.cards.find(c=>c.name==="Kupalar Beş"),orientation:"reversed"},
 {card:tarot.cards.find(c=>c.name==="Tılsımlar Sekiz"),orientation:"upright"}
];
const moneyReading=tarot.reading(topicCards,"maddi konular");
const workReading=tarot.reading(topicCards,"iş ve kariyer");
const lifeReading=tarot.reading(topicCards,"genel yaşam");
assert.match(moneyReading,/gelir fikri|harcama|Bütçe|Maddi konularda/);
assert.match(workReading,/İş hayatında|İş ve kariyerde/);
assert.match(lifeReading,/Günlük yaşamında|Duygusal ihtiyaçların|Genel yaşamında/);
assert.notEqual(moneyReading,workReading,"Para ve kariyer yorumları aynı olmamalı");
assert.notEqual(workReading,lifeReading,"Kariyer ve genel yaşam yorumları aynı olmamalı");
const majorMoney=tarot.reading([{card:tarot.cards.find(c=>c.name==="Kader Çarkı"),orientation:"upright"}],"maddi konular");
assert.match(majorMoney,/Maddi konularda bu kartın ana teması/);

assert.ok(connected.length>1000,"Yedi kart açılımı bütünlüklü ve ayrıntılı olmalı");
assert.throws(()=>tarot.draw(0),RangeError);
assert.equal(num.lifePath("1990-01-01"),3);
assert.equal(num.personalYear("1990-01-01",2026),3);
assert.throws(()=>num.lifePath("2023-02-29"),RangeError);
const p=num.profile("1990-01-01",2026);
assert.equal(p.lifePath,3);assert.equal(p.personalYear,3);assert.ok(p.meaning.length>30);
const pair=num.compatibility("1990-01-01","1992-06-15");
assert.ok(pair.score>=1&&pair.score<=5);
assert.doesNotMatch(pair.summary,/sembolik bir numeroloji yorumu|kesin gelecek|garanti/);
console.log("Tarot + numeroloji testleri başarılı: 78 kart, düz/ters, benzersiz açılım ve hesaplamalar.");
