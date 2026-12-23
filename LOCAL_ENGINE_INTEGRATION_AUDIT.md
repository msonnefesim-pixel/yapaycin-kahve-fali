# Yerel fal motoru entegrasyon denetimi

## Y185 — güncel durum (23 Aralık 2026)

Denetim yalnızca `local-fortune-engine` dalında yapılmıştır. Ana dal ve canlı uygulama değiştirilmemiştir.

### Doğrulanan entegrasyon

1. `index.html`, `fortune-memory.js?v=Y181` dosyasından sonra `local-fortune-engine.js?v=Y181` dosyasını yükler.
2. `sw.js`, aynı sürümlü yerel motor dosyasını `yapaycin-web-v114` önbelleğine alır.
3. `fortune-memory.js` içindeki `buildLocalGeometryReading()`, analiz metriklerini `YaPaYCiNLocalFortune.extractEvidence()` fonksiyonuna aktarır ve çıkan kanıtları `compose()` ile yorumlar.
4. `makeOfflineReading()`, bu yerel geometrik yorumu üretir. Öğrenilmiş sembol eşleşmesi yoksa geometrik yorum güvenli fal metnine eklenir; motor hatası ana çevrimdışı falı bozmaz.
5. `tests/local-fortune-engine.test.js`, yüzey geometrisi, koordinat sınırları, güven eşiği ve farklı fincan bölgeleri gibi kuralları test eder. Y185 ile uygulama yükleme ve gerçek çevrimdışı okuma bağlantısı için statik regresyon kontrolleri de eklendi.

### Motorun gerçek kapsamı

- Bu motor şu anda hayvan, nesne veya harfleri doğrudan tanıyan genel bir görüntü modeli değildir.
- Yerel kompozitör yalnızca ölçüm katmanının belirli geometrik şekil sınıflarını kabul eder; fincan yorumu için en az iki farklı fincan bölgesinden yeterli güvenli kanıt ister.
- Tabak konumu, tabak yüzeyinin kendi elips geometrisi bulunmadıkça kullanılmaz.
- Öğrenilmiş sembol eşleştirmesi ayrı bir yerel en-yakın-örnek akışıdır. Yeterli ve bağımsız doğrulanmış gerçek kullanıcı fotoğrafları olmadan sembol tanıma hazır veya yüksek doğrulukta kabul edilmez.

### Eğitim verisi ve görsel arşiv

- Arşivde 266 WebP dosyası bulunuyor (216 fincan, 50 tabak); dosyaların varlığı, doğal kullanıcı telvesi olduklarını kanıtlamaz.
- 186–270 aralığındaki 85 dosya ve 271–300 aralığındaki 30 dosya tek tek incelendi.
- 001–185 aralığının tamamının tek tek görsel denetimi henüz doğrulanmış değildir.
- Gerçek kullanıcı fotoğraflarından doğrulanmış, farklı fincan gruplarına ayrılmış bir eğitim kümesi henüz oluşmadı. Arşiv görselleri otomatik eğitim hafızasına aktarılmadı.

### Güvenlik ve yayın sınırları

- Fotoğraf analizi ve örnek hafızası bu deneysel akışta cihaz üzerinde tutulur; ücretli API veya yeni ücretli bulut servisi eklenmedi.
- Testler gerçek kullanıcı fotoğrafı veya günlük fal hakkı kullanmaz.
- Bu dalda yapılan değişiklikler ana dala otomatik yayın anlamına gelmez. Canlıya alma veya birleştirme için ayrıca açık onay gerekir.

### Sonraki güvenli adımlar

1. 001–185 aralığındaki kalan görselleri 50'şerli gruplar hâlinde gerçekten açıp incelemek; dosya adından etiket doğruluğu çıkarmamak.
2. Şüpheli etiketleri ayrı bir inceleme listesinde tutmak; kanıt olmadan otomatik düzeltmemek.
3. Kullanıcının kendi gerçek fincan/tabak fotoğraflarıyla, açık etiket onayı ve fincan grubu ayrımı korunarak örnek toplamak.
4. Sınıf bazında doğruluk, yanlış pozitif ve kapsama oranlarını bağımsız fincan gruplarında ölçmeden üretim tanıması iddiasında bulunmamak.
