/* YaPaYCiN Tarot engine — 78-card offline reading engine. */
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
const majorStories=[
["Önünde yeni bir sayfa açma isteği var; bilinmeyene adım atarken merakını koru ama sonuçlarını düşünmeden söz verme.","Yeni başlangıç arzusu dağınıklığa dönüşmüş olabilir; önce neyi denemek istediğini netleştir."],
["Elindeki becerileri doğru bir araya getirirsen düşündüğünden fazlasını yapabilirsin; niyetini somut bir plana dönüştür.","Gücünü dağıtan işler veya kendinden şüphe etme öne çıkıyor; sahip olduğun imkânları yeniden toparla."],
["Her cevap dışarıda değil; sezgini dinle ve henüz açıklığa kavuşmamış konularda acele karar verme.","İç sesini bastırmak veya belirsizliği büyütmek seni yoruyor; duyduklarını ve hissettiklerini sakin biçimde ayır."],
["Beslediğin bir fikir, ilişki veya emek verdiğin iş gelişme potansiyeli taşıyor; büyümesi için bakım ve sabır gerekiyor.","Başkalarına yetişirken kendi ihtiyaçlarını geri plana atmış olabilirsin; önce kendi kaynaklarını tazele."],
["Düzen kurmak ve sorumluluk almak güven sağlayabilir; sağlam sınırlar koyarken esnekliği kaybetme.","Her şeyi kontrol etme çabası ilişkileri veya işleri sıkıştırıyor; güvenmeyi ve görev paylaşmayı dene."],
["Deneyimden öğrenmek ve güvenilir birinden fikir almak yararlı olabilir; yine de sana uymayan kalıpları sorgula.","Sırf alışılmış olduğu için bir yolu sürdürme; kendi değerlerinle gerçekten örtüşüp örtüşmediğine bak."],
["Bir ilişki, ortaklık veya önemli seçim gündemde; yalnızca çekime değil, paylaşılan değerlere de dikkat et.","Kararsızlık ya da uyumsuz beklentiler bağı zorluyor; açıkça konuşmadan kesin sonuca varma."],
["İlerlemenin anahtarı yönünü belirlemek; dikkatini dağıtan şeyleri azaltıp kararlı ama ölçülü hareket et.","Aynı anda birçok yöne çekilmek ilerlemeyi zorlaştırıyor; kontrol edebileceğin tek bir hedef seç."],
["Zor bir durumda sertleşmeden de güçlü kalabilirsin; sabır ve öz güven, baskıdan daha etkili olacak.","Kendine güvenin azalmış veya duygularını bastırıyor olabilirsin; gücünü dinlenerek ve destek alarak yenile."],
["Bir süre geri çekilip düşünmek, kendi cevabını duymana yardım edebilir; yalnızlığı kalıcı bir duvara dönüştürme.","İçe kapanmak çözüm üretmiyor olabilir; güvendiğin biriyle konuşup yeniden bağlantı kur."],
["Koşullar değişirken beklenmedik bir fırsat doğabilir; değişime uyum sağla ama kontrolün dışındaki şeyleri zorlamaya çalışma.","Tekrarlayan bir döngü seni aynı noktaya getiriyor olabilir; bu kez farklı yapabileceğin küçük seçimi fark et."],
["Bir kararın sonuçlarıyla dürüstçe yüzleşme zamanı; adil olmak kadar kendi payını kabul etmek de önemli.","Eksik bilgi veya haksızlık hissi kararını etkiliyor olabilir; varsayımları kontrol edip sorumluluğu netleştir."],
["Şimdilik beklemek boşa zaman kaybı değil; olaya başka açıdan bakınca yeni bir çözüm görebilirsin.","Sırf alışkanlık veya inat yüzünden beklemeyi sürdürme; neyin değişmesini beklediğini kendine sor."],
["Bir dönemi kapatmak yeni bir alan açabilir; bitişi başarısızlık değil, dönüşümün parçası olarak gör.","Değişmesi gerekeni tutmak yorgunluğu uzatıyor; bırakmaya hazır olmadığın şeyi bile dürüstçe adlandır."],
["Acele etmeden iki farklı ihtiyacı uzlaştırabilirsin; küçük ve dengeli adımlar kalıcı rahatlama getirebilir.","Aşırılıklar ritmini bozuyor; her şeyi hemen çözmek yerine ölçüyü ve sabrı yeniden kur."],
["Seni bağlayan alışkanlıkları, korkuları veya güç mücadelelerini fark et; seçim alanın sandığından geniş olabilir.","Bir döngünün seni eskisi kadar yönetmesine izin vermemeye başlıyorsun; sınır koymak için destek al."],
["Sağlam sandığın bir düşünce veya düzen sarsılabilir; gerçeği görmek zor olsa da daha dürüst bir temel kurmana yardım eder.","Değişimin işaretlerini ertelemek baskıyı artırabilir; küçük bir düzeltmeyi büyük bir krize dönüşmeden yap."],
["Umut ve ilham yeniden güç kazanıyor; iyileşme yavaş ilerlese de kendine güvenmek için nedenlerin var.","Hayal kırıklığı geleceği bütünüyle karartmasın; kendine şefkat gösterip küçük bir umut kaynağı bul."],
["Her şey göründüğü kadar açık olmayabilir; sezgini dinlerken korkularının hikâyeyi büyütmesine izin verme.","Belirsizliğin içinden bazı gerçekler seçilmeye başlıyor; duygu ile kanıtı ayırarak ilerle."],
["Daha açık, canlı ve görünür bir dönem mümkün; sevincini paylaş ve başarıyı olduğu gibi kabul et.","Beklentilerin yüksek olduğu için güzel gelişmeleri küçümsüyor olabilirsin; küçük ilerlemeyi de kutla."],
["Geçmiş kararları değerlendirip yeni bir sayfa açma çağrısı var; kendini suçlamak yerine öğrendiğini kullan.","Kendini sürekli yargılamak ilerlemeyi geciktiriyor; geçmişi değiştiremezsin ama bugünkü cevabını seçebilirsin."],
["Uzun süredir emek verdiğin bir süreç tamamlanma eşiğine gelebilir; son adımı atıp kazanımını sahiplen.","Bir işin kapanışı gecikiyor olabilir; eksik parçayı belirleyip tamamlanmaya izin ver."]
];
const suits=[
{name:"Değnekler",element:"ateş",domain:"tutku, girişim, yaratıcılık ve kariyer",up:[
"Yeni bir fikir veya girişim için güçlü kıvılcım var; hevesini somut bir ilk adıma dönüştür.",
"İki seçenek arasında enerjini bölüyorsun; önceliğini belirleyip bir yön seçmen gerekiyor.",
"Birlikte üretilen iş görünür olmaya başlıyor; ekip desteği ve paylaşım büyümeyi hızlandırabilir.",
"Kutlama, sağlam bir çevre ve emek verdiğin alanda güvenli bir eşik; başarıyı paylaş.",
"Rekabet veya görüş ayrılığı seni sınayabilir; haklı çıkmaya değil çözüm üretmeye odaklan.",
"Çabanın fark edilmesi, takdir veya küçük bir zafer gündeme gelebilir; başarıyı tevazuyla taşı.",
"Savunduğun hedef için direnç göstermen gerekebilir; sınırlarını korurken esnek kal.",
"Bekleyen haberler ve işler hızlanıyor; zamanlama lehine dönerken fırsatı kaçırma.",
"Yorulmuş olsan da son bir dayanıklılık sınavındasın; enerjini koruyarak devam et.",
"Üstlendiğin sorumluluklar ağırlaşmış; her işi tek başına taşımak zorunda değilsin.",
"Yaratıcı bir merak, eğitim veya yeni proje haberi kapıda; denemeye açık ol.",
"Cesur ve hızlı bir hamle geliyor; hızını planla dengele.",
"İlham veren, sıcak ve üretken bir duruş; başkalarını cesaretlendirirken kendi ateşini de besle.",
"Liderlik ve vizyonun sonuç verdiği dönem; hedefi netleştirip kaynakları iyi yönet."
],rev:[
"Başlamak istiyor ama çekiniyorsun; mükemmel anı beklemek yerine küçük ve güvenli bir deneme yap.",
"Kararsızlık enerjini tüketiyor; seçenekleri azaltıp gerçekçi bir öncelik belirle.",
"İş birliğinde uyumsuzluk veya geciken sonuçlar var; beklentileri açıkça konuş.",
"Kutlama ya da ekip düzeninde aksama olabilir; temeli güçlendirmeden yeni yük alma.",
"Gerilim ve rekabet gereğinden fazla büyümüş; her tartışmaya girmek zorunda değilsin.",
"Onay ihtiyacın veya görünür olma çaban yorabilir; kendi ölçütlerine dön.",
"Eleştiriler karşısında savunmaya geçmek yerine hangi noktada esneyebileceğini değerlendir.",
"Acele, dağınık haberler ve plansız hareketler hata doğurabilir; sıraya koy.",
"Uzun süredir tetikte olmak yıpratmış; dinlenmek geri adım değil, güç toplamaktır.",
"Her sorumluluğu üstlenmek tükenmeye yol açıyor; görev paylaşımı yap.",
"Fikir var ama hazırlık eksik; önce öğren, sonra söz ver.",
"Sabırsızlık ve tutarsızlık planı bozabilir; hızını düşürüp yönünü yeniden belirle.",
"Başkalarının ihtiyaçlarını kendi hedeflerinin önüne koyma; sınırlarını koru.",
"Kontrolcü yönetim veya katı hedefler ekibi sıkıştırabilir; güven ve esneklik geliştir."
]},
{name:"Kupalar",element:"su",domain:"duygular, aşk, bağlar ve sezgi",up:[
"Kalpten gelen yeni bir duyguya veya yakınlaşmaya alan açılıyor; hislerini dürüstçe tanı.",
"Karşılıklı ilgi ve uyum güçlenebilir; açık bir konuşma bağı derinleştirebilir.",
"Paylaşım, dostluk ve birlikte geçirilen güzel zamanlar öne çıkıyor; sevinci saklama.",
"İçine kapanıp sunulan sevgiyi fark etmeyebilirsin; duygusal durgunluğun nedenini anlamaya çalış.",
"Bir kırgınlık veya hayal kırıklığı var; kayba odaklanırken yanında kalan desteği de gör.",
"Geçmişten gelen sıcak bir anı, tanıdık biri veya içten bir jest gündeme gelebilir.",
"Birden fazla hayal ve ihtimal arasında kaybolma; arzuyla gerçeği birbirinden ayır.",
"Artık beslemeyen bir bağdan veya alışkanlıktan uzaklaşma cesareti doğuyor.",
"Bir dileğin gerçekleşmesi veya kendinle barışma hissi; neyin seni gerçekten mutlu ettiğini bil.",
"Duygusal doyum, aile sıcaklığı ve paylaşılmış mutluluk; bağların kıymetini hatırla.",
"Samimi bir mesaj, flört veya duygusal keşif; kalbini açarken sınırlarını da koru.",
"Romantik bir teklif veya duyguların peşinden gitme arzusu; sözlerin davranışla desteklenmesini bekle.",
"Şefkatli, sezgisel ve anlayışlı yaklaşım; hem kendine hem karşındakine nazik ol.",
"Duygularını olgunlukla yöneten güvenilir bir bağ; sevgi ile sorumluluğu dengede tut."
],rev:[
"Yeni bir duyguyu bastırıyor veya kendini kapatıyor olabilirsin; ne hissettiğini inkâr etme.",
"İlişkide mesafe ya da dengesiz alışveriş var; beklentileri karşılıklı netleştir.",
"Yalnızlık hissi veya sosyal kopukluk büyüyebilir; güvendiğin insanlarla yeniden temas kur.",
"Sunulan yakınlığı görmezden gelme veya duygusal uyuşukluğa sığınma; neye ihtiyaç duyduğunu sor.",
"Üzüntüyü içinde büyütmek iyileşmeyi geciktiriyor; destek kabul etmekten çekinme.",
"Geçmişe özlem bugünkü bağı gölgeliyor olabilir; eskiyi bugünün ölçüsü yapma.",
"İdealize etme, kuruntu veya karışık beklentiler kararını bulandırıyor; somut olana bak.",
"Gitmek ile kalmak arasında sıkışmışlık var; kaçmak yerine neden uzaklaşmak istediğini anla.",
"Memnuniyetsizlik veya aşırı beklenti huzuru azaltabilir; mutluluğu yalnızca dış koşullara bağlama.",
"Aile veya yakın çevrede görünmeyen bir kırgınlık olabilir; samimi bir konuşma başlat.",
"Olgunlaşmamış duygusal yaklaşım veya çekingen mesajlar; acele sonuç çıkarma.",
"Romantik sözler davranışla örtüşmeyebilir; tutarlılığı gözlemle ve kendini koru.",
"Aşırı hassasiyet, alınganlık veya sınırların erimesi yorabilir; duygusal alanını koru.",
"Duyguları kontrol etme veya mesafeli görünme ihtiyacı bağı zayıflatabilir; kırılganlığa yer aç."
]},
{name:"Kılıçlar",element:"hava",domain:"düşünce, iletişim, karar ve mücadele",up:[
"Zihinsel bir başlangıç, net bir fikir veya önemli bir konuşma; gerçeği açıkça ifade et.",
"Henüz karar vermek için yeterli bilgi olmayabilir; acele hüküm yerine sessizce gözlemle.",
"Bir söz veya ayrılık canını yakmış olabilir; acıyı inkâr etmeden iyileşmeye zaman tanı.",
"Dinlenme ve zihni toparlama ihtiyacı belirgin; karar vermeden önce kendine alan aç.",
"Bir tartışmada herkes kazanamaz; haklılık savaşını bırakıp asıl ihtiyacı gör.",
"Zor bir dönemin ardından daha sakin sulara geçiş; iyileşme adım adım geliyor.",
"Strateji ve dikkat gerektiren bir durum; her bilgiyi herkesle paylaşma, dürüstlüğü koru.",
"Kaygı veya kısıtlanmışlık hissi seçeneklerini daraltıyor; çıkış yolunu küçük adımlarla ara.",
"Endişeler geceleri büyüyebilir; varsayımları gerçeklerden ayır ve destek iste.",
"Bir düşünce biçimi veya çatışma döngüsü sonuna gelmiş; bırakmak yeniden başlama alanı açar.",
"Meraklı ve dikkatli gözlem; haberleri doğrula, sorularını doğrudan sor.",
"Kararlı bir yüzleşme veya hızlı karar; net ol fakat kırıcı olmamaya dikkat et.",
"Keskin zekâ ve bağımsız bakış; duyguyu dışlamadan gerçeği değerlendir.",
"Adil, stratejik ve açık iletişim; kararlarının sorumluluğunu üstlen."
],rev:[
"Fikri hayata geçirmek gecikiyor; fazla düşünmeyi bırakıp ilk uygulanabilir adımı seç.",
"Gerçeği görmekten kaçınma veya iki arada kalma; eksik bilgiyi tamamla.",
"Eski bir kırgınlık zihninde tekrar ediyor; iyileşmek için kendine izin ver.",
"Dinlenmeyi ertelemek zihinsel yorgunluğu artırıyor; mola vermeden verimli olamazsın.",
"Yıpratıcı bir çatışma veya haksız yöntemler; sınır çiz ve gerekiyorsa ortamdan uzaklaş.",
"Geçmiş sorunların etkisi sürüyor; iyileşme için acele etme, desteği kabul et.",
"Bir gerçeği saklama veya dolaylı davranma güveni zedeleyebilir; açık ve etik ol.",
"Korkuların seni olduğundan daha çaresiz hissettiriyor; kontrol edebildiğin noktayı belirle.",
"Kaygı, suçluluk veya uykusuzluk ağırlaşmış olabilir; düşüncelerini tek başına taşımamaya çalış.",
"Bitmiş bir konuyu zihninde sürdürme; kapanış için gereken adımı at.",
"Yanlış anlaşılmış haber veya acele yargı; duyduğunu teyit etmeden tepki verme.",
"Öfkeyle hareket etmek veya sözünü tutmamak sorun çıkarabilir; önce sakinleş.",
"Eleştirellik ve soğukluk iletişimi kesebilir; merhametle dinlemeyi dene.",
"Katı düşünce, baskı veya adaletsiz karar; gücü değil hakkaniyeti gözet."
]},
{name:"Tılsımlar",element:"toprak",domain:"para, emek, sağlık rutini ve somut güven",up:[
"Somut bir fırsat, gelir kapısı veya beceri yatırımı; küçük başlangıcı düzenli emekle büyüt.",
"Gelir-gider ve zaman arasında denge kurman gerekiyor; kaynaklarını bilinçli paylaştır.",
"Ustalık, eğitim ve ekip çalışması maddi gelişimi destekliyor; emeğinin değerini göster.",
"Biriktirme ve güvence arayışı güçlü; güvenlik ile paylaşım arasında sağlıklı denge kur.",
"Kaynak sıkışıklığı veya dışlanmışlık hissi; yardım ve yeni seçenekleri araştır.",
"Verme-alma dengesi gündemde; emeğinin karşılığını alırken cömertliği de unutma.",
"Sabırla bekleyen yatırım veya işin sonucunu değerlendirme zamanı; kısa vadeli telaşa kapılma.",
"Disiplinli çalışma, zanaat ve beceri geliştirme karşılığını veriyor; istikrarı sürdür.",
"Bağımsızlık, öz yeterlilik ve kendi emeğinin meyvesi; başarını küçümseme.",
"Uzun vadeli güvence, aile desteği veya kalıcı bir yapı; sağlam temeli koru.",
"Eğitim, iş teklifi veya maddi konularda yeni bir öğrenme fırsatı; ayrıntıları incele.",
"Planlı ilerleme ve güvenilir çalışma; sonuç almak için istikrarlı adımlar at.",
"Pratik zekâ, sabır ve kaynakları iyi kullanma; bereketi gerçekçi planla büyüt.",
"Finansal olgunluk ve sağlam yönetim; bütçeyi, zamanı ve sorumlulukları dengeli idare et."
],rev:[
"Fırsatı ertelemek veya değersiz görmek kayba yol açabilir; koşulları inceleyip gerçekçi bir adım at.",
"Para veya sorumluluk paylaşımında dengesizlik; hesabı açıkça konuş ve sınır koy.",
"Emek karşılığını bulmuyor ya da ekipte uyum eksik; beklentileri ve iş bölümünü netleştir.",
"Aşırı tutunma, cimrilik veya kaybetme korkusu hareket alanını daraltıyor; esnekliği dene.",
"Maddi kaygı veya destekten uzak kalma; güvenilir kaynaklardan yardım istemekten utanma.",
"Karşılıksız verme ya da adaletsiz alışveriş; emeğinin ve zamanının değerini koru.",
"Sonuç gecikiyor diye acele karar verme; yöntemi gözden geçir ve sabrını koru.",
"İş yükü, dağınık rutin veya özensizlik kaliteyi düşürüyor; küçük bir düzen kur.",
"Başarıya rağmen güvensizlik veya bağımlılık hissi; kendi becerilerine yeniden güven.",
"Güvence adına aşırı kontrol veya aile içi maddi gerilim; ortak beklentileri konuş.",
"Plansız harcama veya öğrenmeye isteksizlik; önce temel bilgiyi edin ve bütçe yap.",
"İş erteleme, yavaşlık veya güvenilmez plan; gerçekçi takvim ve takip sistemi oluştur.",
"Başkalarının yükünü üstlenmek ya da kendini ihmal etmek yorabilir; kaynaklarını koru.",
"Katı kontrol, maddi güçle baskı veya esnek olmayan yönetim; güveni ve adil paylaşımı gözet."
]}
];
const cards=[];
major.forEach((m,i)=>cards.push({id:"major-"+i,name:m[0],arcana:"Büyük Arkana",number:i,keywords:m[1],upright:majorStories[i][0],reversed:majorStories[i][1],domains:{love:m[1],money:m[1],work:m[1],life:m[1]}}));
suits.forEach((s,si)=>s.up.forEach((up,ri)=>{
 const rank=["As","İki","Üç","Dört","Beş","Altı","Yedi","Sekiz","Dokuz","On","Uşak","Şövalye","Kraliçe","Kral"][ri];
 cards.push({id:"minor-"+si+"-"+ri,name:s.name+" "+rank,arcana:"Küçük Arkana",suit:s.name,element:s.element,number:ri+1,keywords:s.domain,upright:up,reversed:s.rev[ri],domains:{love:s.domain,money:s.domain,work:s.domain,life:s.domain}});
}));
function shuffled(list,rng){const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function draw(count,rng){if(!Number.isInteger(count)||count<1||count>78)throw new RangeError("Kart sayısı 1–78 arasında olmalı.");const random=typeof rng==="function"?rng:Math.random;return shuffled(cards,random).slice(0,count).map(c=>({card:c,orientation:random()<.5?"upright":"reversed"}));}
const positions={3:["Geçmiş","Şimdi","Yakın olasılık"],5:["Kök neden","Geçmiş etkisi","Şimdiki durum","Öneri","Olası yön"],7:["Temel enerji","Geçmiş","Bilinçaltı etki","Engel","Dış etki","Öneri","Olası sonuç"]};
function displayName(card){
 if(!card.suit)return card.name;
 const suits={"Değnekler":"Değnek","Kupalar":"Kupa","Kılıçlar":"Kılıç","Tılsımlar":"Tılsım"};
 const ranks={"As":"Ası","İki":"İkilisi","Üç":"Üçlüsü","Dört":"Dörtlüsü","Beş":"Beşlisi","Altı":"Altılısı","Yedi":"Yedilisi","Sekiz":"Sekizlisi","Dokuz":"Dokuzlusu","On":"Onlusu","Uşak":"Uşağı","Şövalye":"Şövalyesi","Kraliçe":"Kraliçesi","Kral":"Kralı"};
 const rank=card.name.slice(card.suit.length).trim();
 return (suits[card.suit]||card.suit)+" "+(ranks[rank]||rank);
}
function reading(spread,topic){
 if(!Array.isArray(spread)||!spread.length)throw new TypeError("Açılım kartları gerekli.");
 const focus=topic||"genel yaşam";
 const isLove=/aşk|ilişki|sevgi|gönül/i.test(focus);
 const labels=positions[spread.length]||spread.map((_,n)=>"Kart "+(n+1));
 const roleText={
 "Temel enerji":"Bu duygu, açılımın merkezinde duruyor; diğer kartlar da onun çevresinde anlam kazanıyor.",
 "Geçmiş":"Bu deneyim bugünkü yaklaşımının nereden geldiğini gösteriyor; yaşananı değiştiremezsin ama ondan öğrendiğini yanında taşıyabilirsin.",
 "Bilinçaltı etki":"Henüz tam adını koymadığın bir beklenti veya çekince, kararlarını sessizce etkiliyor olabilir.",
 "Engel":"İlerlemeni zorlaştıran nokta burada belirginleşiyor; onu dürüstçe görmek çözümün ilk adımı.",
 "Dış etki":"Çevrendeki koşullar da bu hikâyenin içinde; yine de kendi sınırlarını ve seçim hakkını unutma.",
 "Öneri":"Önceki kartların gösterdiği gerilimi azaltmak için acele etmeden, bu yönde küçük bir adım atabilirsin.",
 "Olası sonuç":"Bu, bugünkü seçimlerin sürmesi hâlinde gelişebilecek bir ihtimal; atacağın adımlar sonucu değiştirebilir.",
 "Kök neden":"Bu konunun kökeninde hem duygusal beklentiler hem de yerleşmiş tepki biçimleri yer alıyor.",
 "Geçmiş etkisi":"Geride kalanların bugünkü kararlarına hangi duyguyla taşındığını anlamana yardım ediyor.",
 "Şimdiki durum":"Geçmişten gelen etkiyle bugün vereceğin karar tam bu noktada buluşuyor.",
 "Yakın olasılık":"Şimdi seçtiğin tutum devam ederse önünde belirebilecek yönü gösteriyor.",
 "Olası yön":"Bundan sonrası tek bir sonuca bağlı değil; koşullar kadar senin atacağın adımlar da belirleyici."
 };
 const loveOverrides={
 "Değnekler İki|düz":"İlişkide iki ihtimal ya da iki farklı beklenti arasında kalmış olabilirsin. Ne istediğini netleştirip karşındaki kişiyle aynı yöne bakıp bakmadığını konuşman önemli.",
 "Değnekler İki|ters":"Aşkta kararsızlık, adım atmaktan çekinme ya da iki seçenek arasında gidip gelme öne çıkıyor. Belirsizliği uzatmak yerine önce kendi duygunu, sonra karşı tarafın niyetini açıkça anlamaya çalış.",
 "Değnekler Sekiz|düz":"Beklenen mesaj, telefon veya buluşma gündeme gelebilir; aranızdaki iletişim hızlanabilir. Heyecana kapılmadan, söylenenlerle yapılanların birbirini tutmasına dikkat et.",
 "Değnekler Sekiz|ters":"Mesajların gecikmesi, yanlış anlaşılma veya aceleyle söylenen sözler araya mesafe koyabilir. Sonuca varmadan önce birbirinizi gerçekten dinleyin; iletişimi zorlamak yerine netleştirin.",
 "Değnekler Dört|düz":"Birlikte huzur bulmak, ilişkiyi çevrenizle paylaşmak veya daha sağlam bir birliktelik kurmak için güzel bir zemin oluşabilir. Bu güveni karşılıklı emekle büyütün.",
 "Değnekler Dört|ters":"İlişkide güvenli ve huzurlu bir düzen kurmakta zorlanma ya da birlikteliğin geleceği konusunda farklı beklentiler olabilir. Büyük sözler vermeden önce ikinizin de neye hazır olduğunu konuşun."
 };
 const loveMajorOverrides={
 "Ölüm|ters":"Geçmişte bitmesi gereken bir ilişkiyi, kırgınlığı veya eski beklentiyi geride bırakmakta zorlanmış olabilirsin. Eskiyi zorla sürdürmek yerine, bu bağın bugün sana ne kattığını ve ne götürdüğünü dürüstçe değerlendir.",
 "Ölüm|düz":"Aşkta eski bir dönemin kapanıp yeni bir anlayışın başlaması gündemde. Bu mutlaka ayrılık demek değil; ilişkinin yıpratan alışkanlıklarını geride bırakıp başka türlü devam etmek de olabilir.",
 "Güç|ters":"Reddedilme korkusu, özgüven eksikliği veya duyguları içine atmak yakınlaşmanı zorlaştırıyor olabilir. Kendini kanıtlamak için uğraşmak yerine, ihtiyaçlarını sakin ve açık biçimde dile getir.",
 "Güç|düz":"Sevgi burada sabır ve anlayışla güçleniyor. Kırgınlıkları bastırmadan, birbirinizi zorlamadan konuşmak aranızdaki güveni artırabilir.",
 "Mahkeme|düz":"Geçmişte yaşananları yeniden değerlendirme ve ilişkinin geleceği hakkında dürüst bir karar verme zamanı olabilir. Eski hatalardan ders çıkar; yeniden denemek de yoluna devam etmek de bilinçli bir seçim olsun.",
 "Mahkeme|ters":"Geçmişteki bir kararın yükü veya kapanmamış bir konuşma bugünkü ilişkinin önüne çıkıyor olabilir. Kendini ya da karşındakini sürekli yargılamak yerine, neyin hâlâ açıklığa kavuşmadığını konuş."
 };
 const loveRoleText={
 "Temel enerji":"İlişkinin merkezindeki duygu ve ihtiyaç burada belirginleşiyor; diğer kartlar bu temanın nasıl gelişebileceğini anlatıyor.",
 "Geçmiş":"Geçmişte yaşanan bu durum, bugün güven kurma veya yakınlaşma biçimini etkilemiş olabilir.",
 "Bilinçaltı etki":"Dile getirmediğin bir beklenti ya da incinme, karşındaki kişiye yaklaşımını etkiliyor olabilir.",
 "Engel":"Aranızdaki mesafeyi büyüten noktayı gösteriyor; suçlamak yerine ihtiyacınızı açıkça konuşmak yardımcı olabilir.",
 "Dış etki":"Çevrenin beklentileri veya ilişkinin dışındaki koşullar etkili olabilir; kararınızı başkalarının baskısıyla vermeyin.",
 "Öneri":"Bağı güçlendirmek için karşılıklı dinlemeye, açık konuşmaya ve küçük ama tutarlı davranışlara yer aç.",
 "Olası sonuç":"İlişkinin alabileceği yönü gösteren bir ihtimal; bunun nasıl gelişeceği iki tarafın da seçimlerine bağlı.",
 "Kök neden":"Bugünkü yakınlık veya uzaklığın altında yatan eski bir ihtiyaç burada görünür hâle geliyor.",
 "Geçmiş etkisi":"Önceki deneyimlerin bugünkü beklentilerine nasıl taşındığını fark etmene yardım ediyor.",
 "Şimdiki durum":"Şu an aranızda yaşanan duygu ve iletişim, geçmişten gelen konularla birlikte şekilleniyor.",
 "Yakın olasılık":"Bugünkü iletişim ve tutum sürerse ilişkinizde belirebilecek yakın ihtimali anlatıyor.",
 "Olası yön":"İlişkinin geleceği tek başına bir karta bağlı değil; karşılıklı emek ve kararlarınız belirleyici."
 };
 const loveLens={
 "Değnekler":"Aşk tarafında çekim, cesaret ve ilişkinin hangi yöne ilerleyeceği öne çıkıyor.",
 "Kupalar":"Bu kart duygusal yakınlık, karşılıklı ilgi ve kalbin ihtiyaçları üzerinden okunmalı.",
 "Kılıçlar":"İlişkide açık iletişim, söylenmeyenler ve zihinde büyüyen sorular belirleyici olabilir.",
 "Tılsımlar":"Aşkta güven, istikrar ve güzel sözlerin günlük davranışlarla desteklenmesi önem kazanıyor."
 };
 const suitFocus={
  "Değnekler":{
   money:"Maddi konularda yeni gelir fikri, girişim cesareti ve riskleri doğru ölçmek öne çıkıyor. Hızlı kazanç aramak yerine fikri uygulanabilir bir plana dönüştür.",
   work:"İş hayatında inisiyatif almak, görünür olmak ve yeni bir projeyi başlatmak için hareketli bir dönem. Enerjini aynı anda çok fazla hedefe dağıtma.",
   life:"Günlük yaşamında motivasyonunu yükselten şeyleri fark et; hevesini sürdürülebilir bir rutine bağla."
  },
  "Kupalar":{
   money:"Para kararlarında duygusal ihtiyaçların ve başkalarını memnun etme isteğin etkili olabilir. Harcama ve yardım etme kararlarında kendi sınırlarını da gözet.",
   work:"İş ortamında uyum, ekip ilişkileri ve yaptığın işten duygusal tatmin alma ihtiyacı öne çıkıyor. İyi iletişim kadar görevlerin netliği de önemli.",
   life:"Duygusal ihtiyaçların ve yakın bağların gündemde. Kendine nasıl davrandığın, başkalarıyla kurduğun bağın tonunu da belirliyor."
  },
  "Kılıçlar":{
   money:"Maddi konularda belge, sözleşme, hesap ve ayrıntıları dikkatle incele. Kaygıyla karar vermek yerine doğrulanmış bilgiye dayan.",
   work:"İş hayatında iletişim, müzakere ve doğru karar verme belirleyici. Varsayımları kontrol et; zor konuşmaları ertelemek yerine hazırlıklı yap.",
   life:"Zihnini meşgul eden konuyu parçalara ayır; gerçekleri, varsayımları ve korkularını birbirinden ayırmak rahatlatıcı olabilir."
  },
  "Tılsımlar":{
   money:"Bütçe, birikim, düzenli gelir ve uzun vadeli güvence ön planda. Küçük ama istikrarlı adımların toplam etkisini küçümseme.",
   work:"Emek, beceri geliştirme ve güvenilir sonuç üretme zamanı. Kalıcı ilerleme için ölçülebilir hedef ve düzenli çalışma önemli.",
   life:"Bedensel ihtiyaçlar, günlük düzen ve sürdürülebilir alışkanlıklar öne çıkıyor. Kendine iyi gelen küçük rutinleri ihmal etme."
  }
 };
 const majorFocus={
  money:"Maddi konularda bu kartın ana teması olan {key} başlığını gelir, gider ve güvence kararlarına taşı. Somut bilgileri kontrol etmeden büyük bir adım atma.",
  work:"İş ve kariyerde {key} teması; sorumluluklarını, hedefini ve çalışma biçimini yeniden değerlendirmeni istiyor. Gücünü en etkili kullanacağın noktayı seç.",
  life:"Genel yaşamında {key} teması, hangi alışkanlığın veya bakış açısının artık sana hizmet ettiğini sorgulatıyor. Bu mesajı kendi koşullarınla birlikte değerlendir."
 };


 const minorTopicLines={
  money:[
   "Bu kartın başlangıç enerjisini gelir fikrine çevireceksen, önce maliyeti ve gerçekçi kazanç ihtimalini hesapla.",
   "Birden fazla maddi seçeneği aynı anda kovalamak yerine en uygulanabilir olanı seç.",
   "Kazanç tek başına değil, doğru ortaklık ve iş bölümüyle büyüyebilir; şartları baştan netleştir.",
   "Güvence ararken parayı hareketsiz bırakma; birikim ile ihtiyaçlar arasında dengeli plan kur.",
   "Geçici maddi baskıyı kişisel başarısızlık sayma; giderleri gözden geçirip destek ve yeni seçenek ara.",
   "Emeğinin karşılığını istemekten çekinme; yardım ederken kendi bütçeni de koru.",
   "Sonuç almak zaman istiyor; birikim veya yatırım kararını kısa vadeli sabırsızlıkla bozma.",
   "Düzenli çalışma ve beceri geliştirme gelirini güçlendirebilir; istikrarı ölçülebilir hedefe bağla.",
   "Bağımsızlık isteğini sağlam bir bütçeyle destekle; görünür başarı kadar acil durum payını da düşün.",
   "Uzun vadeli güvenceyi planla; aile veya ortak kaynaklarda beklentileri açıkça konuş.",
   "Yeni bir eğitim ya da iş fırsatının maddi karşılığını araştır; ayrıntıları öğrenmeden taahhüt verme.",
   "Hızlı karar yerine koşulları karşılaştır; gelir, zaman ve risk dengesini koru.",
   "Pratik becerini somut kazanca dönüştür; küçük ve sürdürülebilir adımlar daha sağlamdır.",
   "Maddi sorumlulukları yönetirken kontrolü paylaş; bütçeyi katılaştırmadan güvence oluştur."
  ],
  work:[
   "Yeni bir proje veya görev için ilk adımı at; fikrini uygulanabilir bir plana ve takvime dönüştür.",
   "İki iş hedefi arasında kalıyorsan önceliği belirle; enerjini bölmek ilerlemeyi yavaşlatır.",
   "Ekip çalışması ve doğru iş bölümü görünür sonuç getirebilir; katkıları ve beklentileri netleştir.",
   "İş ortamında sağlam bir düzen kur; başarıyı kutlarken sürdürülebilirliği de düşün.",
   "Rekabet veya fikir ayrılığı varsa kişiselleştirmeden çöz; asıl hedefi gözden kaçırma.",
   "Yaptığın işin değerini görünür kıl; başarılarını somut örneklerle ifade et.",
   "Bir hedefi savunman gerekebilir; esnek kalırken emeğinin sınırlarını koru.",
   "Bekleyen işler hızlanabilir; öncelik sırası kurup fırsatları zamanında değerlendir.",
   "Uzun süredir yüksek tempodaysan yükünü düzenle; dinlenme performansın parçasıdır.",
   "Her sorumluluğu tek başına üstlenme; görev paylaşımı ve destek istemek işini güçlendirir.",
   "Yeni bir eğitim, staj veya görev fırsatı öğrenme isteğini artırabilir; önce gereken hazırlığı tamamla.",
   "Hızlı hareket etmen gerekse de kararlarını planla destekle; acelecilik hataya dönüşmesin.",
   "İnsanları desteklerken kendi gelişim hedeflerini ihmal etme; sağlıklı sınırlar kur.",
   "Liderlik ve sorumluluk alma fırsatı doğabilir; hedefi, yetkiyi ve kaynakları baştan netleştir."
  ],
  life:[
   "İçindeki hevesi küçük bir günlük alışkanlığa dönüştür; başlamak için her şeyin kusursuz olmasını bekleme.",
   "Birden fazla isteğin varsa hangisinin bugünkü hayatına gerçekten alan açacağını seç.",
   "Birlikte hareket etmek yükünü hafifletebilir; yardım istemeyi ve paylaşmayı dene.",
   "Ev, aile ve yakın çevrende huzurlu bir düzen kur; mutluluğu yalnızca büyük olaylara bağlama.",
   "Görüş ayrılıklarında kendini tüketmeden sınır koy; her mücadeleyi kazanmak zorunda değilsin.",
   "Küçük bir başarıyı fark edip paylaş; takdir görmek kadar kendini takdir etmek de önemli.",
   "Zorlayıcı koşullarda dayanıklılığını koru; gerektiğinde yöntemini değiştirmekten çekinme.",
   "Gündelik akış hızlanırken kendine nefes alacak alan bırak; her şeye aynı anda yetişmeye çalışma.",
   "Yorgunluk birikmiş olabilir; sınırlarını koruyup dinlenmeye yer aç.",
   "Üstlendiğin yükleri gözden geçir; sevdiğin insanlarla sorumlulukları paylaş.",
   "Merakını besleyecek yeni bir uğraş veya öğrenme alanı seç; küçük bir deneme yeterli.",
   "Ani tepki vermeden önce dur; cesaretini düşünülmüş bir adımla birleştir.",
   "Başkalarına gösterdiğin özeni kendine de göster; ihtiyaçlarını erteleme.",
   "Güven veren bir düzen kurarken esnekliğini koru; kontrol edemediğin her şeyi üstlenme."
  ]
 };
 const majorTopicLines={
  "Deli":{money:"Maddi alanda yeni bir başlangıç isteği var; heyecanla risk almak yerine küçük, kaybı sınırlı bir denemeyle ilerle.",work:"İş yaşamında yeni bir kapı aralama isteğin güçleniyor; tecrübeni yok saymadan öğrenmeye açık bir adım at.",life:"Hayatında yeni bir sayfa açma arzusu belirgin; özgürlüğünü korurken verdiğin sözlerin sorumluluğunu da üstlen."},
  "Ermiş":{money:"Para konusunda acele karar yerine araştırma, hesap ve deneyimli birinden görüş alma zamanı; içine kapanıp tüm yükü tek başına taşıma.",work:"İş yönünü sorguluyor olabilirsin; yalnız düşünmek kadar güvendiğin birinden geri bildirim almak da yol açabilir.",life:"Kendi sesini duymak için yalnızlığa ihtiyaç duyabilirsin; ancak düşünme süresini hayattan kopuşa dönüştürme."},
  "Güneş":{money:"Maddi konularda açıklık ve özgüven destekleyici; gelir-gider tablosunu net görmek fırsatları daha doğru değerlendirmeni sağlar.",work:"Emeğinin görünür olması, takdir veya başarılı bir sonuç gündeme gelebilir; katkını sahiplen ve paylaş.",life:"Neşe, canlılık ve kendini daha rahat ifade etme isteği güçleniyor; iyi giden şeyleri küçümseme."},
  "Dünya":{money:"Uzun süredir yürüttüğün maddi bir plan sonuçlanma aşamasına gelebilir; tamamlanan işi değerlendirip sonraki hedefi gerçekçi kur.",work:"Bir proje veya mesleki aşama kapanışa yaklaşabilir; emeğini görünür kıl ve yeni hedefe geçmeden eksikleri tamamla.",life:"Bir dönemi bütünlüklü biçimde kapatma ve kazanımlarını fark etme zamanı; tamamlanmayı yeni bir başlangıca dönüştür."},
  "Asılan Adam":{money:"Maddi bir konuda beklemek sana yeni bakış kazandırabilir; fakat sonuç vermeyen ertelemeyi sürdürmek yerine seçenekleri yeniden değerlendir.",work:"İş hayatında askıda kalan bir karar varsa, beklemenin neyi değiştireceğini sorgula; gerekiyorsa yaklaşımını yenile.",life:"Hayatında duraklama hissi varsa bunu farklı açıdan bakmak için kullan; sırf alışkanlık yüzünden beklemeye devam etme."}
 };
 function topicLine(card,domain,orientation){
  const special={
   "İmparator|reversed":"İmparator (ters) burada kontrolü tek elde tutmanın yükünü hatırlatıyor; sınırını korurken esnekliği ve görev paylaşımını dene.",
   "Mahkeme|upright":"Bu aşama geçmişten kalan dersi netleştirip yeni bir sayfa açmanı istiyor; yargılamadan değerlendir.",
   "Tılsımlar Yedi|reversed":"Acele sonuç beklemek yerine adımlarının sırasını kontrol et; sabırla kurulan düzen kalıcı olur."
  };
  if(special[card.name+"|"+orientation])return special[card.name+"|"+orientation];
  if(card.arcana==="Büyük Arkana"){
   if(majorTopicLines[card.name])return majorTopicLines[card.name][domain];
   const key=(card.keywords||"").split(",")[0];
   return domain==="money"
    ? card.name+" kartının "+key+" teması, para kararlarında gerçekleri ve kaynaklarını yeniden değerlendirmeni istiyor; büyük adımları somut hesapla destekle."
    : domain==="work"
    ? card.name+" kartının "+key+" vurgusu, iş hedeflerini ve sorumluluklarını yeniden ele almanı istiyor; güçlü yanını belirgin bir adıma dönüştür."
    : card.name+" kartının "+key+" mesajı, günlük yaşamındaki seçimleri ve alışkanlıkları yeniden değerlendirmeni istiyor.";
  }
  const rankIndex=Math.max(0,Math.min(13,(card.number||1)-1));
  const rankLine=minorTopicLines[domain][rankIndex];
  const suitContext={
   "Değnekler":"Girişim ve cesaret tarafı bu noktada öne çıkıyor. ",
   "Kupalar":"Duyguların ve yakın bağların etkisini de hesaba kat. ",
   "Kılıçlar":"Karar verirken bilgi, iletişim ve zihinsel netlik belirleyici. ",
   "Tılsımlar":"Somut kaynaklar, emek ve sürdürülebilirlik temel ölçüt. "
  };
  return suitFocus[card.suit]?.[domain]||rankLine;
 }
 const topicSuitSeen=new Set();
 const usedPhrases=[];
 const uniquePhrase=(phrase,fallback)=>{if(!usedPhrases.includes(phrase)){usedPhrases.push(phrase);return phrase;}return fallback;};
 let topicFocusAdded=false;
 const entries=spread.map((x,i)=>{
  const c=x.card||x,reversed=x.orientation==="reversed",orientation=reversed?"ters":"düz";
  let meaning=reversed?c.reversed:c.upright;
  if(isLove){
   const override=loveOverrides[c.name+"|"+orientation];
   if(override)meaning=override;
   else if(c.suit&&loveLens[c.suit])meaning+=" "+loveLens[c.suit];
   else if(c.arcana==="Büyük Arkana")meaning+=" Aşk hayatında bu tema, ilişkinin yönünü ve duygusal ihtiyaçlarını daha derinden değerlendirmeye çağırıyor.";
  }
  if(isLove&&c.arcana==="Büyük Arkana"){const majorOverride=loveMajorOverrides[c.name+"|"+orientation];if(majorOverride)meaning=majorOverride;else meaning+=" Aşk hayatında bu kart, duygusal ihtiyaçlarını ve ilişkinin yönünü dürüstçe gözden geçirmeni istiyor.";}
  if(!isLove){const domain=/maddi|para/i.test(focus)?"money":/iş|kariyer/i.test(focus)?"work":"life";if(spread.length===3){if(!topicFocusAdded){if(c.arcana==="Büyük Arkana"&&domain!=="life"){meaning+=" "+topicLine(c,domain,x.orientation);topicFocusAdded=true;}else if(c.arcana==="Küçük Arkana"&&c.suit){meaning+=" "+topicLine(c,domain,x.orientation);topicFocusAdded=true;}}}else if(c.arcana==="Büyük Arkana")meaning+=" "+topicLine(c,domain,x.orientation);else if(c.suit&&(!topicSuitSeen.has(c.suit)||(c.name==="Tılsımlar Yedi"&&x.orientation==="reversed"))){meaning+=" "+topicLine(c,domain,x.orientation);topicSuitSeen.add(c.suit);}}
  const baseRole=isLove?(loveRoleText[labels[i]]||displayName(c)+" kartı ilişkinin bu yönüne başka bir açıdan bakmanı istiyor."):roleText[labels[i]]||displayName(c)+" kartı konunun başka bir yönünü görünür kılıyor.";
  const role=uniquePhrase(baseRole,displayName(c)+" kartı bu konuyu farklı bir açıdan değerlendirmene yardımcı oluyor.");
  return {label:labels[i],card:c,orientation,meaning,role};
 });
 const majors=entries.filter(e=>e.card.arcana==="Büyük Arkana").length;
 const counts={Kupalar:0,Tılsımlar:0,Kılıçlar:0,Değnekler:0};
 entries.forEach(e=>{if(counts[e.card.suit]!==undefined)counts[e.card.suit]++;});
 let pattern;
 if(majors>=Math.ceil(spread.length/2))pattern="Büyük Arkana kartları çoğunlukta; bu açılım günlük gelişmelerin yanında daha köklü bir bakış veya yaşam yönü değişimini de düşündürüyor.";
 else if(majors===0)pattern=isLove?"Büyük Arkana kartı çıkmadı; bu açılımda ilişkinin yönünü büyük kader işaretlerinden çok günlük iletişim, güven ve seçimler belirliyor.":"Büyük Arkana kartı çıkmadı; vurgu günlük seçimlere ve atılabilecek somut adımlara dönüyor.";
 else pattern="Büyük ve Küçük Arkana birlikte yer alıyor; büyük resim kadar gündelik tutumların ve küçük kararların da etkisi var.";
 const maxSuitCount=Math.max(...Object.values(counts));
 const dominantSuits=Object.entries(counts).filter(([,count])=>count===maxSuitCount&&count>0);
 const dominant=dominantSuits.length===1?dominantSuits[0]:null;
 const descriptions=isLove?{Kupalar:"Duygusal yakınlık ve karşılıklı anlayış bu açılımın merkezinde.",Tılsımlar:"Güven, emek ve ilişkinin sağlam bir zemine oturması öne çıkıyor.",Kılıçlar:"Açık konuşmak ve yanlış anlaşılmaları gidermek ilişkinin seyrini etkileyebilir.",Değnekler:"Çekim, heyecan ve ilişkinin ilerlemesi için atılacak adımlar öne çıkıyor."}:{Kupalar:"Duygusal ihtiyaçlar ve yakın ilişkiler bu hikâyede ağırlık taşıyor.",Tılsımlar:"Maddi güven, emek ve sürdürülebilir düzen bu hikâyenin önemli parçası.",Kılıçlar:"Kararların, iletişimin ve zihinsel netliğin belirleyici olduğu görülüyor.",Değnekler:"Girişim, cesaret ve harekete geçme isteği öne çıkıyor."};
 if(dominant&&dominant[1]>=2)pattern+=" "+descriptions[dominant[0]];
 const first=entries[0],last=entries[entries.length-1],middle=entries[Math.floor(entries.length/2)];
 if(spread.length===3){
  const positionLabels={"Geçmiş":"Geçmişte","Şimdi":"Bugün","Yakın olasılık":"Yakın olasılıkta"};
  const positionsText=entries.map(e=>(positionLabels[e.label]||e.label)+" "+displayName(e.card)+" ("+(e.orientation==="ters"?"ters":"düz")+"): "+e.meaning);
  const descriptor=card=>((card.keywords||card.suit||card.name).split(",").map(x=>x.trim()).filter(Boolean).slice(0,2).join(", "));
  const futureCaution=last.orientation==="ters"?"aceleci veya dağınık tepkilere karşı dikkatli olmanı istiyor.":"bu yönü kararlı ama ölçülü adımlarla ilerletmeni destekliyor.";
  const synthesis=isLove
   ?displayName(first.card)+" ile görünen geçmiş teması, bugün "+displayName(middle.card)+" kartının işaret ettiği duygusal ihtiyaçla birleşiyor; "+displayName(last.card)+" ise ilişkinin yönünde açık iletişim ve karşılıklı emeğin önemini hatırlatıyor."
   :first.card.name+" kartının "+descriptor(first.card)+" teması, bugün "+displayName(middle.card)+" kartının "+descriptor(middle.card)+" alanında netleşiyor. Yakın olasılıktaki "+displayName(last.card)+" kartı "+futureCaution+" Önce bugünkü ihtiyacını netleştir, ardından sakin ve tutarlı bir adım seç.";
  return "Bu açılım "+focus+" odağında geçmişten bugüne uzanan çizgiyi ve yakın olasılığı ele alıyor. "+positionsText.join(" ")+" "+synthesis;
 }
 const themeOf=card=>((card.keywords||card.suit||card.name).split(",").map(x=>x.trim()).filter(Boolean).slice(0,2).join(", "));
 const cardLine=e=>e.label+": "+displayName(e.card)+" ("+e.orientation+"): "+e.meaning+" "+e.role;
 if(spread.length===5){
  const paragraphs=entries.map(cardLine);
  const bridge=isLove
   ? "İlk kartın açtığı duygusal mesele, geçmiş etkisiyle bugüne taşınmış. Şimdiki durum kartı aranızdaki ihtiyacı görünür kılarken, öneri kartı bunu konuşma ve davranışla nasıl ele alabileceğini gösteriyor. Son kart ise ilişkinin alabileceği yönü anlatıyor; bu ihtimal iki tarafın da tutumuyla şekillenecek."
   : "İlk kartın "+themeOf(first.card)+" teması, geçmiş etkisi kartında bugüne taşınan deneyimle birleşiyor. Şimdiki durum kartı bugün hangi noktada olduğunu gösterirken, öneri kartı bu tabloyu değiştirebilecek en yararlı adımı işaret ediyor. Olası yön kartı ise bu adımın devamında belirebilecek ihtimali anlatıyor; sonuç bugünkü seçimlerinle şekillenebilir.";
  return "Bu 5 kartlık açılım "+focus+" odağında konunun kök nedeninden başlayıp geçmiş etkisini, bugünkü durumu ve önündeki olası yönü birlikte ele alıyor.\n\n"+paragraphs.join("\n\n")+"\n\n"+bridge+"\n\nBugün tek bir soruya odaklan: Kontrolü bırakıp attığım bu adım gerçekten bana ne kazandırıyor?";
 }
 if(spread.length===7){
  const paragraphs=entries.map(cardLine);
  const bridge=isLove
   ? "Temel enerji kartının anlattığı ihtiyaç, geçmiş deneyim ve dile getirilmeyen duygularla biçimlenmiş. Engel kartı ilişkinin zorlandığı yeri gösterirken, dış etki kartı çevresel koşulları hatırlatıyor. Öneri kartının işaret ettiği yaklaşım, son kartta görünen ihtimali etkileyebilir; bu sonuç iki tarafın seçimleriyle değişebilir."
   : "Temel enerji kartı açılımın ana temasını kuruyor; geçmiş ve bilinçaltı etkiler bu temanın nereden beslendiğini gösteriyor. Engel kartı ilerlemeyi zorlaştıran noktayı, dış etki kartı ise senin kontrolün dışındaki koşulları görünür kılıyor. Öneri kartı bu tablo karşısında atılabilecek tutarlı adımı anlatıyor. Olası sonuç kartı, ilk kartta açılan temanın bu adımlarla hangi yöne dönüşebileceğini gösteriyor.";
  return "Bu 7 kartlık açılım "+focus+" odağında daha geniş bir hikâye kuruyor: temel enerji, geçmiş, bilinçaltı etki, engel, dış etki, öneri ve olası sonuç.\n\n"+paragraphs.join("\n\n")+"\n\n"+bridge+"\n\nTüm tablo tek bir netliğe çıkıyor: Hızlanmadan önce hangi sınırını koruman gerektiğini seç.";
 }
 const transitions=["Açılımın ilk katmanında ","Bu çizgide ","Bir sonraki halkada ","Dikkat çeken başka bir etki de ","Kartların önerdiği tutum ","Bütün bunların ışığında ","Olası yön ise "];
 const paragraphs=entries.map((e,i)=>transitions[i%transitions.length]+e.label.toLocaleLowerCase("tr-TR")+" konumundaki "+e.card.name+" kartı "+e.orientation+" konumda: "+e.meaning+" "+e.role);
 const synthesis=isLove
 ?" Bu açılımda "+first.card.name+" ile görünen başlangıç meselesi, "+middle.card.name+" kartının anlattığı bugünkü tutumdan geçerek "+last.card.name+" kartının gösterdiği ilişki ihtimaline bağlanıyor. Buradaki kilit nokta, duygular kadar açık iletişime ve karşılıklı emeğe de yer vermek."
 :" Kartların ortak mesajı, başlangıçtaki temanın süreç içinde dönüşebileceği; özellikle "+last.card.name+" kartının gösterdiği yönün bugünkü seçimlerinden etkileneceği.";
 return "Bu açılım "+focus+" odağında, kartların birbirini tamamladığı sembolik bir hikâye anlatıyor. "+paragraphs.join(" ")+ " "+pattern+synthesis;
}
root.YaPaYCiNTarot=Object.freeze({cards:Object.freeze(cards),draw,reading,displayName,positions:Object.freeze(positions)});
})(typeof globalThis!=="undefined"?globalThis:window);
