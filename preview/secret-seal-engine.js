/* Sır Mührü — tamamen cihazda çalışan, kalıcı kayıt tutmayan sembolik yorum motoru. */
(function(root){
"use strict";
const alphabet=[..."ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ"];
const themes={
 1:{name:"Kıvılcım",core:"başlatma cesareti ve kendi yönünü seçme",shadow:"her şeyi tek başına taşımaya çalışma",advice:"Büyük bir değişimi tek hamlede çözmeye çalışma; ilk küçük adımı seç."},
 2:{name:"Ayna",core:"duyarlılık, bağ kurma ve ince ayrıntıları fark etme",shadow:"başkalarının beklentilerini kendi sesinin önüne koyma",advice:"Bir karar vermeden önce kendi ihtiyacını da yüksek sesle ifade et."},
 3:{name:"Ses",core:"yaratıcılık, anlatım ve kendini görünür kılma",shadow:"aynı anda çok fazla yöne dağılma",advice:"Aklındaki fikirlerden birini seç ve tamamlanabilir bir adıma dönüştür."},
 4:{name:"Temel",core:"sabır, düzen ve güvenilir bir yapı kurma",shadow:"alışılmış olana gereğinden fazla tutunma",advice:"Planını koru ama yeni bilgi geldiğinde yönünü güncellemeye açık ol."},
 5:{name:"Eşik",core:"değişim, merak ve özgürlük ihtiyacı",shadow:"aceleyle karar verip devamını getirmeme",advice:"Önündeki seçenekleri karşılaştır; özgürlüğünü koruyan sürdürülebilir yolu seç."},
 6:{name:"Ocak",core:"koruyuculuk, sorumluluk ve aidiyet",shadow:"herkesin yükünü kendi üzerine alma",advice:"Destek olmakla bütün sorumluluğu üstlenmek arasındaki sınırı belirle."},
 7:{name:"Derinlik",core:"araştırma, sezgisel düşünme ve iç gözlem",shadow:"fazla düşünürken harekete geçmeyi erteleme",advice:"İçgörünü küçük ve gerçek bir denemeyle sınamaya başla."},
 8:{name:"Denge",core:"hedef, kaynak yönetimi ve kararlılık",shadow:"değerini yalnızca sonuçlarla ölçme",advice:"Hedefini belirlerken zamanını, enerjini ve imkânlarını da hesaba kat."},
 9:{name:"Tamamlanış",core:"anlayış, deneyim ve bir dönemi kapatma",shadow:"geçmişte kalmış yükleri taşımayı sürdürme",advice:"Artık işine yaramayan bir alışkanlığı fark et ve ona yeni bir sınır koy."},
 11:{name:"Sezgi",core:"ilham, hassasiyet ve güçlü gözlem",shadow:"her işarete kesin anlam yükleme",advice:"Sezgini dinle ama önemli kararlarını somut bilgiyle birlikte değerlendir."},
 22:{name:"Mimar",core:"büyük fikirleri sağlam adımlara dönüştürme",shadow:"kusursuz başlangıcı bekleyerek gecikme",advice:"Büyük hedefini küçük, ölçülebilir ve uygulanabilir parçalara ayır."},
 33:{name:"Şefkat",core:"öğreticilik, anlayış ve destek verme",shadow:"kendi ihtiyaçlarını sürekli erteleme",advice:"Başkalarına gösterdiğin özeni kendine de göstermeyi unutma."}
};
const colors={
 mor:{tone:"içgörü ve hayal gücü",light:"semboller arasında bağ kurmana ve farklı ihtimalleri düşünmene alan açar",balance:"düşüncelerini somut adımlarla dengelemek"},
 siyah:{tone:"sınırlar ve içe dönüş",light:"gereksiz gürültüyü azaltıp neyin sana ait olduğunu ayırt etmeyi hatırlatır",balance:"kendini dünyadan tamamen soyutlamamak"},
 kirmizi:{tone:"cesaret ve hareket",light:"bekleyen kararları fark edip harekete geçme isteğini temsil eder",balance:"hızını ölçülü ve bilinçli kullanmak"},
 mavi:{tone:"ifade ve dinginlik",light:"duygularını daha açık anlatma ve zihnini sakinleştirme temasını taşır",balance:"söylediklerin kadar ihtiyaçlarını da dinlemek"},
 yesil:{tone:"yenilenme ve gelişim",light:"sabırla büyüyen süreçleri ve kendine yeni alan açmayı simgeler",balance:"değişime zaman tanımak"},
 beyaz:{tone:"sadelik ve açıklık",light:"karmaşayı azaltıp önceliklerini yeniden görmene yardımcı olan bir simgedir",balance:"her şeyin hemen netleşmesini beklememek"},
 altin:{tone:"özdeğer ve üretkenlik",light:"emeğinin karşılığını fark etme ve değerini sahiplenme temasını taşır",balance:"başarıyı yalnızca dış onayla ölçmemek"},
 gumus:{tone:"sezgi ve uyum",light:"ince ayrıntıları fark etme ve değişen koşullara uyum sağlama temasını taşır",balance:"hislerini gerçeklerle birlikte değerlendirmek"},
 pembe:{tone:"şefkat ve yakınlık",light:"kendine ve ilişkilerine daha yumuşak yaklaşmayı hatırlatır",balance:"şefkat gösterirken sınırlarını korumak"},
 turkuaz:{tone:"özgür ifade ve ferahlık",light:"yeni bakış açılarına ve açık iletişime yer açmayı simgeler",balance:"dağılmadan bir öncelik seçmek"},
 turuncu:{tone:"canlılık ve üretim",light:"merakını, öğrenme isteğini ve yeni deneyimlere açıklığını temsil eder",balance:"enerjini tamamlayabileceğin hedeflere yöneltmek"}
};
function cleanName(value){return String(value||"").normalize("NFC").toLocaleUpperCase("tr-TR").replace(/[^A-ZÇĞİÖŞÜ]/g,"");}
function letterSum(value){return [...cleanName(value)].reduce((sum,ch)=>sum+(alphabet.indexOf(ch)+1),0);}
function digitSum(value){return String(value||"").replace(/\D/g,"").split("").reduce((sum,n)=>sum+Number(n),0);}
function reduce(value,master=true){let n=Number(value)||0;while(n>9&&!(master&&[11,22,33].includes(n)))n=String(n).split("").reduce((s,d)=>s+Number(d),0);return n;}
function colorKey(value){return String(value||"").toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/İ/g,"i").replace(/[^a-z]/g,"");}
function analyze(input){
 if(!input||!cleanName(input.name))throw new TypeError("Adını yazmalısın.");
 if(!["Kadın","Erkek","Belirtmek istemiyorum"].includes(input.gender))throw new TypeError("Cinsiyet seçimini kontrol et.");
 const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(input.birth||""));
 if(!match)throw new TypeError("Doğum tarihini seçmelisin.");
 const y=+match[1],m=+match[2],d=+match[3],date=new Date(Date.UTC(y,m-1,d));
 if(date.getUTCFullYear()!==y||date.getUTCMonth()!==m-1||date.getUTCDate()!==d)throw new RangeError("Geçerli bir doğum tarihi gir.");
 const favorite=String(input.number??"0").trim();
 if(!/^\d{1,3}$/.test(favorite))throw new TypeError("En sevdiğin sayıyı rakamla yaz; yoksa 0 gir.");
 const color=colors[colorKey(input.color)];
 if(!color)throw new TypeError("Listeden bir renk seç.");
 const nameTotal=letterSum(input.name),birthTotal=digitSum(input.birth),favoriteNumber=Number(favorite);
 const nameCode=reduce(nameTotal),birthCode=reduce(birthTotal),numberCode=reduce(favoriteNumber||9,false);
 const seal=reduce(nameTotal+birthTotal+favoriteNumber+numberCode,false);
 const core=themes[seal]||themes[reduce(seal,false)];
 const secondary=themes[reduce(nameCode+birthCode,false)]||themes[1];
 const name=String(input.name).trim().replace(/\s+/g," ");
 const first=name.split(/\s+/)[0];
 const numberText=favoriteNumber===0?"0 sayısı, burada eksiklik değil; kişisel haritanda boşluk, başlangıç ve yeniden seçim sembolü olarak ele alınıyor.":"Seçtiğin "+favoriteNumber+" sayısı, kişisel haritanda tekrar eden tercihlerini ve karar verirken önem verdiğin ölçüyü temsil eden bir iz olarak okunuyor.";
 const dateText="Doğum tarihinin rakamları "+birthTotal+" toplamına, sadeleştirilmiş olarak "+birthCode+" koduna ulaşıyor. Bu sembolik kod "+(birthCode===7?"derin düşünme ve araştırma":birthCode===8?"hedef ve sorumluluk":birthCode===9?"tamamlama ve sadeleşme":birthCode===5?"değişim ve esneklik":birthCode===4?"düzen ve sağlamlık":birthCode===3?"ifade ve yaratıcılık":birthCode===2?"uyum ve işbirliği":birthCode===1?"başlangıç ve bağımsızlık":"denge ve paylaşım")+" temasını öne çıkarıyor.";
 const paragraphs=[
 first+", isminin harfleri "+nameTotal+" toplamına ve "+nameCode+" ana izine ulaşıyor. Bu iz, "+secondary.core+" temasını taşıyor. Güçlü yanın "+secondary.core+" olabilir; dikkat etmen gereken taraf ise "+secondary.shadow+".",
 dateText,
 numberText,
 "Seçtiğin "+String(input.color).toLocaleLowerCase("tr-TR")+" rengi, "+color.tone+" temasını çağrıştırıyor. Bu rengin haritandaki ışığı, "+color.light+". Denge noktası ise "+color.balance+".",
 "Bütün izler birleştiğinde Sır Mührü'nün adı "+core.name+". Bu mühür, sende "+core.core+" potansiyelini düşünmeye davet ediyor. Bunun gölge tarafı "+core.shadow+". Bu bir kader hükmü değil; kendini başka bir açıdan değerlendirmek için hazırlanmış sembolik bir aynadır.",
 "Önündeki döneme dair mühür mesajı: "+core.advice+" Bir işaret gördüğünde onu kesin bir kehanet gibi değil, kendi kararlarını daha bilinçli vermene yardımcı olan bir düşünme fırsatı olarak ele al."
 ];
 return Object.freeze({name:first,sealName:core.name,sealNumber:seal,nameCode,birthCode,numberCode,colorTone:color.tone,reading:paragraphs.join("\n\n")});
}
root.YaPaYCiNSecretSeal=Object.freeze({analyze,letterSum,digitSum,reduce});
})(typeof globalThis!=="undefined"?globalThis:window);
