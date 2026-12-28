/* YaPaYCiN numerology engine — local JavaScript only. */
(function(root){"use strict";
function digits(n){return String(n).replace(/\D/g,"").split("").reduce((a,b)=>a+Number(b),0);}
function reduce(n,keepMaster=true){let x=Number(n);while(x>9&&!(keepMaster&&[11,22,33].includes(x)))x=digits(x);return x;}
function parseDate(value){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value||""));if(!m)throw new TypeError("Doğum tarihini YYYY-AA-GG biçiminde gir.");const y=+m[1],mo=+m[2],d=+m[3],dt=new Date(Date.UTC(y,mo-1,d));if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d)throw new RangeError("Geçerli bir doğum tarihi gir.");return {year:y,month:mo,day:d};}
const meanings={1:"Bağımsızlık, öncülük ve inisiyatif; güçlü yönün başlatabilmek, dikkat etmen gereken taraf ise her şeyi tek başına üstlenmek.",2:"Uyum, empati ve iş birliği; insanları bir araya getirebilirsin, ancak kendi ihtiyaçlarını geri plana atmamalısın.",3:"İfade, yaratıcılık ve sosyal bağ; anlatma ve üretme gücün yüksek, dağılmadan tamamlamaya odaklan.",4:"Düzen, sabır ve sağlam temel; planlı ilerlersin, esneklik payı bırakmak gelişimini destekler.",5:"Değişim, merak ve özgürlük; yeni deneyimlerden beslenirsin, kararlarında süreklilik kurmak önemlidir.",6:"Sorumluluk, koruyuculuk ve bağlılık; güven veren bir yapın vardır, başkalarının yükünü bütünüyle alma.",7:"Araştırma, sezgi ve derin düşünce; ayrıntıları görürsün, düşüncelerini paylaşmayı ihmal etme.",8:"Yönetim, hedef ve maddi düzen; kaynakları organize edebilirsin, başarıyı yalnızca sonuçla ölçme.",9:"İdealizm, anlayış ve tamamlanma; geniş açıdan bakarsın, geçmişi bırakıp sınırlarını korumayı öğren.",11:"İlham, güçlü sezgi ve hassasiyet; fikirlerini somut adımlarla desteklemek denge sağlar.",22:"Büyük planları yapılandırma ve kalıcı eser bırakma; hedefi parçalara ayırıp adım adım ilerle.",33:"Şefkat, öğreticilik ve hizmet; destek verirken kendi enerjini de gözet."};
function lifePath(date){const p=parseDate(date);return reduce(digits(p.year)+digits(p.month)+digits(p.day));}
function personalYear(date,year){const p=parseDate(date);const y=Number(year);if(!Number.isInteger(y)||y<1)throw new RangeError("Geçerli bir yıl gir.");return reduce(digits(p.day)+digits(p.month)+digits(y),false);}
function compatibility(a,b){
 const rawFirst=lifePath(a),rawSecond=lifePath(b),x=reduce(rawFirst,false),y=reduce(rawSecond,false);
 const distance=Math.min((x-y+9)%9,(y-x+9)%9),details=[
 {summary:"Benzer ritim ve öncelikler, birbirinizi anlamayı kolaylaştırabilir.",strength:"Ortak beklentileri ve günlük alışkanlıkları hızlı fark edebilirsiniz.",balance:"Benzerliklerin rahatlığına kapılıp gelişim alanlarını konuşmayı ihmal etmeyin."},
 {summary:"Farklılıklarınız birbirinizi tamamlayabilir; karşılıklı merak uyumu güçlendirir.",strength:"Birinizin güçlü olduğu yerde diğeri farklı bir bakış ve destek sunabilir.",balance:"Farklı karar alma hızlarını ve ihtiyaçları karşılaştırırken sabırlı olun."},
 {summary:"İletişim kurdukça güçlenen bir uyum öne çıkıyor; anlaşmanın anahtarı açık konuşmak.",strength:"Birbirinizi dinlediğinizde farklı düşüncelerden ortak çözüm çıkarabilirsiniz.",balance:"Varsayım üretmek yerine beklentileri ve duyguları zamanında paylaşın."},
 {summary:"Ortak hedefler belirlemek uyumunuzu güçlendirebilir; yönünüzü birlikte netleştirin.",strength:"Birlikte plan kurma ve sorumlulukları paylaşma potansiyeliniz var.",balance:"Hedefler uğruna kişisel ihtiyaçları ve bireysel alanı geri plana atmayın."},
 {summary:"Özgürlük ve güven arasında denge kurmak ilişkinizin temel çalışma alanı olabilir.",strength:"Birbirinize alan tanıdığınızda farklı yönlerinizi daha rahat ortaya koyabilirsiniz.",balance:"Bağlılık beklentilerini, sınırları ve ortak sorumlulukları açıkça konuşun."}
 ][Math.min(distance,4)];
 return {first:rawFirst,second:rawSecond,score:5-Math.min(distance,4),summary:details.summary,strength:details.strength,balance:details.balance,firstMeaning:meanings[rawFirst],secondMeaning:meanings[rawSecond]};
}
const topicLabels={general:"Genel yaşam",love:"Aşk ve ilişkiler",money:"Maddiyat",work:"İş ve kariyer"};
const topicMeanings={
general:{
1:"Kendi yolunu açma ve kararlarının sorumluluğunu alma gücün öne çıkıyor. Başlatma cesaretini sürdürülebilir bir plana dönüştür.",
2:"İnsanları uzlaştırma ve ince ayrıntıları fark etme yeteneğin güçlü. Kendi isteklerini de kararın içine kat.",
3:"Yaratıcı ifade, iletişim ve üretim sana enerji verir. Fikirlerini tamamlanmış işlere dönüştürmeye odaklan.",
4:"Düzen kurma ve sabırla ilerleme güçlü yanların. Planını korurken değişen koşullara esneklik tanı.",
5:"Değişimden ve yeni deneyimlerden besleniyorsun. Özgürlük ararken başladığın işleri yarım bırakmamaya dikkat et.",
6:"Sorumluluk ve koruyuculuk yaşamında belirgin. Başkalarına destek olurken kendi ihtiyaçlarını ihmal etme.",
7:"Araştırma, gözlem ve derin düşünce seni besliyor. İçgörülerini paylaşmak ve hayata geçirmek için alan aç.",
8:"Hedef belirleme ve kaynakları yönetme becerin öne çıkıyor. Başarıyı yalnızca maddi sonuçla ölçme.",
9:"Empati, idealizm ve tamamlanma temaları güçlü. Yardım ederken sınırlarını koru ve geçmişi gerektiğinde bırak.",
11:"Sezgi ve ilhamın çevrendeki ayrıntıları farklı görmeni sağlayabilir. Hassasiyetini somut üretime yönelt.",
22:"Büyük fikirleri uygulanabilir yapılara dönüştürme potansiyelin var. Büyük hedefi küçük, ölçülebilir adımlara ayır.",
33:"Şefkat ve öğreticilik doğal güçlü yanların. Herkese yetişmeye çalışmadan enerjini dengeli kullan."
},
love:{
1:"İlişkide bağımsızlığını korurken karşı tarafın ihtiyaçlarını da duymak önemli. Açık iletişim ve ortak karar alanı kur.",
2:"Duygusal uyum ve empati güçlü yanın. Kırgınlık biriktirmeden kendi beklentini nazikçe ifade et.",
3:"Sevgi dilinde sohbet, neşe ve paylaşım öne çıkıyor. Duygularını açıkça anlatırken dinlemeye de yer ver.",
4:"Güven ve tutarlılık senin için temel. İlişkiyi sağlamlaştırırken rutinin içine sıcaklık ve yenilik kat.",
5:"Özgürlük ve yakınlık arasında denge arıyorsun. Alan ihtiyacını dürüstçe konuşmak yanlış anlaşılmaları azaltır.",
6:"Sadakat ve sahiplenme duygun yüksek. Sevdiğin kişiyi desteklerken onun yerine bütün sorumluluğu üstlenme.",
7:"Derin bağ kurmak istiyorsun; güven oluşması için zamana ihtiyaç duyabilirsin. İçine kapanmak yerine hislerini paylaş.",
8:"İlişkide saygı ve ortak hedefler belirleyici. Kontrol etmek yerine eşit sorumluluk ve karşılıklı güven oluştur.",
9:"Şefkat ve anlayışın ilişkiye yumuşaklık katar. Geçmişteki hayal kırıklıklarını bugünkü bağın önüne koyma.",
11:"Duygusal hassasiyetin güçlü bir sezgi sağlayabilir. Karşındakinin niyetini varsaymak yerine konuşarak netleştir.",
22:"Uzun vadeli birliktelik ve ortak yaşam kurma isteğin öne çıkıyor. Plan yaparken romantizme ve günlük yakınlığa da yer ver.",
33:"Sevgi verme ve destek olma yönün güçlü. İlişkide karşılıklı bakımın ve kendi sınırlarının da korunmasına dikkat et."
},
money:{
1:"Kazanç konusunda girişim ve bağımsız karar alma eğilimin var. Yeni fikri küçük ölçekte deneyip sonuçlarını ölç.",
2:"Ortak bütçe ve işbirliğiyle ilerlemek sana fayda sağlayabilir. Maddi kararlarında kendi payını ve sınırını netleştir.",
3:"Yaratıcı üretim ve iletişim becerini gelire dönüştürebilirsin. Harcamalarda dağılmamak için basit bir plan kur.",
4:"Düzenli birikim ve kontrollü bütçe sana güven verir. Uzun vadeli hedefini aylık adımlara böl.",
5:"Değişken fırsatları fark edebilirsin; ani harcamalar ve hızlı riskler bütçeni zorlayabilir. Önce koşulları karşılaştır.",
6:"Aile ve yakın çevre için harcama yapma eğilimin olabilir. Yardım ederken kendi maddi güvenliğini de koru.",
7:"Araştırma ve detayları inceleme becerin finansal kararlarında avantaj sağlar. Bilgi toplamadan taahhüt verme.",
8:"Kaynak yönetimi ve hedef odaklılık güçlü yanın. Kazanç hedefinin yanında borç, maliyet ve sürdürülebilirliği de izle.",
9:"Paylaşım ve yardım isteğin bütçeni etkileyebilir. Cömertliğini kendi imkânlarınla uyumlu sınırlar içinde tut.",
11:"Yeni gelir fikirlerini sezgisel olarak fark edebilirsin. Fikri gerçekçi maliyet ve talep kontrolüyle destekle.",
22:"Büyük maddi hedefleri planlama potansiyelin var. Riskleri böl, nakit akışını izle ve adımları sırayla uygula.",
33:"Başkalarına destek olma isteğin maddi kaynaklarını etkileyebilir. Yardım bütçesiyle kişisel ihtiyaçlarını ayır."
},
work:{
1:"Öncülük ve karar alma becerin iş yaşamında görünür olabilir. Sorumluluk almaktan çekinme ama görev paylaşımını da öğren.",
2:"Ekip çalışması, arabuluculuk ve dikkatli dinleme güçlü yanların. Katkını görünür kılarken kendi sınırlarını koru.",
3:"İletişim ve yaratıcı fikir üretme yeteneğin öne çıkıyor. Projeleri tamamlamak için öncelik ve takvim belirle.",
4:"Sistem kurma ve güvenilir çalışma biçimin kalıcı sonuç verir. Mükemmeliyetçilik nedeniyle gereksiz gecikme yaratma.",
5:"Değişen koşullara uyum ve yeni beceri öğrenme avantajın. Aynı anda çok fazla işe dağılmamaya dikkat et.",
6:"Sorumluluk alma ve ekip arkadaşlarını destekleme becerin yüksek. Her işi tek başına üstlenmeden görevleri paylaş.",
7:"Analiz, araştırma ve uzmanlaşma sana uygun alanlar açabilir. Bilgini paylaşarak görünürlük kazan.",
8:"Yönetim, hedef ve kaynak planlama becerin güçlü. Başarıyı ekip ilişkileri ve çalışma dengesiyle birlikte değerlendir.",
9:"Anlamlı katkı sunmak ve insanlara fayda sağlamak motivasyonunu artırır. Emek verdiğin işin karşılığını da gözet.",
11:"Özgün fikir ve sezgisel çözüm üretme yönün öne çıkıyor. İlhamı somut plana ve ölçülebilir sonuca dönüştür.",
22:"Uzun vadeli proje kurma ve sistem geliştirme potansiyelin var. Büyük işi parçalara ayırıp adım adım tamamla.",
33:"Öğretme, rehberlik ve ekip gelişimini destekleme yeteneğin güçlü. Başkalarını büyütürken kendi gelişimini de sürdür."
}
};
const yearGuidance={
1:"Yeni bir hedef seç ve ilk adımı geciktirme; başlangıçlarını sade ve net tut.",
2:"Sabır, ortaklık ve hazırlık dönemi. İlişkileri güçlendir, acele sonuç bekleme.",
3:"Kendini ifade et, öğren, üret ve sosyal bağlarını besle; enerjini tek bir alana da dağıtma.",
4:"Düzen kur, temelini güçlendir ve istikrarlı emek ver; planını gerçekçi tut.",
5:"Değişim ve yenilik için esnek ol; önemli kararları ani heyecanla değil bilgiyle ver.",
6:"Aile, sorumluluk ve yaşam dengesi öne çıkıyor; başkalarına destek verirken kendini unutma.",
7:"Araştırma, içe dönüş ve öğrenme zamanı; dinlenmeye ve düşüncelerini toparlamaya alan aç.",
8:"Hedef, kaynak ve sonuçları gözden geçir; maddi ve mesleki kararları planla.",
9:"Tamamlama ve sadeleşme yılı; yarım kalan işleri kapat, artık işine yaramayan yükleri bırak."
};
function profile(date,year,topic="general"){
 const p=parseDate(date),life=lifePath(date),py=personalYear(date,year||new Date().getFullYear());
 if(!topicMeanings[topic])throw new RangeError("Yorum konusunu seç.");
 const yearMeaning={1:"yeni başlangıç ve niyet belirleme",2:"sabır, ortaklık ve hazırlık",3:"ifade, sosyallik ve yaratıcılık",4:"düzen kurma ve emek",5:"değişim ve esneklik",6:"aile, sorumluluk ve denge",7:"içe dönüş ve öğrenme",8:"hedef, kaynak ve sonuç",9:"tamamlama ve sadeleşme"};
 return {lifePath:life,personalYear:py,meaning:meanings[life],birthDay:reduce(p.day,false),topic,topicLabel:topicLabels[topic],topicMeaning:topicMeanings[topic][life],yearMeaning:yearMeaning[py]||"yeni döngü ve farkındalık",yearGuidance:yearGuidance[py]};
}
root.YaPaYCiNNumerology=Object.freeze({lifePath,personalYear,compatibility,profile,reduce,parseDate});
})(typeof globalThis!=="undefined"?globalThis:window);
