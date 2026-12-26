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
const signs=["Kova","Balık","Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak"];
function sunSign(month,day){const starts=[[1,20],[2,19],[3,20],[4,20],[5,21],[6,21],[7,22],[8,23],[9,23],[10,23],[11,22],[12,22]];let idx=month-1;if(day<starts[idx][1])idx=(idx+11)%12;return signs[idx];}
const signText={
"Koç":"Başlatma cesareti ve doğrudanlık öne çıkar. Acele etmeden dinlemeyi de seç.","Boğa":"Güven, istikrar ve somut adımlar önem kazanır. Değişime küçük alanlar aç.","İkizler":"Merak, öğrenme ve iletişim canlıdır. Dağılmamak için öncelik belirle.","Yengeç":"Aidiyet, bakım ve duygusal güven öne çıkar. Kendi sınırlarını da koru.","Aslan":"Yaratıcılık ve kendini ifade etme güçlenir. Takdir kadar işbirliğine de yer ver.","Başak":"Düzen, analiz ve fayda arayışı belirgindir. Mükemmeliyetçilikten uzak dur.","Terazi":"Uyum, adalet ve ortaklık temaları öne çıkar. Kendi kararını erteleme.","Akrep":"Derinlik, dönüşüm ve kararlılık dikkat çeker. Kontrol ihtiyacını yumuşat.","Yay":"Keşif, anlam ve öğrenme isteği yüksektir. Büyük hedefleri uygulanabilir parçalara böl.","Oğlak":"Sorumluluk ve uzun vadeli yapı kurma vurgusu taşır. Dinlenmeye de planında yer aç.","Kova":"Özgün fikirler ve toplumsal bakış öne çıkar. Fikirlerini gerçekçi adımlarla destekle.","Balık":"Hayal gücü ve empati belirgindir. Sezgini somut bilgilerle dengele."};
function phase(date){
 const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date||""));
 if(!m)throw Error("Geçerli tarih gir.");
 const year=+m[1],month=+m[2],day=+m[3],d=new Date(Date.UTC(year,month-1,day,12));
 if(d.getUTCFullYear()!==year||d.getUTCMonth()!==month-1||d.getUTCDate()!==day)throw Error("Geçerli tarih gir.");
 const syn=29.530588853,known=Date.UTC(2000,0,6,18,14)/86400000,days=d.getTime()/86400000,age=((days-known)%syn+syn)%syn;
 const names=["Yeni Ay","Hilal (büyüyen)","İlk Dördün","Şişkin Ay (büyüyen)","Dolunay","Şişkin Ay (küçülen)","Son Dördün","Hilal (küçülen)"],idx=Math.floor((age/syn)*8+.5)%8;
 return {name:names[idx],index:idx,age:Math.round(age*10)/10,illumination:Math.round((1-Math.cos(2*Math.PI*age/syn))/2*100)};
}
function pick(arr,count,rng=Math.random){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,count);}
const angelTopicLines={
general:["Bugün hangi sorumluluğun gerçekten sana ait olduğunu ayırman, enerjini doğru yere yöneltir.","İç huzurunu korumak için beklentilerini sadeleştirmen ve kendine de anlayış göstermen gerekiyor.","Bir süredir ertelediğin küçük adım, düşündüğünden daha fazla rahatlık sağlayabilir.","Karar verirken hızlı sonucu değil, uzun vadede sana iyi gelecek düzeni de düşün.","Çevrenden gelen desteği fark et; her şeyi tek başına çözmek zorunda değilsin.","Eski bir alışkanlığı bırakmak için tutarlı bir başlangıç yeterli.","Önceliklerini belirlemek, dağınık görünen konuları yönetilebilir hâle getirebilir.","Bir konuşma veya farkındalık, olaylara baktığın açıyı yumuşatabilir.","Sabır göstermek kadar gerektiğinde sınır koymak da ilerlemenin parçasıdır.","Tamamladığın işleri küçümseme; deneyimin bir sonraki aşamaya taşınacak.","Bütün yolu bilmen gerekmiyor; sıradaki dürüst ve uygulanabilir adımı seç."],
love:["İlişkilerde karşılıklı emek, güzel sözlerden daha güçlü bir güven zemini oluşturur.","Kalbini açarken kendi ihtiyaçlarını ve kişisel sınırlarını da görünür kıl.","Beklediğin yakınlaşma için önce ne hissettiğini açıkça anlaman ve ifade etmen önemli.","Geçmişten kalan kırgınlık bugünkü iletişimi gölgeliyorsa bunu nazikçe konuş.","Bir bağın güçlenmesi için iki tarafın da dinlemeye ve sorumluluk almaya istekli olması gerekir.","Yalnızsan yeni bir tanışmaya hazırlanırken kendi değerlerinden ödün vermemeyi hatırla.","Belirsizlik varsa varsayım kurmak yerine sakin ve doğrudan bir konuşma seç.","Sevgi vermek kadar sevgi ve ilgi kabul edebilmek de ilişkinin dengesini belirler.","Birbirinize alan tanımak, yakınlığı daha sağlıklı hâle getirebilir.","Eski bir döngüyü tekrarlamamak için sözlerden çok davranışların sürekliliğine bak.","Kalbinin istediğiyle ilişkinin gerçek koşullarını birlikte değerlendir."],
money:["Gelir ve giderlerini görünür kılmak, hangi küçük düzenlemenin rahatlama sağlayacağını gösterebilir.","Bir fırsatı değerlendirirken getirisinin yanında zaman, emek ve masrafları da hesaba kat.","Biriken yükleri tek seferde çözmeye çalışma; öncelikli ödemeleri sıraya koy.","Harcamalarda kısa süreli rahatlama ile uzun vadeli güvence arasındaki dengeyi gözet.","Emek verdiğin işin karşılığını konuşurken beklentini ve koşullarını açıkça belirt.","Yeni bir kazanç fikrini önce küçük ölçekte denemek, gereksiz risk almadan öğrenmeni sağlar.","Yardım ve paylaşım konularında kendi bütçeni zorlamayan sınırlar belirle.","Bekleyen maddi konuyu netleştirmek için belge, tarih ve anlaşma ayrıntılarını kontrol et.","Kaynaklarını tek seçeneğe bağlamak yerine alternatifleri karşılaştır.","Sabırlı ve düzenli plan, dağınık görünen maddi hedefleri ulaşılabilir kılabilir.","Bugün para konusunda kontrol edebildiğin bir ayrıntıyı düzene sok."],
work:["İş hayatında görünür olmak için katkını somut örneklerle anlatmaktan çekinme.","Yeni görev veya fırsat gelirse sorumlulukları, zamanı ve beklentileri baştan netleştir.","Bir işi küçük aşamalara bölmek kaliteyi ve sürdürülebilir ritmi destekler.","İlerlemek için eksik kalan bir beceriyi belirleyip geliştirmeye odaklan.","İşbirliğinde görev paylaşımının açık olması, sonradan doğabilecek yükleri azaltır.","Değişiklik düşünüyorsan seçenekleri, koşulları ve gerçekçi imkanlarını karşılaştır.","Yoğunluk içinde dinlenmeye yer açmak, uzun vadeli verimini korur.","Bekleyen görüşme veya başvuru varsa nazik ve net bir takip adımı atabilirsin.","Deneyimini küçümseme; geçmişte çözdüğün sorunlar yetkinliğinin kanıtıdır.","Karar verirken unvanın yanında çalışma ortamını ve dengeyi de değerlendir.","Hedefine ulaşmak için bugün tamamlayabileceğin tek bir somut işi seç."]
};
const angelSpreadPositions={1:["Kalbinin ana mesajı"],3:["Geride kalan etki","Şu anın rehberliği","Önündeki destekleyici adım"],5:["Temel enerji","Geçmişten taşınan etki","Şu an güç kazanan konu","Dikkat edilmesi gereken","İleriye taşıyacağın adım"]};
function angelReading(count=3,rng=Math.random,topic="general"){
 if(![1,3,5].includes(count))throw Error("1, 3 veya 5 kart seç.");
 const selected=pick(angelDeck,count,rng),focus=angelTopicLines[topic]?topic:"general",positions=angelSpreadPositions[count];
 return selected.map((card,i)=>{
  const previous=selected[i-1],interpretation=card.message+" "+angelTopicLines[focus][(card.id-1)%11];
  const bridge=previous
   ?"Bir önceki kartın "+previous.name.toLocaleLowerCase("tr-TR")+" teması, burada "+card.name.toLocaleLowerCase("tr-TR")+" yaklaşımıyla yeni bir yön kazanıyor."
   :"Bu ilk kart, açılımın geri kalanını okuyacağımız ana temayı kuruyor.";
  const closing=i===selected.length-1
   ?"Bu açılımın ortak çizgisi "+selected.map(item=>item.name).join(", ")+" temalarını bir araya getiriyor. "+card.guidance+" Bugün bu mesajı hayatına taşımanın en iyi yolu, sana anlamlı gelen tek bir küçük adımı seçmek."
   :"";
  return {...card,position:positions[i],topic:focus,interpretation,bridge,closing};
 });
}
const runeTopicLines={
general:["Sürecin tamamını kontrol etmeye çalışma; bugün etkileyebileceğin adımı belirle.","Bir kararın arkasındaki gerçek ihtiyacı fark etmek, gereksiz karmaşayı azaltır.","Güçlü kalmak kadar gerektiğinde destek istemek de dayanıklılığın parçasıdır.","Yeni bir yön seçmeden önce elindeki bilgileri ve eksik kalan noktaları ayır.","Düzenli emek, kısa süreli yoğun çabadan daha kalıcı sonuçlar oluşturabilir.","Kendi değerlerinle uyumlu olmayan beklentileri yeniden gözden geçir.","Bir duraklama, vazgeçiş değil daha sağlam bir yön belirleme fırsatı olabilir.","Önündeki değişime esneklikle yaklaş; küçük adımların etkisini küçümseme."],
love:["İlişkide karşılıklılığı sözlerden çok tutarlı davranışlarla değerlendir.","Duygularını saklamak yerine doğru zamanda açık ve sakin biçimde ifade et.","Yakınlık kurarken kişisel sınırlarını korumak bağın sağlığını destekler.","Geçmişteki bir kırgınlığın bugünkü iletişimi yönetmesine izin verme.","Birlikte ilerlemek için iki tarafın da sorumluluğu ve beklentiyi netleştirmesi gerekir.","Belirsizlikte varsayım üretmek yerine doğrudan konuşmayı seç.","Sevgi kadar güven, saygı ve ortak emek de ilişkinin temelini oluşturur.","Yeni bir başlangıç düşünüyorsan önce eski döngüden ne öğrendiğini fark et."],
money:["Maddi kaynaklarını ve zorunlu giderlerini netleştirerek öncelik sırası oluştur.","Bir kazanç ihtimalini değerlendirirken maliyet, zaman ve riskleri birlikte hesapla.","Acele harcama veya borç kararından önce koşulları dikkatle karşılaştır.","Düzenli birikim ve planlı ödeme, dağınık kaygıları daha yönetilebilir kılar.","Emek verdiğin işin karşılığını ve anlaşma şartlarını açıkça konuş.","Yeni bir gelir fikrini küçük ölçekte sınamak, büyük risk almadan öğrenmeni sağlar.","Kaynaklarını tek seçeneğe bağlama; güvenilir alternatifleri araştır.","Bugün bütçende kontrol edebileceğin bir ayrıntıyı düzene sok."],
work:["İş hedefini küçük ve ölçülebilir adımlara bölerek ilerlemeni görünür kıl.","Görev ve sorumlulukların sınırlarını baştan netleştirmek gereksiz yükleri azaltır.","Deneyimini somut örneklerle anlat; geçmişte çözdüğün sorunları küçümseme.","Yeni bir fırsatta unvan kadar çalışma koşullarını ve sürdürülebilirliği de değerlendir.","İşbirliğinde açık iletişim ve adil görev paylaşımı belirleyici olacaktır.","Eksik gördüğün bir beceriyi seçip düzenli biçimde geliştirmeye odaklan.","Bekleyen başvuru veya görüşme için nazik, kısa ve net bir takip yapabilirsin.","Yoğunluk içinde dinlenmeye yer açmak uzun vadeli verimini korur."]
};
const runeSpreadPositions={
1:["Ana rün mesajı"],
3:["Geçmiş / kök","Şimdi / durum","Olası yön"],
5:["Kök / geçmiş","Mevcut durum","Olası yön","Dikkat / sınav","Destekleyici adım"]
};
function runeReading(count=3,rng=Math.random,topic="general"){
 if(![1,3,5].includes(count))throw Error("1, 3 veya 5 rün seç.");
 const selected=pick(runes,count,rng),focus=runeTopicLines[topic]?topic:"general",positions=runeSpreadPositions[count];
 return selected.map((r,i)=>{
  const orientation=rng()<.5?"upright":"reversed",previous=selected[i-1];
  const core=orientation==="upright"?r.upright:r.reversed;
  const interpretation=core+" "+runeTopicLines[focus][(r.id-1)%8];
  const bridge=previous
   ?"Önceki rünün "+previous.name+" teması, "+r.name+" ile birlikte açılımın sonraki aşamasına bağlanıyor."
   :"İlk rün, açılımın temel sorusunu ve üzerinde durulacak ana temayı gösteriyor.";
  const closing=i===selected.length-1
   ?"Bu açılım "+selected.map(item=>item.name).join(", ")+" rünlerinin ortak temasını bir araya getiriyor. "+core+" Bu mesajı günlük yaşamına taşımak için bugün uygulayabileceğin tek bir somut adım belirle."
   :"";
  return {...r,orientation,position:positions[i],topic:focus,interpretation,bridge,closing};
 });
}
const yesNoTopicCopy={
general:{
messages:[
["Sorunun yönü ilerlemeye açık görünüyor; sakin ve planlı bir başlangıç yapabilirsin.","Önündeki seçeneklerden biri sana alan açabilir; ilk adımı ölçülü at."],
["Mevcut şartlar istediğin sonucu desteklemiyor; önce eksik kalan noktayı düzelt.","Aynı yöntemle devam etmek yerine koşulları değiştirmen daha iyi olabilir."],
["Henüz yeterli açıklık yok; biraz daha bilgi toplamak kararını güçlendirecek.","Acele etmeden beklemek, daha doğru seçeneği görmene yardımcı olabilir."],
["Olumlu bir ihtimal var; ancak sınırları ve sorumlulukları netleştirmen gerekiyor.","İlerleyebilirsin, fakat önce küçük bir deneme ve açık bir plan yap."],
["Şu anki biçimiyle zorlayıcı görünüyor; şartlar değişmeden yükü artırma.","Bu seçeneği şimdilik geriye alıp daha uygun bir yol araştır."]
],
guidance:["İlk adımı küçük tut ve sonucu gözlemle.","Seni zorlayan koşulu açıkça belirle.","Karar için eksik olan bilgiyi tamamla.","Olumlu koşulları ve sınırlarını yazılı hâle getir.","Sana maliyet çıkaran noktayı değiştirmeden ilerleme."]
},
love:{
messages:[
["Karşılıklı ilgi ve açık iletişim gelişme alanı yaratabilir; duygularını dürüstçe ifade et.","Yakınlaşma ihtimali var; küçük ama samimi bir iletişim adımı atabilirsin."],
["İlişkide ihtiyaçların karşılanmıyorsa kendini zorlamadan bunu kabul et.","Tek taraflı çaba seni yoruyorsa mevcut biçimde devam etmek doğru görünmüyor."],
["Duygular veya niyetler henüz net değil; karşı tarafın davranışlarını gözlemlemek için zaman tanı.","Bir konuşma için doğru zemini hazırlamak, acele cevap aramaktan daha yararlı olabilir."],
["Yakınlaşma mümkün; ancak beklentileri ve sınırları karşılıklı konuşmak önemli.","Olumlu bir adım atılabilir, fakat iki tarafın da emek vermesi gerekiyor."],
["Tek taraflı emek veya belirsizlik sürüyorsa önce kendini koruyan bir sınır belirle.","Şu an geri çekilip ilişkinin sana nasıl hissettirdiğini değerlendirmek daha iyi olabilir."]
],
guidance:["Duygunu açıkça söyle ve karşı tarafı da dinle.","Sözlerle davranışların tutarlılığını karşılaştır.","Beklentiyi varsaymak yerine konuşarak netleştir.","Karşılıklı emek ve sınırları birlikte belirle.","Kendi değerinden ve ihtiyaçlarından vazgeçme."]
},
money:{
messages:[
["Planlı ilerlersen maddi açıdan fırsat yaratabilecek bir seçenek var; rakamları netleştir.","Gelir veya ödeme konusunda olumlu bir yol açılabilir; önce bütçeni hesapla."],
["Maliyetler ve mevcut yükler bu adımı şu an desteklemiyor; yeni bir borç ekleme.","Bu koşullarda beklenen kazanç, üstleneceğin riske değmeyebilir."],
["Bütçe, ödeme tarihi veya anlaşma ayrıntıları netleşmeden karar verme.","Biraz daha bilgi ve karşılaştırma yapmak maddi riskini azaltır."],
["Kazanç ihtimali var; ancak miktar, süre ve masrafları baştan netleştir.","Adım atabilirsin; önce küçük ölçekte dene ve ödeme koşullarını yazılı al."],
["Riskler ve belirsiz maliyetler ağır basıyor; mevcut teklifi yeniden değerlendir.","Şartlar değişmeden para bağlamak veya taahhüt vermek doğru görünmüyor."]
],
guidance:["Gelir, gider ve olası masrafları birlikte hesapla.","Yeni yük almadan önce mevcut ödemeleri sırala.","Faiz, vade ve ek masrafları kontrol et.","Koşulları yazılı netleştir ve küçük adımla ilerle.","Kaybetmeyi göze alamayacağın parayı riske atma."]
},
work:{
messages:[
["Deneyimini gösterebileceğin bir fırsat doğabilir; başvurunu veya görüşmeni somut örneklerle destekle.","İş konusunda ilerleme ihtimali var; yetkinliğini açıkça anlatan bir adım at."],
["Mevcut koşullar beklentini karşılamıyor; yalnızca umutla hareket etme.","Bu görev veya iş ortamı şu an sana uygun görünmüyor; alternatifleri değerlendir."],
["Başvuru, görev tanımı veya çalışma koşulları henüz net değil; bilgi toplamaya devam et.","Bir görüşme veya karar öncesinde şartların açıklığa kavuşmasını bekle."],
["Fırsat değerlendirilebilir; ancak ücret, görev ve çalışma düzenini önceden konuş.","Olumlu bir adım atabilirsin; beklentileri ve sorumlulukları baştan belirle."],
["Beklentiler ve sunulan koşullar arasında önemli fark var; kabul etmeden önce yeniden düşün.","Şartlar iyileşmeden karar vermek seni gereksiz yere zorlayabilir."]
],
guidance:["Deneyimini ve katkını örneklerle anlat.","Görev ve çalışma şartlarını dikkatle incele.","Eksik bilgileri görüşmeden önce sor.","Ücret, zaman ve sorumlulukları netleştir.","Sana uygun olmayan koşulları kabul etmek zorunda değilsin."]
}
};
const yesNoTopicLabels={general:"Genel yaşam",love:"Aşk ve ilişkiler",money:"Maddiyat",work:"İş ve kariyer"};
function classifyYesNoTopic(question){
 const q=String(question||"").toLocaleLowerCase("tr-TR");
 if(/aşk|ilişki|sevgili|evlilik|eşim|barış|ayrıl|gönül|sevdiğim|flört/.test(q))return "love";
 if(/para|borç|ödeme|maaş|gelir|maddi|kazanç|bütçe|fatura|kredi/.test(q))return "money";
 if(/kariyer|başvuru|meslek|çalışma|terfi|patron|işyeri|(^|\s)iş(e|im|te|ten)?(\s|$)/.test(q))return "work";
 return "general";
}
function yesNoReading(question,rng=Math.random,selectedTopic){
 const clean=String(question||"").trim();
 if(clean.length<4)throw Error("Lütfen biraz daha açık bir soru yaz.");
 const allowedTopics=["general","love","money","work"];
 const topic=allowedTopics.includes(selectedTopic)?selectedTopic:classifyYesNoTopic(clean),answerIndex=Math.min(4,Math.floor(Math.max(0,rng())*5)),variant=Math.min(1,Math.floor(Math.max(0,rng())*2));
 const answers=["EVET","HAYIR","BEKLE","KOŞULLU EVET","KOŞULLU HAYIR"],copy=yesNoTopicCopy[topic];
 return {question:clean,topic,topicLabel:yesNoTopicLabels[topic],answer:answers[answerIndex],message:copy.messages[answerIndex][variant],guidance:copy.guidance[answerIndex]};
}
const astroTopicLines={
general:[
"Farklı düşünme gücünü somut bir plana dönüştürdüğünde fikirlerin daha kolay karşılık bulur.",
"Sezgini dinle, fakat önemli bir konuda bilgileri ve koşulları da kontrol et.",
"Öne çıkma isteğini küçük ama net bir başlangıçla destekle; acele kararları azalt.",
"Sağlamlık arayışını korurken yeni bir yönteme de yer aç.",
"Merakını tek bir önceliğe yöneltirsen dağılmadan ilerleyebilirsin.",
"Yakın çevrenin ihtiyaçları kadar kendi duygusal alanını da gözet.",
"Yaratıcılığını paylaş; başkalarının katkısına da açık kal.",
"Ayrıntıları düzenlerken büyük resmi gözden kaçırma.",
"Başkalarıyla uyum kurarken kendi kararını erteleme.",
"Derinlemesine düşündüğün konuyu uygulanabilir bir adıma indir.",
"Yeni deneyimlere açık ol, ancak hedefini gerçekçi parçalara böl.",
"Uzun vadeli planını sürdürülebilir bir tempoyla ilerlet."
],
love:[
"İlişkide arkadaşlık ve zihinsel paylaşım, yakınlığı güçlendiren anahtar olabilir.",
"Şefkat gösterirken kendi ihtiyaçlarını da açıkça dile getir.",
"İçinden geçeni doğrudan ama karşı tarafı dinleyerek anlat.",
"Güven ve tutarlılık, romantik sözlerden daha belirleyici olacak.",
"İletişimi canlı tut; yanlış anlaşılmaları konuşarak çöz.",
"Yakınlık kurarken geçmişten taşıdığın hassasiyetleri fark et.",
"İlgi beklediğin kadar karşı tarafa da içten takdir göster.",
"Küçük ve düzenli davranışlar, büyük vaatlerden daha çok güven verir.",
"Karşılıklı beklentileri dengelemek için açık bir konuşma yap.",
"Derin duyguları kontrol etmeye çalışmak yerine güvenli biçimde paylaş.",
"Özgürlük ihtiyacınla birlikte olmanın sorumluluğunu dengede tut.",
"İlişkinin geleceğini konuşurken ortak hedefleri ve gerçek koşulları birlikte değerlendir."
],
money:[
"Yeni bir gelir fikrini önce küçük ölçekte deneyerek uygulanabilirliğini ölç.",
"Harcamalarını gözden geçir; duygusal alışveriş ile gerçek ihtiyacı ayır.",
"Hızlı karar vermeden önce fiyat, koşul ve olası maliyetleri karşılaştır.",
"Bütçende istikrar sağlayacak düzenli bir plan oluştur.",
"Birden fazla seçeneği araştır, ancak kararını dağınık bırakma.",
"Güvence ihtiyacını karşılamak için zorunlu giderleri ve öncelikleri netleştir.",
"Yeteneklerini gelire dönüştürebilecek seçenekleri gerçekçi biçimde değerlendir.",
"Kayıt tutmak ve küçük masrafları izlemek bütçenin kontrolünü kolaylaştırır.",
"Ortak para konularında beklentileri ve sorumlulukları açıkça konuş.",
"Borç ve taahhütleri dikkatle incele; belirsiz şartları netleştirmeden ilerleme.",
"Yeni kazanç yollarını araştırırken riskleri ve harcayacağın zamanı da hesaba kat.",
"Uzun vadeli maddi hedefini aylık ve haftalık adımlara böl."
],
work:[
"Farklı yaklaşımınla bir soruna yeni çözüm önerebilir, fikrini açıkça sunabilirsin.",
"Yaratıcı yönünü plan ve zaman yönetimiyle destekle.",
"Başlatmak istediğin işi net bir hedef ve ilk adımla somutlaştır.",
"Sabırlı ve düzenli emek, işte kalıcı ilerlemenin temelini oluşturur.",
"İletişim gücünü kullan; görüşmeleri ve görevleri net sonuçlara bağla.",
"Ekip içinde güven veren katkını görünür kıl, kendi sınırlarını da koru.",
"Liderlik ederken başkalarının önerilerine de yer aç.",
"Planlama ve ayrıntı becerini işleri sadeleştirmek için kullan.",
"İşbirliği içinde adil görev paylaşımını ve ortak beklentileri netleştir.",
"Derin odak gerektiren bir işi bölmeden tamamlamaya öncelik ver.",
"Öğrenme isteğini yeni bir beceri veya deneyimle besle.",
"Sistem kurma gücünü sürdürülebilir bir çalışma düzenine dönüştür."
]};
const astroPeriodLines={
daily:[
"Bugün bir fikri paylaşmak veya yeni bir bakış açısı denemek için uygun bir alan aç.",
"Bugünün temposunda dinlenme ve duygusal ihtiyaçlarına da yer ayır.",
"Bugün tek bir öncelik belirlemek enerjini daha verimli kullanmanı sağlar.",
"Bugün sağlam bir adım at; değişiklikleri aceleye getirmeden değerlendir.",
"Bugün iletişim ve öğrenme fırsatlarını seçerek kullan.",
"Bugün yakın çevrenle ilgilenirken kendi sınırlarını da hatırla.",
"Bugün kendini ifade et, fakat ekip çalışmasına da alan aç.",
"Bugün küçük bir düzenleme büyük bir rahatlık sağlayabilir.",
"Bugün ortak kararları netleştirmek ve denge kurmak öne çıkıyor.",
"Bugün yarım kalan bir konuyu derinlemesine ele alıp netleştirebilirsin.",
"Bugün yeni bir şey öğrenmek veya kısa bir plan yapmak iyi gelebilir.",
"Bugün önceliklerini sıraya koyup bir işi tamamlamaya odaklan."
],
weekly:[
"Hafta boyunca fikirlerini uygulanabilir bir plana dönüştürmek sana alan açacak.",
"Hafta boyunca duygusal yükleri paylaşmak ve kendine zaman ayırmak önemli.",
"Hafta boyunca hızlı başlangıçlarını sabırla sürdürürsen daha net sonuç alırsın.",
"Hafta boyunca maddi ve günlük düzenini güçlendiren küçük kararlar öne çıkacak.",
"Hafta boyunca görüşmeler, öğrenme ve bağlantılar yeni seçenekleri görünür kılabilir.",
"Hafta boyunca ev ve iş sorumlulukları arasında dengeli bir paylaşım kur.",
"Hafta boyunca yaratıcı bir katkını gösterebilir, ortak çalışmadan güç alabilirsin.",
"Hafta boyunca işleri sıraya koymak ve ayrıntıları tamamlamak rahatlatıcı olacak.",
"Hafta boyunca ortaklıklar ve uzlaşma gerektiren konulara zaman ayır.",
"Hafta boyunca bir meseleyi derinlemesine değerlendirip gereksiz yükleri azalt.",
"Hafta boyunca ufkunu genişleten bir görüşme veya öğrenme fırsatı çıkabilir.",
"Hafta boyunca uzun vadeli hedefini küçük ve düzenli adımlarla destekle."
],
monthly:[
"Ay boyunca özgün fikirlerini kalıcı bir projeye dönüştürmeye odaklan.",
"Ay boyunca sezgi ve gerçekçi değerlendirmeyi birlikte kullan; kendine bakım için alan bırak.",
"Ay boyunca başlattığın işleri sürdürülebilir bir tempoya oturt.",
"Ay boyunca maddi ve kişisel güven duygunu güçlendiren alışkanlıklar oluştur.",
"Ay boyunca yeni bilgiler ve bağlantılar arasından gerçekten işine yarayanları seç.",
"Ay boyunca aile, yakın çevre ve kişisel ihtiyaçlar arasında sağlıklı sınırlar kur.",
"Ay boyunca yeteneklerini görünür kılarken ortak hedeflere de katkı ver.",
"Ay boyunca sadeleşme, planlama ve düzenli emek sana verim kazandıracak.",
"Ay boyunca ilişkilerde ve işbirliklerinde adil, açık ve dengeli bir tutum geliştir.",
"Ay boyunca eski bir alışkanlığı dönüştürmek için kararlı ama ölçülü ilerle.",
"Ay boyunca yeni deneyimleri uzun vadeli hedeflerinle uyumlu hâle getir.",
"Ay boyunca emek verdiğin yapıyı gözden geçir ve gelecek dönem için sağlam bir plan hazırla."
]};
function astroReading(date,period="daily",topic="general"){
 const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date||""));
 if(!m)throw Error("Doğum tarihini gir.");
 const year=+m[1],month=+m[2],day=+m[3],d=new Date(Date.UTC(year,month-1,day));
 if(d.getUTCMonth()!==month-1||d.getUTCDate()!==day)throw Error("Geçerli doğum tarihi gir.");
 if(!astroPeriodLines[period])throw Error("Günlük, haftalık veya aylık yorum seç.");
 if(!astroTopicLines[topic])throw Error("Yorum konusunu seç.");
 const sign=sunSign(month,day),index=signs.indexOf(sign),periodLabels={daily:"Günlük yorum",weekly:"Haftalık yorum",monthly:"Aylık yorum"};
 return {sign,period,periodLabel:periodLabels[period],topic,text:signText[sign],focus:astroTopicLines[topic][index],periodText:astroPeriodLines[period][index]};
}
const moonMessages={
"Yeni Ay":"Niyetini sadeleştir ve yeni bir başlangıç için küçük bir adım seç.",
"Hilal (büyüyen)":"Yeni fikrini besle; düzenli ve küçük ilerlemelere odaklan.",
"İlk Dördün":"Karşına çıkan engeli parçalara ayır ve uygulanabilir bir karar ver.",
"Şişkin Ay (büyüyen)":"Tamamlanmaya yaklaşan işlerini gözden geçir; ayrıntıları düzelt.",
"Dolunay":"Neyi tamamladığını ve neyi bırakmak istediğini fark et.",
"Şişkin Ay (küçülen)":"Sonuçları değerlendir; artık işine yaramayan yükleri azalt.",
"Son Dördün":"Düzenleme ve sadeleşme için alan aç.",
"Hilal (küçülen)":"Dinlen, toparlan ve yeni döngü öncesi kendine zaman tan."
};
const moonIntentionGuidance={
"Yeni Ay":"Niyetini tek ve anlaşılır bir cümleye indir; ilk küçük adımı belirle.",
"Hilal (büyüyen)":"Niyetini destekleyen alışkanlığı düzenli biçimde besle.",
"İlk Dördün":"Niyetinin önündeki gerçek engeli tanımla ve çözebileceğin kısmı seç.",
"Şişkin Ay (büyüyen)":"İlerlemeni gözden geçir; eksik kalan ayrıntıyı tamamla.",
"Dolunay":"Niyetinle ilgili nelerin görünür hâle geldiğini değerlendir ve şükrettiğin noktayı fark et.",
"Şişkin Ay (küçülen)":"Artık işine yaramayan bir yükü veya alışkanlığı azalt.",
"Son Dördün":"Niyetini sadeleştir; tamamlanması gereken bir konuyu kapat.",
"Hilal (küçülen)":"Dinlenmeye ve toparlanmaya alan aç; yeni döngüye hazırlık yap."
};
const monthNames=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
function moonCalendar(date){
 const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date||""));
 if(!m)throw Error("Takvim için geçerli bir tarih gir.");
 const year=+m[1],month=+m[2],day=+m[3],check=new Date(Date.UTC(year,month-1,day));
 if(check.getUTCFullYear()!==year||check.getUTCMonth()!==month-1||check.getUTCDate()!==day)throw Error("Takvim için geçerli bir tarih gir.");
 const days=new Date(Date.UTC(year,month,0)).getUTCDate(),events=[];let previous=-1;
 for(let dayOfMonth=1;dayOfMonth<=days;dayOfMonth++){
  const iso=year+"-"+String(month).padStart(2,"0")+"-"+String(dayOfMonth).padStart(2,"0"),p=phase(iso);
  if(p.index!==previous){events.push({date:iso,day:dayOfMonth,name:p.name,illumination:p.illumination,message:moonMessages[p.name]});previous=p.index;}
 }
 return {year,month,monthLabel:monthNames[month-1]+" "+year,events};
}
function moonReading(date,view="daily",intention=""){
 const p=phase(date),cleanIntention=String(intention||"").trim();
 const intentionText=cleanIntention
  ?"Niyetin: "+cleanIntention+". "+moonIntentionGuidance[p.name]
  :"Bu evrenin rehberliğini kendi hedeflerinden birine bağlamak için küçük ve uygulanabilir bir adım seç.";
 if(view==="monthly"){
  const calendar=moonCalendar(date);
  return {...calendar,calendar:calendar.events,view,intention:cleanIntention,intentionText:"Bu ayın Ay döngüsünü takip et; her evrede sana iyi gelen bir adımı seç. "+(cleanIntention?"Niyetin: "+cleanIntention+".":"")};
 }
 if(view!=="daily")throw Error("Günlük veya aylık Ay görünümü seç.");
 return {...p,view,intention:cleanIntention,message:moonMessages[p.name],intentionText};
}
root.YaPaYCiNExtraFortunes=Object.freeze({angelDeck:Object.freeze(angelDeck),runes:Object.freeze(runes),angelReading,runeReading,yesNoReading,astroReading,moonReading,moonCalendar});
})(typeof globalThis!=="undefined"?globalThis:this);
