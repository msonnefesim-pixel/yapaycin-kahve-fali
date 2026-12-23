// YaPaYCiN internal coffee-fortune reference.
// Meanings are traditional folklore associations, not factual predictions.
// The model must only use a symbol when it is clearly visible in the uploaded photos.
export const COFFEE_SYMBOLS = [
  ["kuş","haber, haberleşme, davet veya uzaktan gelecek bir ses","kanat/gövde net seçilmeli; belirsiz leke kuş sayılmaz"],
  ["balık","kısmet, bereket, iş veya maddi fırsat","balık silueti belirgin olmalı; her oval leke balık değildir"],
  ["yılan","kıskançlık, temkin, karmaşık ilişki veya dikkat gerektiren durum","tehdit ya da gerçek düşman iddiasına dönüştürme"],
  ["köpek","sadakat, dostluk, destek ve güven","dostun kim olduğunu veya niyetini uydurma"],
  ["kedi","bağımsızlık, sezgi, mesafe ve kişisel alan","ihanet veya kötü niyet kesinliği çıkarma"],
  ["at","hareket, cesaret, ilerleme ve yol alma","kesin seyahat/taşınma vaadi verme"],
  ["kelebek","değişim, hafifleme, yenilenme ve kısa süreli sevinç","değişimi kesin olay gibi sunma"],
  ["arı","emek, üretkenlik, ekip çalışması ve karşılığını alma","aşırı çalışma veya garanti kazanç iddiası kurma"],
  ["ağaç","köklülük, aile bağları, sabır ve uzun vadeli gelişim","aile bireyleri hakkında bilgi uydurma"],
  ["çiçek","yakınlık, takdir, gönül alma ve yeni bir ilgi","çiçeğin türü net değilse tür adı verme"],
  ["yaprak","yenilenme, mevsimsel değişim ve büyüme","tek başına büyük dönüm noktası sayma"],
  ["dağ","aşılması gereken hedef, sabır ve kararlılık","engel kesinlikle aşılacak deme"],
  ["yol","seçenek, karar, ilerleme veya plan","gerçek yolculuk/şehir tahmini uydurma"],
  ["köprü","uzlaşma, iki konu arasında bağlantı ve geçiş","barışma kesinliği verme"],
  ["kapı","yeni seçenek, başvuru veya başlangıç ihtimali","işe kabul/ev alma garantisi verme"],
  ["anahtar","çözüm, fırsat, erişim ve yeni sorumluluk","sorunun kesin çözüleceğini söyleme"],
  ["ev","aidiyet, düzen, aile yaşamı ve güven ihtiyacı","evlilik/taşınma gibi kesin olay çıkarma"],
  ["merdiven","adım adım ilerleme, öğrenme ve emekle yükselme","terfi veya başarı garantisi verme"],
  ["gemi","uzak bağlantı, genişleme, bekleyişten sonra hareket","kesin yolculuk veya deniz kenarı yeri uydurma"],
  ["çapa","istikrar, bağlılık, sabır ve güvenli zemin","kişiyi bir ilişkiye/işe bağlı kalmaya yönlendirme"],
  ["güneş","açıklık, canlılık, görünür başarı ve iyimserlik","her sorunun çözüleceği iddiasını kurma"],
  ["ay","sezgi, duygular, içe dönüş ve dönemsel değişim","gizli gerçekleri bildiğini iddia etme"],
  ["yıldız","umut, ilham, takdir ve hedef","şöhret veya büyük başarı garantisi verme"],
  ["kalp","sevgi, yakınlık, duygusal açıklık ve bağ","kişinin ilişki durumunu varsayma"],
  ["yüzük","söz, bağlılık, anlaşma veya ilişkinin ciddileşmesi","evlilik/nişan kesinliği verme"],
  ["taç","özgüven, takdir, sorumluluk ve başarı arzusu","üstünlük veya kesin makam iddiası kurma"],
  ["göz","farkındalık, dikkat, gözlem ve nazar geleneği","birinin nazar yaptığı veya zarar verdiği iddiasını kurma"],
  ["el","yardım, iş birliği, beceri ve destek alışverişi","yardım edecek kişinin kimliğini uydurma"],
  ["insan silueti","görüşme, sosyal temas veya kişinin kendi duruşu","kimlik, cinsiyet, akrabalık veya niyet uydurma"],
  ["çocuk silueti","yeni fikir, merak, başlangıç ve hassasiyet","hamilelik/çocuk sahibi olma tahmini yapma"],
  ["yaşlı silueti","deneyim, geçmişten öğrenme ve öğüt","gerçek bir aile büyüğüne bağlama"],
  ["yüz profili","iletişim, karşılıklı anlayış veya kendini ifade etme","tanıdık bir kişiyi teşhis etme"],
  ["zarf","mesaj, haberleşme, davet veya resmi olmayan bildirim","kesin telefon/iş teklifi haberi verme"],
  ["kitap","öğrenme, eğitim, araştırma ve bilgi","sınav kazanma/okula kabul garantisi verme"],
  ["madeni para","küçük kazanç, alışveriş, değer ve kaynak yönetimi","miktar, tarih veya kesin gelir uydurma"],
  ["çanta","sorumluluk, hazırlık, taşınan deneyim veya kişisel kaynak","hırsızlık/kayıp korkusu yaratma"],
  ["şemsiye","korunma, destek ve zor koşulları yönetme","tehlike veya kötü olay kehaneti kurma"],
  ["bulut","geçici belirsizlik, düşüncelerin dağılması ve bekleme","üzücü olay veya hastalık tahmini yapma"],
  ["su","duygusal akış, arınma, uyum ve değişkenlik","sağlık/hamilelik gibi çıkarımlar yapma"],
  ["dalga","iniş çıkış, hareket ve duygusal yoğunluk","felaket veya kontrol kaybı iddiası kurma"],
  ["halka","tamamlanma, döngü, anlaşma veya süreklilik","yüzük/evlilik olarak otomatik yorumlama"],
  ["daire","bütünlük, kapanan döngü veya ortaklık","tek başına kesin sonuç sayma"],
  ["üçgen","denge, karar noktası ve yön belirleme","şanslı sayı veya tarih üretme"],
  ["merkezde nokta","odak, küçük ama önemli ayrıntı ve dikkat","para miktarı veya kişi sayısı tahmini yapma"],
  ["çatallanan iz","iki seçenek, farklı yönler veya karar","kesin ayrılık/iki kişi arasında kalma iddiası kurma"],
  ["merkezden kenara uzanan iz","bir konunun görünür hale gelmesi veya ilerleme","zaman/tarih tahmini yapma"],
  ["dipte yoğun birikim","uzun süredir ağırlık yapan konu, sabır ve içe atılan emek","depresyon/psikolojik durum teşhisi yapma"],
  ["dağınık küçük noktalar","birden fazla küçük gündem, haber veya harcama","çok sayıda kesin olay uydurma"],
  ["merdivenimsi iz","aşamalı gelişme, beceri kazanma ve düzenli çaba","kesin terfi veya yükseliş vaadi verme"],
  ["hilal","yeni dönem, hassas başlangıç ve sezgi","dini/ruhsal kesinlik iddiası kurma"],
  ["çember içinde nokta","odaklanma, tamamlanmaya yaklaşan iş veya hedef","kesin imza/sonuç iddiası kurma"]
];

export function buildCoffeeSymbolReference() {
  const groups = [
    ["Canlılar ve doğa", COFFEE_SYMBOLS.slice(0, 12)],
    ["Yollar, yapılar ve nesneler", COFFEE_SYMBOLS.slice(12, 20)],
    ["Gökyüzü ve duygular", COFFEE_SYMBOLS.slice(20, 27)],
    ["İnsan ve iletişim", COFFEE_SYMBOLS.slice(27, 34)],
    ["Günlük yaşam ve soyut izler", COFFEE_SYMBOLS.slice(34)]
  ];
  return [
    "GELENEKSEL KAHVE FALI SEMBOL SÖZLÜĞÜ (yalnızca iç referans):",
    "Bunlar kültürel/folklorik çağrışımlardır; kesin bilgi veya kehanet değildir.",
    "ÖNCE fotoğrafta sembolün gerçekten seçilip seçilmediğini belirle. Net değilse sözlükten sembol seçme.",
    "Sözlükteki anlamı fotoğrafa zorla giydirme; fincanın bölgesi, izin yönü ve diğer net işaretlerle uyumluysa ölçülü kullan.",
    "Aynı sembolü birden fazla bölümde kullanma. Bir sembolün anlamını her falda otomatik aynı cümleyle anlatma.",
    "Fincan ağzına yakın alan: yakın/gündeme gelmiş temalar; orta alan: sürmekte olan süreçler; dip: daha derin veya geride kalan konular için geleneksel bir okuma çerçevesidir, zaman garantisi değildir.",
    "Tabak, fincandan ayrı değerlendirilir; yalnızca gerçekten tabak fotoğrafı yüklendiyse tabak yorumu yap.",
    "Sembol görünse bile sağlık, ölüm, hamilelik, hukuki sonuç, kesin para veya ilişki kararı tahmini yapma.",
    ...groups.map(([name, items]) => name + ": " + items.map(([symbol, meaning, caution]) => symbol + " = " + meaning + " (sınır: " + caution + ")").join("; "))
  ].join("\n");
}
