/* YaPaYCiN Tarot engine — offline, deterministic rules + local random draw. */
(function(root){
"use strict";
const major=[
["Deli","yeni başlangıç, cesaret ve özgürlük","acelecilik, dağınıklık ve düşünmeden risk alma"],
["Büyücü","beceriklilik, irade ve kaynakları kullanma","dağınık enerji, erteleme ve yeteneği saklama"],
["Başrahibe","sezgi, iç ses ve henüz açılmamış bilgi","belirsizlik, sezgiyi bastırma ve sırların yükü"],
["İmparatoriçe","bereket, üretkenlik, şefkat ve büyüme","kendini ihmal, aşırı korumacılık ve üretimde tıkanma"],
["İmparator","düzen, güven, sorumluluk ve sağlam temel","katılık, kontrol ihtiyacı ve otorite çatışması"],
["Aziz","öğreti, gelenek, değerler ve güvenilir rehberlik","kalıpları sorgulama, farklı yol ve dogmatizm"],
["Âşıklar","uyum, gönülden seçim ve ortak değerler","kararsızlık, uyumsuzluk ve açık konuşma ihtiyacı"],
["Savaş Arabası","kararlılık, ilerleme ve hedefe odaklanma","yön kaybı, sabırsızlık ve kontrolü yeniden kurma"],
["Güç","sabır, öz güven ve yumuşak kararlılık","öz şüphe, tükenme ve duyguları bastırma"],
["Ermiş","içe dönüş, bilgelik ve kendi cevabını bulma","yalnızlaşma, kapanma ve destekten uzak durma"],
["Kader Çarkı","döngü değişimi, fırsat ve beklenmedik gelişme","gecikme, tekrar eden ders ve değişime direnç"],
["Adalet","denge, dürüstlük ve sonuçlarla yüzleşme","haksızlık hissi, eksik bilgi ve sorumluluktan kaçış"],
["Asılan Adam","bekleme, bakış açısı değişimi ve kabulleniş","gereksiz erteleme, inat ve ilerlemeyi askıya alma"],
["Ölüm","bir dönemin kapanışı, dönüşüm ve yenilenme","bırakamama, değişime direnç ve uzayan kapanış"],
["Denge","ölçülülük, iyileşme ve uyumlu birleşim","aşırılık, sabırsızlık ve ritmi kaybetme"],
["Şeytan","bağlılıkları fark etme, arzular ve güç ilişkileri","zincirleri gevşetme, farkındalık ve bağımlı döngüden çıkış"],
["Kule","sarsıcı fark ediş, eski yapının çözülmesi ve gerçek","krizi erteleme, içten içe değişim ve direnç"],
["Yıldız","umut, ilham, ferahlama ve güven tazeleme","umutsuzluk, motivasyon düşüşü ve kendine şefkat"],
["Ay","sezgi, rüyalar, belirsizlik ve derin duygular","sis dağılması, korkularla yüzleşme ve gerçeği ayırt etme"],
["Güneş","neşe, açıklık, başarı ve canlılık","geçici gölgelenme, aşırı beklenti ve sevincini küçümseme"],
["Mahkeme","uyanış, değerlendirme ve yeni karar","kendini yargılama, geçmişe takılma ve çağrıyı erteleme"],
["Dünya","tamamlanma, bütünlük ve emeğin karşılığı","yarım kalan iş, son adımı geciktirme ve kapanış ihtiyacı"]
];
const ranks=[
["As","tohum, başlangıç ve saf potansiyel","fırsatı görememe, gecikme ve kararsızlık"],
["İki","denge, seçim ve karşılıklı etkileşim","ikilem, dengesizlik ve uzlaşma ihtiyacı"],
["Üç","gelişim, iş birliği ve ilk sonuçlar","dağınık plan, iletişim aksaması ve sabırsızlık"],
["Dört","istikrar, temel ve güvenli alan","katılık, durağanlık ve değişim korkusu"],
["Beş","sınav, değişim ve öğrenme","çatışmayı büyütme, direnç ve toparlanma zorluğu"],
["Altı","paylaşım, destek ve ilerleme","geçmişe tutunma, dengesiz alışveriş ve gecikme"],
["Yedi","değerlendirme, strateji ve dayanıklılık","kuşku, savunmaya çekilme ve yanlış hesap"],
["Sekiz","emek, ustalık ve hareket","dağınıklık, acele ve verimsiz çaba"],
["Dokuz","olgunlaşma, iç güç ve sonuç yaklaşması","yorgunluk, aşırı yük ve son düzlüğü görememe"],
["On","tamamlanma, döngü ve sorumluluk","yük birikmesi, kapanmayan döngü ve bırakma ihtiyacı"],
["Uşak","merak, haber ve öğrenme","dedikodu, hazırlıksızlık ve geciken haber"],
["Şövalye","hareket, arayış ve kararlı adım","acelecilik, tutarsızlık ve yönsüz hareket"],
["Kraliçe","olgun sezgi, anlayış ve iç denge","alınganlık, sınırların bulanması ve içe kapanma"],
["Kral","ustalık, yönetim ve güvenilir otorite","kontrolcülük, katılık ve sorumluluğu kötü kullanma"]
];
const suits=[
["Değnekler","ateş","tutku, girişim, yaratıcılık ve kariyer"],
["Kupalar","su","duygular, aşk, bağlar ve sezgi"],
["Kılıçlar","hava","düşünce, iletişim, karar ve mücadele"],
["Tılsımlar","toprak","para, emek, sağlık rutini ve somut güven"]
];
const cards=[];
major.forEach((m,i)=>cards.push({id:"major-"+i,name:m[0],arcana:"Büyük Arkana",number:i,keywords:m[1],upright:m[1],reversed:m[2],domains:{love:m[1],money:m[1],work:m[1],life:m[1]}}));
suits.forEach((s,si)=>ranks.forEach((r,ri)=>{
 const name=s[0]+" "+r[0], base=s[2]+" alanında "+r[1];
 cards.push({id:"minor-"+si+"-"+ri,name,arcana:"Küçük Arkana",suit:s[0],element:s[1],number:ri+1,keywords:base,upright:base+"; küçük bir adımın büyüyen etkisini ve doğru zamanda atılan adımı anlatır.",reversed:s[2]+" alanında "+r[2]+"; önce dengesizliği fark edip planı sadeleştirmek gerekir.",domains:{love:s[2],money:s[2],work:s[2],life:s[2]}});
}));
function shuffled(list,rng){const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function draw(count,rng){if(!Number.isInteger(count)||count<1||count>78)throw new RangeError("Kart sayısı 1–78 arasında olmalı.");const random=typeof rng==="function"?rng:Math.random;return shuffled(cards,random).slice(0,count).map(c=>({card:c,orientation:random()<.5?"upright":"reversed"}));}
const positions={3:["Geçmiş","Şimdi","Yakın olasılık"],5:["Kök neden","Geçmiş etkisi","Şimdiki durum","Öneri","Olası yön"],7:["Temel enerji","Geçmiş","Bilinçaltı etki","Engel","Dış etki","Öneri","Olası sonuç"]};
function reading(spread,topic){if(!Array.isArray(spread)||!spread.length)throw new TypeError("Açılım kartları gerekli.");const focus=topic||"genel yaşam";const parts=spread.map((x,i)=>{const c=x.card||x;const reversed=x.orientation==="reversed";return (positions[spread.length]||spread.map((_,n)=>"Kart "+(n+1)))[i]+": "+c.name+" "+(reversed?"ters":"düz")+" konumda, "+(reversed?c.reversed:c.upright)+"."});const majors=spread.filter(x=>(x.card||x).arcana==="Büyük Arkana").length;const cups=spread.filter(x=>(x.card||x).suit==="Kupalar").length;const pent=spread.filter(x=>(x.card||x).suit==="Tılsımlar").length;const swords=spread.filter(x=>(x.card||x).suit==="Kılıçlar").length;const wands=spread.filter(x=>(x.card||x).suit==="Değnekler").length;let pattern=majors>=3?"Açılımda Büyük Arkana ağırlığı var; bu, tek bir günlük olaydan çok daha geniş bir karar veya yaşam döngüsüne dikkat çekiyor.":majors===0?"Gündelik seçimler ve atılacak somut adımlar ön planda; küçük kararların toplam etkisi belirleyici olabilir.":"Büyük değişim teması ile günlük koşullar birlikte ilerliyor; niyet kadar uygulama biçimi de önemli.";if(cups>=2)pattern+=" Duygusal bağlar ve karşılıklı anlayış öne çıkıyor.";if(pent>=2)pattern+=" Maddi güven, emek ve sürdürülebilir planlar ayrıca önem kazanıyor.";if(swords>=2)pattern+=" Açık iletişim ve zihinsel netlik gerektiren bir konu var.";if(wands>=2)pattern+=" Girişim, cesaret ve hareket enerjisi yükseliyor.";return "Bu açılım "+focus+" odağında sembolik bir değerlendirme sunuyor. "+parts.join(" ")+" "+pattern+" Kartlar kesin gelecek veya garanti bildirmez; mevcut eğilimleri düşünmek ve kendi kararlarını daha bilinçli vermek için bir rehber olarak okunmalıdır.";}
root.YaPaYCiNTarot=Object.freeze({cards:Object.freeze(cards),draw,reading,positions:Object.freeze(positions)});
})(typeof globalThis!=="undefined"?globalThis:window);
