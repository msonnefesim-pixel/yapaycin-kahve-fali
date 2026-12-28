/* Sır Mührü — kişisel girdilerden cihaz üzerinde deterministik sembolik yorum üretir. */
(function(root){
"use strict";
const alphabet=[..."ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ"];
const themes={
1:{name:"Kıvılcım",core:"başlatma cesareti ve kendi yönünü seçme",shadow:"her şeyi tek başına taşımaya çalışma",advice:"Büyük bir değişimi tek hamlede çözme; ilk küçük adımı seç."},
2:{name:"Ayna",core:"duyarlılık, bağ kurma ve ince ayrıntıları fark etme",shadow:"başkalarının beklentilerini kendi sesinin önüne koyma",advice:"Bir karar vermeden önce kendi ihtiyacını da açıkça ifade et."},
3:{name:"Ses",core:"yaratıcılık, anlatım ve kendini görünür kılma",shadow:"aynı anda çok fazla yöne dağılma",advice:"Aklındaki fikirlerden birini seç ve tamamlanabilir bir adıma dönüştür."},
4:{name:"Temel",core:"sabır, düzen ve güvenilir bir yapı kurma",shadow:"alışılmış olana gereğinden fazla tutunma",advice:"Planını koru ama yeni bilgi geldiğinde yönünü güncelle."},
5:{name:"Eşik",core:"değişim, merak ve özgürlük ihtiyacı",shadow:"aceleyle karar verip devamını getirmeme",advice:"Seçeneklerini karşılaştır; özgürlüğünü koruyan sürdürülebilir yolu seç."},
6:{name:"Ocak",core:"koruyuculuk, sorumluluk ve aidiyet",shadow:"herkesin yükünü kendi üzerine alma",advice:"Destek olmakla bütün sorumluluğu üstlenmek arasındaki sınırı belirle."},
7:{name:"Derinlik",core:"araştırma, sezgisel düşünme ve iç gözlem",shadow:"fazla düşünürken harekete geçmeyi erteleme",advice:"İçgörünü küçük ve gerçek bir denemeyle sınamaya başla."},
8:{name:"Denge",core:"hedef, kaynak yönetimi ve kararlılık",shadow:"değerini yalnızca sonuçlarla ölçme",advice:"Hedefini belirlerken zamanını, enerjini ve imkânlarını da hesaba kat."},
9:{name:"Tamamlanış",core:"anlayış, deneyim ve bir dönemi kapatma",shadow:"geçmişte kalmış yükleri taşımayı sürdürme",advice:"Artık işine yaramayan bir alışkanlığı fark et ve ona yeni bir sınır koy."},
11:{name:"Sezgi",core:"ilham, hassasiyet ve güçlü gözlem",shadow:"her işarete kesin anlam yükleme",advice:"Sezgini dinle ama önemli kararlarını somut bilgiyle birlikte değerlendir."},
22:{name:"Mimar",core:"büyük fikirleri sağlam adımlara dönüştürme",shadow:"kusursuz başlangıcı bekleyerek gecikme",advice:"Büyük hedefini küçük, ölçülebilir ve uygulanabilir parçalara ayır."},
33:{name:"Şefkat",core:"öğreticilik, anlayış ve destek verme",shadow:"kendi ihtiyaçlarını sürekli erteleme",advice:"Başkalarına gösterdiğin özeni kendine de göstermeyi unutma."}
};
const themePool=[1,2,3,4,5,6,7,8,9,11,22,33];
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
turuncu:{tone:"canlılık ve üretim",light:"merakını, öğrenme isteğini ve yeni deneyimlere açıklığını temsil eder",balance:"enerjini tamamlayabileceğin hedeflere yöneltmek"},
 bordo:{tone:"kararlılık ve derin bağlılık",light:"önem verdiğin konularda sabırla ilerlemeyi ve güçlü bağları simgeler",balance:"kararlılığını esneklikle birlikte kullanmak"},
 sari:{tone:"neşe ve zihinsel canlılık",light:"merakını, öğrenme isteğini ve yeni fikirleri keşfetme arzusunu çağrıştırır",balance:"heyecanını uygulanabilir bir plana dönüştürmek"},
 bej:{tone:"sadelik ve güven",light:"gösterişten uzak, sağlam ve huzurlu seçimlere yönelmeyi hatırlatır",balance:"alışkanlıkların dışındaki fırsatlara da açık kalmak"},
 krem:{tone:"yumuşaklık ve dinginlik",light:"kendine nazik davranmayı ve karmaşayı azaltmayı simgeler",balance:"başkalarının ihtiyaçları kadar kendi isteklerine de yer vermek"},
 kahverengi:{tone:"köklülük ve dayanıklılık",light:"sabırla inşa etmeyi, güvenilir ilişkileri ve sağlam temelleri çağrıştırır",balance:"güvende kalırken yeniliğe de alan açmak"},
 gri:{tone:"tarafsızlık ve denge",light:"acele hüküm vermeden farklı yönleri değerlendirmeyi hatırlatır",balance:"kararsızlıkta uzun süre beklemek yerine ölçülü bir seçim yapmak"},
 lacivert:{tone:"odak ve bilgelik",light:"uzun vadeli düşünmeyi ve sakin bir kararlılıkla ilerlemeyi simgeler",balance:"hedefe odaklanırken duygularını da dikkate almak"},
 acikmavi:{tone:"ferahlık ve açık iletişim",light:"düşüncelerini sade biçimde ifade etmeye ve zihnini rahatlatmaya alan açar",balance:"her şeyi tek başına çözmeye çalışmamak"},
 mint:{tone:"tazelenme ve hafiflik",light:"yeni başlangıçlara küçük ve huzurlu adımlarla yaklaşmayı çağrıştırır",balance:"yenilenme isteğini istikrarlı bir alışkanlıkla desteklemek"},
 zeytinyesili:{tone:"sabır ve doğallık",light:"yavaş ama sağlam gelişen süreçlere güvenmeyi simgeler",balance:"beklemekle ertelemek arasındaki farkı gözetmek"},
 lila:{tone:"hayal gücü ve incelik",light:"yaratıcı düşünceye ve duygularını keşfetmeye alan açar",balance:"fikirlerini somut adımlarla desteklemek"},
 lavanta:{tone:"huzur ve içsel yenilenme",light:"kendine zaman ayırmayı ve zihinsel ferahlığı hatırlatır",balance:"dinlenirken önemli kararları gereksiz yere ertelememek"},
 fusya:{tone:"özgüven ve canlı ifade",light:"kendini saklamadan ortaya koyma ve yaratıcı cesaret temasını taşır",balance:"görünür olurken başkalarını da dinlemek"}
};
const nameTraits=[
["önce gözlemleyip sonra karar verme","ayrıntıları yakalama ve insanları dikkatle dinleme"],
["yeni bir yol açma cesareti","başladığın işi kendi yöntemince şekillendirme"],
["duyguları söze dökme ve anlaşılma ihtiyacı","yakınlık kurarken samimiyeti önemseme"],
["düzen kurma ve güvenilir adımlar atma","belirsizlikte sağlam bir dayanak arama"],
["değişime açık olma ve hareket alanı isteme","aynı yerde saydığını hissettiğinde yenilenme arama"],
["sevdiklerine sahip çıkma ve sorumluluk alma","verdiğin emeğin fark edilmesini isteme"],
["derine inme ve kolay ikna olmama","cevabını bulana kadar konuyu araştırma"],
["hedefe odaklanma ve kaynaklarını koruma","emeğinin karşılığını görme arzusu"],
["eski defterleri kapatıp hafifleme","yaşadıklarından anlam çıkarma becerisi"],
["ince sezgiler ve güçlü çağrışımlar","ortamdaki küçük değişimleri fark etme"],
["büyük resmi görme ve plan kurma","fikirleri somut bir düzene dönüştürme"],
["anlayış gösterme ve yol arkadaşlığı","başkasını dinlerken kendi sesini de koruma"]
];
const dateThemes=[
"başlangıç ve bağımsızlık","uyum ve işbirliği","ifade ve yaratıcılık","düzen ve sağlamlık",
"değişim ve esneklik","koruyuculuk ve aidiyet","derin düşünme ve araştırma","hedef ve sorumluluk",
"tamamlama ve sadeleşme","sezgi ve ilham","sabır ve yapı kurma","şefkat ve öğreticilik"
];
const dateMessages=[
"Bir süreci başlatmak için kusursuz koşulları beklemek yerine elindeki imkânla ilerlemek sana iyi gelebilir.",
"İnsanlarla kurduğun bağlarda karşılıklılık aramak, kendi sınırlarını korumana yardım eder.",
"İçinde tuttuğun bir fikri paylaşmak yeni bir kapı açabilir; sesini duyurmayı erteleme.",
"Sağlamlık senin için önemli; yine de planına küçük yenilikler eklemek gelişimini hızlandırabilir.",
"Değişim isteğini aceleye çevirmeden, adım adım uyguladığında daha kalıcı sonuç alabilirsin.",
"Yakınlarına destek olurken kendi dinlenme ve yenilenme ihtiyacını da hesaba kat.",
"Bir konuyu derinlemesine anlaman güçlü yanın; öğrendiklerini gerçek hayatta denemeyi de unutma.",
"Hedeflerini netleştirmek, enerjini dağılmadan kullanmana yardımcı olabilir.",
"Geçmişten kalan bir konuyu tamamlamak, önündeki seçenekleri daha rahat görmeni sağlayabilir.",
"İlk izlenimlerini dinle ama onları somut işaretlerle birlikte değerlendir.",
"Sabırla kurduğun düzen, küçük ve istikrarlı adımlarla güçlenebilir.",
"Şefkatini paylaşırken kendine ayırdığın yeri daraltmamaya dikkat et."
];
const numberThemes=[
"başlangıç ve cesaret","denge ve ölçülülük","merak ve keşif","plan ve kararlılık",
"özgürlük ve değişim","yakınlık ve sorumluluk","araştırma ve içgörü","hedef ve üretkenlik",
"tamamlama ve arınma","sezgi ve farkındalık","sabır ve inşa","şefkat ve paylaşım"
];
const numberMessages=[
"Bir süredir ertelediğin küçük bir başlangıcı seçmek bu dönemin anahtarı olabilir.",
"Kararlarında hem kendi ihtiyacını hem de karşı tarafın sınırlarını gözet.",
"Yeni bir şey öğrenmek veya farklı bir yöntem denemek bakışını tazeleyebilir.",
"Önceliklerini yazıya dökmek ve sıraya koymak zihnindeki kalabalığı azaltabilir.",
"Değişim arzusunu koru; fakat seni yoran değil güçlendiren seçeneğe yönel.",
"Yardım istemeyi de destek vermek kadar doğal gör.",
"Bir kararın arkasındaki nedeni araştır; acele cevap yerine sağlam bilgiye yaslan.",
"Emek verdiğin hedefi ölçülebilir küçük adımlara böl.",
"Bitmesi gerekeni tamamlamak, yeni bir başlangıca yer açabilir.",
"Sezgini not et ve zaman içindeki gerçek gelişmelerle karşılaştır.",
"İstikrarı büyük çıkışlarda değil, tekrar edebildiğin küçük alışkanlıklarda ara.",
"Paylaşımın karşılıklı olmasına ve kendi ihtiyaçlarının görünür kalmasına dikkat et."
];
const colorKey=value=>String(value||"").toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/[^a-z]/g,"");
function cleanName(value){return String(value||"").normalize("NFC").toLocaleUpperCase("tr-TR").replace(/[^A-ZÇĞİÖŞÜ]/g,"");}
function letterSum(value){return [...cleanName(value)].reduce((sum,ch)=>sum+(alphabet.indexOf(ch)+1),0);}
function digitSum(value){return String(value||"").replace(/\D/g,"").split("").reduce((sum,n)=>sum+Number(n),0);}
function reduce(value,master=true){let n=Number(value)||0;while(n>9&&!(master&&[11,22,33].includes(n)))n=String(n).split("").reduce((s,d)=>s+Number(d),0);return n;}
function hashText(value){let hash=2166136261;for(const ch of String(value||"")){hash^=ch.codePointAt(0);hash=Math.imul(hash,16777619);}return hash>>>0;}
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
 const name=String(input.name).trim().replace(/\s+/g," "),first=name.split(/\s+/)[0];
 const fullName=cleanName(name),nameHash=hashText(fullName+"|"+input.gender);
 const birthHash=hashText(input.birth),numberHash=hashText(favorite+"|"+input.birth+"|"+fullName);
 const colorId=colorKey(input.color),colorHash=hashText(colorId+"|"+fullName);
 const favoriteNumber=Number(favorite),normalizedNumber=favoriteNumber===0?0:reduce(favoriteNumber,false),dateCode=(d+m+y)%dateThemes.length;
 const profileSeed=hashText(fullName+"|"+input.birth+"|"+favorite+"|"+colorId+"|"+input.gender);
 const nameIndex=profileSeed%nameTraits.length,dateIndex=hashText(input.birth)%dateThemes.length;
 const numberIndex=normalizedNumber===0?9:(normalizedNumber-1)%9,colorIndex=colorHash%2;
 const nameTrait=nameTraits[nameIndex],birthTheme=dateThemes[dateIndex],numberTheme=normalizedNumber===0?"boş alan ve yeni başlangıç":numberThemes[numberIndex];
 const monthNames=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
 const birthLabel=d+" "+monthNames[m-1]+" "+y;
 const combined=profileSeed;
 const seal=themePool[combined%themePool.length],core=themes[seal];
 const personalReminders=["Bir konuda kararsız kaldığında, güvendiğin birinin bakışını dinleyip son kararı kendi ölçülerine göre verebilirsin.","Kendine ayırdığın zamanı da verdiğin emek kadar değerli gör.","Her şeyi aynı anda çözmek yerine, şu an gerçekten etkileyebileceğin konuya odaklan.","Bir ihtiyacını açıkça dile getirmek, ilişkilerinde daha sağlıklı bir denge kurmana yardımcı olabilir.","Fikrini değiştirmek gerektiğinde bunu geri adım değil, yeni bilgiyi değerlendirmek olarak görebilirsin.","Küçük ilerlemelerini fark etmek, uzun vadeli hedeflerine bağlı kalmanı kolaylaştırabilir.","Sana ait olmayan sorumlulukları ayırt etmek, enerjini önemli gördüğün alanlara ayırmanı sağlar.","Bir kararın sana uygun olup olmadığını anlamak için, başkalarının beklentilerinden önce kendi önceliklerine bak."];
 const nameFrames=[["Bu özellik sana farklı bir bakış kazandırabilir.","Dengeyi korumak için bu eğilimin seni gereğinden fazla yormasına izin verme."],["Bu yönün, insanlarla ve olaylarla kurduğun ilişkiye kendine özgü bir renk katabilir.","Yine de her durumda aynı yoğunlukta davranmak zorunda olmadığını hatırla."],["Bu eğilim doğru yerde kullanıldığında önemli bir dayanağa dönüşebilir.","Sana iyi gelmeyen noktada durup kendi sınırlarını yeniden belirleyebilirsin."],["Bu tarafın kararlarına kendine has bir derinlik katabilir.","Onu güçlü tutarken dinlenme ve destek alma ihtiyacını da ihmal etme."]];
 const nameFrame=nameFrames[profileSeed%nameFrames.length];
 const personalReminder=personalReminders[hashText(fullName+"|"+input.birth+"|"+favorite+"|"+colorId)%personalReminders.length];
 const nameText=first+", isminin sembolik izi "+nameTrait[0]+" temasını öne çıkarıyor. Sende "+nameTrait[1]+" yönü belirginleşebilir. "+nameFrame[0]+" "+nameFrame[1]+" "+personalReminder;
 const dateClosings=["Bu temayı kendi yaşamındaki kararlarla karşılaştır; sana uyan tarafını al, uymayanı bırak.","Bu tarih, geçmiş deneyimlerinden bugüne taşıdığın alışkanlıkları yeniden görmen için sembolik bir pencere açıyor.","Kendine şu soruyu sorabilirsin: Bu tema şu sıralar hayatımın hangi alanında karşılık buluyor?","Bu yorumu, önündeki dönemde hangi tutumu güçlendirmek istediğini düşünmek için kullan."];
 const dateText=birthLabel+" tarihinin kişisel hikâyendeki sembolik teması "+birthTheme+". "+dateMessages[dateIndex]+" "+dateClosings[hashText(input.birth+"|"+fullName)%dateClosings.length];
 const numberText=favoriteNumber===0?"Seçtiğin 0 sayısı, boş alan ve yeni başlangıç temasını taşıyor. Sıfır burada bir eksiklik değil; yeniden seçim yapabileceğin, yönünü belirleyebileceğin açık bir alanı simgeliyor. Küçük bir niyet belirleyip ona ilk adımı atmayı deneyebilirsin.":"Seçtiğin "+favoriteNumber+" sayısı, "+numberTheme+" temasını taşıyor. "+numberMessages[numberIndex]+" Bu sayı, önceliklerini belirlerken kendine hatırlatabileceğin kişisel bir işaret.";
 const colorLabel=String(input.color).trim().toLocaleLowerCase("tr-TR");
 const colorText="Seçtiğin "+colorLabel+" rengi, "+color.tone+" temasını çağrıştırıyor. "+(colorIndex===0?"Bu renk "+color.light+". Denge tarafında ise "+color.balance+".":"Bu rengin sana hatırlattığı denge noktası "+color.balance+". Aynı zamanda "+color.light+".");
 const synthesis="İsminin işaret ettiği "+nameTrait[0]+", doğum tarihinin "+birthTheme+" teması ve seçtiğin sayının "+numberTheme+" vurgusu aynı hikâyede buluşuyor. Sır Mührü'nün adı "+core.name+". Bu mühür sende "+core.core+" potansiyelini öne çıkarıyor. Gölge tarafı ise "+core.shadow+". Bu yorum bir kader hükmü değil; kendini farklı açılardan değerlendirebileceğin sembolik bir aynadır.";
 const futurePrompts=["Kendine ayıracağın küçük ama düzenli bir alan, bu temayı günlük yaşamında görünür kılabilir.","Bir sonraki adımını seçerken hem isteğini hem de elindeki gerçek imkânları birlikte değerlendir.","Bu mesajı tek seferlik büyük bir karar yerine, önümüzdeki günlerde deneyebileceğin küçük bir davranışa dönüştür.","Sana iyi gelen yönü güçlendirirken seni yoran alışkanlığı fark ettiğinde ona yeni bir sınır koy.","Kararını aceleye getirme; seçeneklerini yaz, önceliğini belirle ve uygulanabilir ilk adımı at.","Bu temanın hayatındaki karşılığını gözlemle; işe yarayanı sürdür, sana uymayanı değiştirmekten çekinme."];
 const future="Önündeki döneme dair mühür mesajı: "+core.advice+" "+futurePrompts[combined%futurePrompts.length]+" Bu yorum kesin bir kehanet değil; kendi kararlarını daha bilinçli vermene yardımcı olacak sembolik bir düşünme alanıdır.";
 const paragraphs=[nameText,dateText,numberText,colorText,synthesis,future];
 return Object.freeze({name:first,sealName:core.name,sealNumber:seal,nameCode:reduce(letterSum(name)),birthCode:reduce(digitSum(input.birth)),numberCode:reduce(favoriteNumber||9,false),colorTone:color.tone,reading:paragraphs.join("\n\n")});
}
root.YaPaYCiNSecretSeal=Object.freeze({analyze,letterSum,digitSum,reduce});
})(typeof globalThis!=="undefined"?globalThis:window);

/* Y203: date-derived themes, dedicated zero interpretation and polished personal guidance. */

/* Y205: removed repeated generic advice and added input-derived personal reminders. */
/* Y206: use full-profile and exact-date hashes to reduce repeated name/date passages across profiles. */
