/* YaPaYCiN local symbolic fortune modules. No network/API calls. */
(function(root){"use strict";
const angelDeck=[
["Koruyucu","Güvende hissetme, sınırlarını koruma ve destek isteme.","Her yükü tek başına taşımaya çalışma; yardım kabul etmek de güçtür."],
["Şefkat","Kendine ve çevrene nazik yaklaşma.","Başkalarına gösterdiğin anlayışı kendinden esirgeme."],
["Cesaret","Küçük ama kararlı bir adım atma.","Korkunun varlığı, ilerleyemeyeceğin anlamına gelmez."],
["Sabır","Zamana ihtiyaç duyan bir süreci olgunlaştırma.","Sonucu zorlamak yerine bugün yapabileceğin adıma odaklan."],
["Umut","Yeni ihtimallere açık kalma.","Bir kapı kapanırken başka seçenekleri fark etmeye çalış."],
["Affediş","Geçmişin yükünü hafifletme.","Affetmek, yapılanı onaylamak veya sınırları kaldırmak değildir."],
["Denge","Verme ve alma arasında uyum.","Dinlenme ve sorumluluklarına eşit alan aç."],
["Bolluk","Sahip olduklarını fark edip kaynaklarını değerlendirme.","Bereketi yalnızca para değil, zaman ve destek olarak da gör."],
["Sezgi","İç sesini dinlerken gerçekleri de kontrol etme.","İlk hissini not et, sonra bilgilerinle birlikte değerlendir."],
["Dönüşüm","Eski alışkanlıkları yenileme.","Değişim için küçük ve sürdürülebilir bir başlangıç seç."],
["Şifa","Kendine bakım ve toparlanma.","İhtiyaçlarını erteleme; gerektiğinde güvenilir destek al."],
["Özgürlük","Kendi değerlerine uygun seçim yapma.","Başkalarının beklentileriyle kendi isteklerini ayır."],
["Minnettarlık","Günlük hayattaki küçük güzellikleri görme.","Sana iyi gelen üç şeyi fark etmek için zaman ayır."],
["Açıklık","Duyguları dürüst ve nazikçe ifade etme.","Belirsizliği azaltmak için doğru kişiyle açık konuş."],
["Yenilenme","Yeni bir sayfa açma.","Geçmiş deneyiminden ders al, ama kendini geçmişe hapsetme."],
["Bilgelik","Deneyimlerden anlam çıkarma.","Acele karar yerine bilgiyi, sezgiyi ve değerlerini birlikte kullan."],
["İşbirliği","Destek ve ortaklık kurma.","Yardım istemek hedefini küçültmez; yolunu kolaylaştırabilir."],
["Güven","Adım adım sağlamlık oluşturma.","Sözlerden çok tutarlı davranışlara dikkat et."],
["Neşe","Oyun, merak ve hafiflik.","Küçük bir keyif anına kendine izin ver."],
["Yol","Yönünü yeniden belirleme.","Bütün yolu görmek zorunda değilsin; sıradaki adımı seç."],
["Sessizlik","Dinlenme ve içe dönme.","Yanıt aramadan önce zihnine biraz boşluk tanı."],
["İlham","Yaratıcılık ve yeni fikirler.","Aklına gelen fikri küçük bir denemeyle hayata geçir."],
["Bağışlama","Kendine karşı yumuşak olma.","Hata yapmak öğrenmenin parçasıdır; sorumluluk alıp ilerle."],
["Birlik","Aidiyet ve paylaşım.","Seni olduğun gibi kabul eden bağlara zaman ayır."],
["Niyet","Önceliği netleştirme.","Bugün tek bir niyet seç ve davranışınla destekle."],
["Arınma","Fazlalıkları bırakma.","Enerjini tüketen bir alışkanlığı veya yükü gözden geçir."],
["Dayanıklılık","Zorluk karşısında esneklik.","Mola vermek vazgeçmek değildir."],
["Uyanış","Yeni bir farkındalık.","Tekrarlayan bir durumu farklı açıdan incele."],
["Merhamet","Yargı yerine anlayış.","Hem kendine hem başkasına insanca yaklaş."],
["Odak","Dikkati önemli olana verme.","Bir işi bitirene kadar dikkat dağıtıcıları azalt."],
["Akış","Kontrol edemediklerini kabullenme.","Kontrol edebildiğin seçimlere dön."],
["Sadakat","Değerlerine bağlı kalma.","Kendine verdiğin sözleri de önemse."],
["Güç","İç kaynaklarını hatırlama.","Gücünü sertlikte değil, dengeli kararlılıkta ara."],
["Huzur","Sakinlik ve güvenli alan.","Sana iyi gelmeyen gürültüden kısa süre uzaklaş."],
["Paylaşım","Bilgiyi ve iyiliği çoğaltma.","İmkanın ölçüsünde destek ver, sınırlarını koru."],
["Keşif","Merak ve öğrenme.","Yeni bir bakış açısına küçük bir fırsat tanı."],
["Kabul","Mevcut durumu dürüstçe görme.","Kabul etmek, değişimden vazgeçmek değildir."],
["Sevgi","Yakınlık ve özdeğer.","Sevgi verirken kendi ihtiyaçlarını da gözet."],
["Bereket","Emek ve kaynakları büyütme.","Sahip olduklarını planlı kullan, yeni fırsatlara açık ol."],
["Sorumluluk","Seçimlerinin payını üstlenme.","Yapabileceklerini netleştir ve gerçekçi bir adım at."],
["Umut Işığı","Zor zamanda yön bulma.","Bugün küçük de olsa iyiye dönük bir işaret ara."],
["Koruma","Sağlıklı sınırlar çizme.","Hayır demen gereken yerde nazikçe sınır koy."],
["Teşekkür","Emeği ve desteği takdir etme.","Minnettarlığını sözle veya davranışla göster."],
["Yol Arkadaşı","Güvenilir bağlar kurma.","Sana karşılıklı emek veren insanlarla yakınlaş."],
["Tamamlanma","Bir dönemi kapatıp yenisine hazırlanma.","Bitirdiğin şeyi takdir et ve öğrendiklerini yanında taşı."]
].map((x,i)=>({id:i+1,name:x[0],message:x[1],guidance:x[2]}));
const runes=[
["ᚠ","Fehu","Kaynak ve hareket","Kaynaklarını fark et; emeğini ve zamanını bilinçli kullan.","Dağınık harcamaları ve enerjini tüketen alışkanlıkları gözden geçir."],
["ᚢ","Uruz","Dayanıklılık","Gücünü sabırlı ve kararlı bir başlangıçta kullan.","Kendini zorlamadan, bedeninin ve koşullarının sınırlarını gözet."],
["ᚦ","Thurisaz","Durup değerlendirme","Bir tepki vermeden önce dur ve seçeneklerini tart.","Savunmaya geçmeden önce asıl ihtiyacını anlamaya çalış."],
["ᚨ","Ansuz","İletişim ve bilgi","Doğru soruyu sor; güvenilir bilgiyi dinle.","Yanlış anlaşılmaları azaltmak için açık konuş."],
["ᚱ","Raidho","Yol ve düzen","Hedefine uygun bir plan ve ritim belirle.","Yönünü kaybettiğinde önceliklerini yeniden sırala."],
["ᚲ","Kenaz","Aydınlanma","Bir konuyu öğrenerek veya araştırarak netleştir.","Eksik bilgiyi varsayımla doldurma."],
["ᚷ","Gebo","Karşılıklılık","Alışverişte ve ilişkilerde dengeyi koru.","Tek taraflı yükleri ve beklentileri konuş."],
["ᚹ","Wunjo","Uyum ve sevinç","Sana iyi gelen insanlara ve uğraşlara alan aç.","Kısa süreli keyif ile uzun vadeli iyiliği dengele."],
["ᚺ","Hagalaz","Beklenmedik değişim","Plan değişirse esnek kal ve yeniden düzenle.","Kontrol edemediğin olaylarda güvenli adımlara odaklan."],
["ᚾ","Nauthiz","İhtiyaç ve sabır","Gerçek ihtiyacını belirle, kaynaklarını ölçülü kullan.","Acele karar yerine zorunlu olanla isteğini ayır."],
["ᛁ","Isa","Duraklama","Biraz yavaşla; netlik için zamana izin ver.","Hareketsizliği kalıcı sanma, uygun anı gözle."],
["ᛃ","Jera","Emek ve döngü","Düzenli emeğin sonuçlarını takip et.","Sonuçları zorlamak yerine sürdürülebilir ritmi koru."],
["ᛇ","Eihwaz","Direnç ve dönüşüm","Değişim sırasında temel değerlerine bağlı kal.","Eskiyi bırakırken acele etme; güvenli geçiş planla."],
["ᛈ","Perthro","Bilinmeyen ve olasılık","Bütün cevaplar henüz görünmüyor; merakını koru.","Tahminleri kesin bilgi gibi kabul etme."],
["ᛉ","Algiz","Korunma ve sınır","Sınırlarını belirle ve destek ağını güçlendir.","Her isteğe evet demek zorunda değilsin."],
["ᛊ","Sowilo","Açıklık ve canlılık","Hedefini görünür kıl ve enerjini ona yönelt.","Aşırı özgüvenle ayrıntıları gözden kaçırma."],
["ᛏ","Tiwaz","İlke ve kararlılık","Adil ve tutarlı olanı seç.","Kazanmak uğruna kendi değerlerinden uzaklaşma."],
["ᛒ","Berkano","Büyüme ve bakım","Yeni bir fikri sabırla besle.","Gelişim için kendine ve sürece bakım ver."],
["ᛖ","Ehwaz","Uyumlu ilerleme","Güvenilir işbirliğiyle ilerle.","Ortak hedef ve sorumlulukları netleştir."],
["ᛗ","Mannaz","Kendini tanıma","Kendi güçlü yanlarını ve kör noktalarını incele.","Başkalarıyla kıyaslamak yerine kendi gelişimine bak."],
["ᛚ","Laguz","Duygu ve sezgi","Duygularını fark et ve akışa alan aç.","Duygu yoğunken kararını biraz beklet."],
["ᛜ","Ingwaz","Olgunlaşma","Bir fikrin kök salması için zaman tanı.","Tamamlanmamış işi gereksiz yere aceleye getirme."],
["ᛞ","Dagaz","Yeni bakış","Bir konuyu farklı açıdan ele al.","Değişimi küçük ve uygulanabilir adımlarla başlat."],
["ᛟ","Othala","Kökler ve aidiyet","Sana güç veren değerleri ve bağları hatırla.","Geçmişten gelen kalıpların bugünkü seçimlerini yönetmesine izin verme."]
].map((x,i)=>({id:i+1,symbol:x[0],name:x[1],theme:x[2],upright:x[3],reversed:x[4]}));
const signs=[["Oğlak",20,1],["Kova",19,2],["Balık",20,3],["Koç",20,4],["Boğa",21,5],["İkizler",21,6],["Yengeç",22,7],["Aslan",23,8],["Başak",23,9],["Terazi",23,10],["Akrep",22,11],["Yay",22,12]];
function sunSign(month,day){const starts=[[1,20],[2,19],[3,20],[4,20],[5,21],[6,21],[7,22],[8,23],[9,23],[10,23],[11,22],[12,22]];let idx=month-1;if(day<starts[idx][1])idx=(idx+11)%12;return signs[idx][0];}
const signText={
"Koç":"Başlatma cesareti ve doğrudanlık öne çıkar. Acele etmeden dinlemeyi de seç.","Boğa":"Güven, istikrar ve somut adımlar önem kazanır. Değişime küçük alanlar aç.","İkizler":"Merak, öğrenme ve iletişim canlıdır. Dağılmamak için öncelik belirle.","Yengeç":"Aidiyet, bakım ve duygusal güven öne çıkar. Kendi sınırlarını da koru.","Aslan":"Yaratıcılık ve kendini ifade etme güçlenir. Takdir kadar işbirliğine de yer ver.","Başak":"Düzen, analiz ve fayda arayışı belirgindir. Mükemmeliyetçilikten uzak dur.","Terazi":"Uyum, adalet ve ortaklık temaları öne çıkar. Kendi kararını erteleme.","Akrep":"Derinlik, dönüşüm ve kararlılık dikkat çeker. Kontrol ihtiyacını yumuşat.","Yay":"Keşif, anlam ve öğrenme isteği yüksektir. Büyük hedefleri uygulanabilir parçalara böl.","Oğlak":"Sorumluluk ve uzun vadeli yapı kurma vurgusu taşır. Dinlenmeye de planında yer aç.","Kova":"Özgün fikirler ve toplumsal bakış öne çıkar. Fikirlerini gerçekçi adımlarla destekle.","Balık":"Hayal gücü ve empati belirgindir. Sezgini somut bilgilerle dengele."};
function phase(date){const d=new Date(date+"T12:00:00Z");if(!Number.isFinite(d.getTime()))throw Error("Geçerli tarih gir.");const syn=29.530588853,known=Date.UTC(2000,0,6,18,14)/86400000,days=d.getTime()/86400000,age=((days-known)%syn+syn)%syn;const names=["Yeni Ay","Hilal (büyüyen)","İlk Dördün","Şişkin Ay (büyüyen)","Dolunay","Şişkin Ay (küçülen)","Son Dördün","Hilal (küçülen)"];const idx=Math.floor((age/syn)*8+.5)%8;return {name:names[idx],age:Math.round(age*10)/10,illumination:Math.round((1-Math.cos(2*Math.PI*age/syn))/2*100)};}
function pick(arr,count,rng=Math.random){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,count);}
function angelReading(count=3,rng=Math.random){if(![1,3,5].includes(count))throw Error("1, 3 veya 5 kart seç.");return pick(angelDeck,count,rng);}
function runeReading(count=3,rng=Math.random){if(![1,3,5].includes(count))throw Error("1, 3 veya 5 rün seç.");return pick(runes,count,rng).map((r,i)=>({...r,orientation:rng()<.5?"upright":"reversed",position:["Geçmiş / kök","Şimdi / durum","Olası yön","Dikkat edilmesi gereken","Destekleyici adım"][i]}));}
function yesNoReading(question,rng=Math.random){if(String(question||"").trim().length<4)throw Error("Lütfen biraz daha açık bir soru yaz.");const cards=[["EVET","İlerlemek için uygun bir açıklık var. Yine de koşulları kontrol ederek adım at."],["HAYIR","Şu an durup yeniden değerlendirmek daha iyi olabilir. Bu yanıtı kesin hüküm değil, düşünme daveti say."],["BEKLE","Koşullar henüz net değil. Biraz daha bilgi edinip tekrar değerlendir."],["KOŞULLU EVET","Olumlu bir ihtimal var; ancak sınırları ve sorumlulukları netleştir."],["KOŞULLU HAYIR","Mevcut biçimiyle uygun görünmüyor. Şartlar değişirse yeniden bakabilirsin."]];return {question:String(question).trim(),...cards[Math.floor(rng()*cards.length)]};}
function astroReading(date){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date||""));if(!m)throw Error("Doğum tarihini gir.");const month=+m[2],day=+m[3],d=new Date(Date.UTC(+m[1],month-1,day));if(d.getUTCMonth()!==month-1||d.getUTCDate()!==day)throw Error("Geçerli doğum tarihi gir.");const sign=sunSign(month,day);return {sign,text:signText[sign],note:"Bu bölüm yalnızca Güneş burcunu temel alan genel ve sembolik bir yorumdur. Yükselen ve doğum haritası için kesin doğum saati ve doğum yeri gerekir."};}
return Object.freeze({angelDeck:Object.freeze(angelDeck),runes:Object.freeze(runes),angelReading,runeReading,yesNoReading,astroReading,moonReading(date){const p=phase(date);return {...p,message:({ "Yeni Ay":"Niyetini sadeleştir ve yeni bir başlangıç için küçük bir adım seç.","Hilal (büyüyen)":"Yeni fikrini besle; düzenli ve küçük ilerlemelere odaklan.","İlk Dördün":"Karşına çıkan engeli parçalara ayır ve uygulanabilir bir karar ver.","Şişkin Ay (büyüyen)":"Tamamlanmaya yaklaşan işlerini gözden geçir; ayrıntıları düzelt.","Dolunay":"Neyi tamamladığını ve neyi bırakmak istediğini fark et.","Şişkin Ay (küçülen)":"Sonuçları değerlendir; artık işine yaramayan yükleri azalt.","Son Dördün":"Düzenleme ve sadeleşme için alan aç.","Hilal (küçülen)":"Dinlen, toparlan ve yeni döngü öncesi kendine zaman tan."})[p.name],note:"Ay evresi yaklaşık astronomik hesaplamadır; sembolik yorum kişisel farkındalık içindir."};}});
})(typeof globalThis!=="undefined"?globalThis:this);
