/* Sır Mührü — tüm yorumlar cihaz üzerinde, girdilere bağlı ve deterministiktir. */
(function(root){
"use strict";
const alphabet=[..."ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ"];
const themes={
1:{name:"Kıvılcım",core:"başlatma cesareti ve kendi yönünü seçme",shadow:"her şeyi tek başına taşımaya çalışma",advice:"Büyük bir değişimi tek hamlede çözmeye çalışma; ilk küçük adımı seç.",story:"Kıvılcım, durağan görünen bir yerde ilk hareketi başlatan mühürdür. Sende bir fikri sahiplenip kendi yöntemince ilerletme isteğini öne çıkarır.",strength:"inisiyatif almak ve başlangıç enerjisi",practice:"Aklındaki hedef için bugün tamamlayabileceğin tek bir başlangıç adımı belirle.",closing:"İlk adımın küçük olabilir; yönünü sen seçtiğinde anlam kazanır."},
2:{name:"Ayna",core:"duyarlılık, bağ kurma ve ince ayrıntıları fark etme",shadow:"başkalarının beklentilerini kendi sesinin önüne koyma",advice:"Bir karar vermeden önce kendi ihtiyacını da açıkça ifade et.",story:"Ayna, ilişkilerdeki ince değişimleri ve insanın kendine söylemekte geciktiği gerçekleri görünür kılar. Başkalarını anlamak kadar kendi duygunu da duymak bu mührün ana çizgisidir.",strength:"empati, dikkat ve karşılıklı anlayış",practice:"Bir konuda evet ya da hayır demeden önce kendine gerçekten ne istediğini sor.",closing:"Kendine dürüstçe baktığında, başkalarıyla kurduğun bağ da berraklaşır."},
3:{name:"Ses",core:"yaratıcılık, anlatım ve kendini görünür kılma",shadow:"aynı anda çok fazla yöne dağılma",advice:"Aklındaki fikirlerden birini seç ve tamamlanabilir bir adıma dönüştür.",story:"Ses, içinde biriken düşüncelerin ifade bulmasını ve özgün yanının saklanmadan ortaya çıkmasını temsil eder. Söylediklerin kadar hangi sözü ne zaman seçtiğin de önem taşır.",strength:"yaratıcılık, iletişim ve ilham verme",practice:"Uzun süredir içinde tuttuğun bir fikri güvenli bir ortamda açıkça paylaş.",closing:"Kendi sesine yer açtığında, düşüncelerin de yolunu bulur."},
4:{name:"Temel",core:"sabır, düzen ve güvenilir bir yapı kurma",shadow:"alışılmış olana gereğinden fazla tutunma",advice:"Planını koru ama yeni bilgi geldiğinde yönünü güncelle.",story:"Temel, kalıcı olanı acele etmeden inşa etmenin mührüdür. Güven duygusunu düzen, emek ve tutarlılıkla besler; fakat sağlam durmak değişime kapanmak anlamına gelmez.",strength:"istikrar, sorumluluk ve plan kurma",practice:"Önemli bir hedefini küçük aşamalara ayır ve ilk aşamanın bitiş ölçüsünü belirle.",closing:"Sağlam bir yol, her gün atılan ölçülü adımlarla kurulur."},
5:{name:"Eşik",core:"değişim, merak ve özgürlük ihtiyacı",shadow:"aceleyle karar verip devamını getirmeme",advice:"Seçeneklerini karşılaştır; özgürlüğünü koruyan sürdürülebilir yolu seç.",story:"Eşik, bir dönemin alışkanlıklarıyla yeni bir ihtimal arasında durduğun anı anlatır. Merakını canlı tutarken değişimin sonuçlarını da hesaba katmanı ister.",strength:"uyum sağlama, keşif ve cesaret",practice:"Yeni bir seçeneği önce küçük ölçekte dene; sana ne kattığını gözlemle.",closing:"Yeni bir kapıdan geçmek için geçmişini inkâr etmen gerekmez."},
6:{name:"Ocak",core:"koruyuculuk, sorumluluk ve aidiyet",shadow:"herkesin yükünü kendi üzerine alma",advice:"Destek olmakla bütün sorumluluğu üstlenmek arasındaki sınırı belirle.",story:"Ocak, güvenli alanı, yakınlık hissini ve birlikte emek vermeyi temsil eder. Sevdiklerine bağlılığın güçlü olabilir; bu bağın sağlıklı kalması için senin ihtiyaçların da sofrada yer bulmalı.",strength:"sadakat, sahiplenme ve dayanışma",practice:"Birine destek olurken hangi kısmın sana, hangi kısmın karşı tarafa ait olduğunu netleştir.",closing:"Başkalarına sıcaklık verirken kendi ışığını da koru."},
7:{name:"Derinlik",core:"araştırma, sezgisel düşünme ve iç gözlem",shadow:"fazla düşünürken harekete geçmeyi erteleme",advice:"İçgörünü küçük ve gerçek bir denemeyle sınamaya başla.",story:"Derinlik, ilk görünen cevapla yetinmeyen ve olayların arka planını anlamaya çalışan tarafını anlatır. Sessizce düşünmek sana güç verebilir; bulduğun anlamı hayatın içinde sınamak da bu yolun parçasıdır.",strength:"araştırma, gözlem ve bağımsız düşünme",practice:"Aklını meşgul eden tek bir soruyu yaz; güvenilir bilgi topla ve küçük bir deneme yap.",closing:"Derin düşüncen, hayata dokunan bir adımla tamamlanır."},
8:{name:"Denge",core:"hedef, kaynak yönetimi ve kararlılık",shadow:"değerini yalnızca sonuçlarla ölçme",advice:"Hedefini belirlerken zamanını, enerjini ve imkânlarını da hesaba kat.",story:"Denge, isteklerinle gerçek imkânların arasında sürdürülebilir bir düzen kurmayı simgeler. Başarı yalnızca ulaşılan sonuç değil, o yolda kendine nasıl davrandığındır.",strength:"kararlılık, kaynakları gözetme ve sonuç odaklılık",practice:"Önceliklerini üç maddeyle sınırla ve enerjini en önemlisine ayır.",closing:"Gerçek denge, hedeflerine ilerlerken kendini geride bırakmamaktır."},
9:{name:"Tamamlanış",core:"anlayış, deneyim ve bir dönemi kapatma",shadow:"geçmişte kalmış yükleri taşımayı sürdürme",advice:"Artık işine yaramayan bir alışkanlığı fark et ve ona yeni bir sınır koy.",story:"Tamamlanış, yaşananlardan anlam çıkarıp artık işlevini yitiren bir dönemi geride bırakmanın mührüdür. Kapanış her şeyi unutmak değil; deneyimini yanında taşıyıp yükünü hafifletmektir.",strength:"olgunluk, anlayış ve deneyimden öğrenme",practice:"Bitirmeyi beklettiğin bir işi ya da alışkanlığı seç; tamamlamak için gerçekçi bir tarih koy.",closing:"Bir sayfayı kapatmak, hikâyeni yarım bırakmak değil; yeni sayfaya yer açmaktır."},
11:{name:"Sezgi",core:"ilham, hassasiyet ve güçlü gözlem",shadow:"her işarete kesin anlam yükleme",advice:"Sezgini dinle ama önemli kararlarını somut bilgiyle birlikte değerlendir.",story:"Sezgi, küçük ayrıntıları fark etme ve henüz söze dökülmemiş duyguları sezme eğilimini temsil eder. Bu hassasiyet değerli bir başlangıç noktasıdır; sağlam karar için gözlem ve kanıtla yan yana durmalıdır.",strength:"ince gözlem, ilham ve duyarlılık",practice:"Aklına gelen güçlü bir sezgiyi not et; ardından onu destekleyen ve desteklemeyen gerçekleri ayrı ayrı değerlendir.",closing:"Sezgine kulak ver; yönünü gerçeklerle birlikte belirle."},
22:{name:"Mimar",core:"büyük fikirleri sağlam adımlara dönüştürme",shadow:"kusursuz başlangıcı bekleyerek gecikme",advice:"Büyük hedefini küçük, ölçülebilir ve uygulanabilir parçalara ayır.",story:"Mimar, geleceğe dönük bir fikri somut bir yapıya dönüştürme arzusunu taşır. Büyük resmi görebilmek güçlü bir yan; o resmin ilk taşını koymak ise onu hayata geçirir.",strength:"uzun vadeli planlama, üretme ve yapı kurma",practice:"Büyük hedefinin ilk ölçülebilir parçasını seç ve tamamlanma koşulunu yaz.",closing:"Büyük yapıların gücü, bugün yerleştirdiğin ilk taştan başlar."},
33:{name:"Şefkat",core:"öğreticilik, anlayış ve destek verme",shadow:"kendi ihtiyaçlarını sürekli erteleme",advice:"Başkalarına gösterdiğin özeni kendine de göstermeyi unutma.",story:"Şefkat, anlayışını paylaşma, deneyiminden başkasına yol açma ve ilişkilerde yumuşak bir güç kurma temasını taşır. Verdiğin destek, kendi sınırların ve ihtiyaçların görünür kaldığında daha dengeli olur.",strength:"anlayış, rehberlik ve paylaşım",practice:"Bugün birine sunduğun desteğin benzerini kendine de sunacak küçük bir davranış seç.",closing:"Şefkatin en dengeli hâli, kendini de o çemberin içinde tutar."}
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
const dateThemes=["başlangıç ve bağımsızlık","uyum ve işbirliği","ifade ve yaratıcılık","düzen ve sağlamlık","değişim ve esneklik","koruyuculuk ve aidiyet","derin düşünme ve araştırma","hedef ve sorumluluk","tamamlama ve sadeleşme","sezgi ve ilham","sabır ve yapı kurma","şefkat ve öğreticilik"];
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
const numberThemes=["başlangıç ve cesaret","denge ve ölçülülük","merak ve keşif","plan ve kararlılık","özgürlük ve değişim","yakınlık ve sorumluluk","araştırma ve içgörü","hedef ve üretkenlik","tamamlama ve arınma","sezgi ve farkındalık","sabır ve inşa","şefkat ve paylaşım"];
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
function letterSum(value){return [...cleanName(value)].reduce((sum,ch)=>sum+alphabet.indexOf(ch)+1,0);}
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
 const colorId=colorKey(input.color),color=colors[colorId];
 if(!color)throw new TypeError("Listeden bir renk seç.");
 const name=String(input.name).trim().replace(/\s+/g," "),first=name.split(/\s+/)[0],fullName=cleanName(name);
 const favoriteNumber=Number(favorite),normalizedNumber=favoriteNumber===0?0:reduce(favoriteNumber,false);
 const profileSeed=hashText(fullName+"|"+input.birth+"|"+favorite+"|"+colorId+"|"+input.gender);
 const nameIndex=profileSeed%nameTraits.length,dateIndex=hashText(input.birth)%dateThemes.length;
 const numberIndex=normalizedNumber===0?9:(normalizedNumber-1)%9;
 const nameTrait=nameTraits[nameIndex],birthTheme=dateThemes[dateIndex];
 const numberTheme=normalizedNumber===0?"boş alan ve yeni başlangıç":numberThemes[numberIndex];
 const monthNames=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
 const birthLabel=d+" "+monthNames[m-1]+" "+y;
 const seal=themePool[profileSeed%themePool.length],core=themes[seal];
 const nameFrames=[
 "Bu özellik, çevrendeki ayrıntıları değerlendirirken kendine özgü bir bakış geliştirmeni sağlayabilir.",
 "Bu yönün, insanlarla ve olaylarla kurduğun ilişkiye kendine özgü bir renk katabilir.",
 "Bu eğilim doğru yerde kullanıldığında önemli bir dayanağa dönüşebilir.",
 "Bu tarafın kararlarına kendine has bir derinlik katabilir."
 ];
 const nameText=first+", isminin harflerinden çıkan sembolik iz "+nameTrait[0]+" temasını öne çıkarıyor. Sende "+nameTrait[1]+" yönü belirginleşebilir. "+nameFrames[profileSeed%nameFrames.length]+" Bu gücü kullanırken seni yoran noktaları ve kendi sınırlarını da fark etmen önemli.";
 const dateClosings=[
 "Bu tarihi, bugün hangi alışkanlığının sana hizmet ettiğini düşünmek için bir başlangıç noktası olarak görebilirsin.",
 "Geçmiş deneyimlerinden bugüne taşıdığın tutumları yeniden değerlendirmek bu temayı daha anlamlı kılabilir.",
 "Kendine şu soruyu sor: Bu tema şu sıralar hayatımın hangi alanında karşılık buluyor?",
 "Bu yorum, önündeki dönemde hangi tutumu güçlendirmek istediğini düşünmene yardımcı olabilir."
 ];
 const dateText=birthLabel+" tarihinin kişisel hikâyendeki sembolik teması "+birthTheme+". "+dateMessages[dateIndex]+" Bu temanın günlük yaşamındaki karşılığını, son dönemde verdiğin kararlar ve kurduğun ilişkiler üzerinden düşünebilirsin. "+dateClosings[hashText(input.birth+"|"+fullName)%dateClosings.length];
 const numberText=favoriteNumber===0
 ? "Seçtiğin 0 sayısı, boş alan ve yeni başlangıç temasını taşıyor. Sıfır burada bir eksiklik değil; yeniden seçim yapabileceğin, yönünü belirleyebileceğin açık bir alanı simgeliyor. Şu sıralar hayatında hangi konuya yeni bir yer açmak istediğini düşün; küçük bir niyet belirleyip ilk adımı atabilirsin."
 : "Seçtiğin "+favoriteNumber+" sayısı, "+numberTheme+" temasını taşıyor. "+numberMessages[numberIndex]+" Bu sayının sende uyandırdığı kişisel çağrışımı da düşün: Onu seçmene neden olan duygu veya anı, bugünkü önceliklerin hakkında bir ipucu verebilir.";
 const colorLabel=String(input.color).trim().toLocaleLowerCase("tr-TR");
 const colorText="Seçtiğin "+colorLabel+" rengi, "+color.tone+" temasını çağrıştırıyor. Bu rengin sana hatırlattığı yön "+color.light+". Denge tarafında ise "+color.balance+". Böylece rengin yalnızca bir tercih olarak kalmıyor; enerjini nasıl kullanmak istediğini hatırlatan kişisel bir işarete dönüşüyor.";
 const synthesis="İsminin işaret ettiği "+nameTrait[0]+", doğum tarihinin "+birthTheme+" teması, seçtiğin sayının "+numberTheme+" vurgusu ve renginin "+color.tone+" çağrışımı aynı hikâyede buluşuyor. Bu dört izin ortak noktası, "+core.core+" temasına açılıyor. Sır Mührü'nün adı "+core.name+".";
 const sealText=core.name+" mührü: "+core.story+" Bu mührün güçlü tarafı "+core.strength+". Dikkat edilmesi gereken gölge tarafı ise "+core.shadow+". Bu iki yönü birlikte görmek, güçlü yanını korurken seni zorlayan alışkanlığa daha bilinçli yaklaşmana yardımcı olabilir.";
 const future="Önündeki dönem için mühür mesajı: "+core.advice+" "+core.practice+" Bu mesajı büyük bir kehanet gibi değil, kendi kararlarını ve günlük seçimlerini gözden geçirmek için kullanabileceğin kişisel bir düşünme alanı olarak değerlendir.";
 const reading=[nameText,dateText,numberText,colorText,synthesis,sealText,future].join("\n\n");
 return Object.freeze({name:first,sealName:core.name,sealNumber:seal,nameCode:reduce(letterSum(name)),birthCode:reduce(digitSum(input.birth)),numberCode:reduce(favoriteNumber||9,false),colorTone:color.tone,reading,closing:core.closing});
}
root.YaPaYCiNSecretSeal=Object.freeze({analyze,letterSum,digitSum,reduce});
})(typeof globalThis!=="undefined"?globalThis:window);
