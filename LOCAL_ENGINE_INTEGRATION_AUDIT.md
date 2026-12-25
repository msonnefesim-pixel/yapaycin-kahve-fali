# Yerel fal motoru entegrasyon denetimi

## Y187 — güncel durum (23 Aralık 2026)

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
- 001–010, 045–185 aralıklarındaki 151 görsel tek tek açılarak denetlendi. 011–044 aralığında envanterde dosya bulunmuyor. Bulgular `egitim-gorselleri/250-dev-fal-sozlugu/VISUAL_AUDIT_Y184.md` içinde kayıtlıdır.
- 135–185 turunda 165 (yüzük) etiketi halka görünmediği, 176 (kalem) görseli fincan dışında olduğu için reddedildi; 136, 137, 148, 161 ve 173 düşük/orta güvenli ayrıldı.
- Gerçek kullanıcı fotoğraflarından doğrulanmış, farklı fincan gruplarına ayrılmış bir eğitim kümesi henüz oluşmadı. Arşiv görselleri otomatik eğitim hafızasına aktarılmadı.

### Güvenlik ve yayın sınırları

- Fotoğraf analizi ve örnek hafızası bu deneysel akışta cihaz üzerinde tutulur; ücretli API veya yeni ücretli bulut servisi eklenmedi.
- Testler gerçek kullanıcı fotoğrafı veya günlük fal hakkı kullanmaz.
- Bu dalda yapılan değişiklikler ana dala otomatik yayın anlamına gelmez. Canlıya alma veya birleştirme için ayrıca açık onay gerekir.

### Sonraki güvenli adımlar

1. Eksik 011–044 dosyaları envanterde bulunmadığından, yeni dosya eklenmedikçe bu aralık için görsel denetim yapılamaz.
2. Denetlenen görsellerin şüpheli etiketlerini ayrı inceleme listesinde tutmak; kanıt olmadan otomatik düzeltmemek.
3. Kullanıcının kendi gerçek fincan/tabak fotoğraflarıyla, açık etiket onayı ve fincan grubu ayrımı korunarak örnek toplamak.
4. Sınıf bazında doğruluk, yanlış pozitif ve kapsama oranlarını bağımsız fincan gruplarında ölçmeden üretim tanıması iddiasında bulunmamak.


## Y188 — bağımsız fincan grubu doğrulaması (23 Aralık 2026)

- `validateTrainingSet()` artık her test örneğinin ait olduğu fincan grubunu eğitimden çıkarıyor ve her aday sembol için kalan eğitim örneklerinin en az 3 ayrı fincan grubundan gelmesini şart koşuyor.
- Böylece aynı fincandan çekilmiş çok sayıda fotoğraf, bağımsız fincanlardan gelmiş örnekler gibi sayılarak doğruluk ölçümünü yapay biçimde yükseltemiyor.
- Regresyon testi, iki sembolün her birinde üç fotoğrafın tek bir fincan grubunda, bir fotoğrafın da ayrı bir grupta bulunduğu senaryoyu kuruyor. Bu senaryoda doğrulama 8 örneğin tamamını `notEvaluable` saymalı; 0 örnek test edilmiş kabul edilmeli.
- Üretim sınıflandırma eşiği değiştirilmedi: sembol başına en az 4 onaylı örnek, en az 2 farklı fincan grubu, iki aday sınıf, benzerlik en az 0.88 ve ikinci sınıfa fark en az 0.10.
- Doğrulama henüz gerçek kullanıcı fotoğrafları üzerinde ölçülmedi. Bu değişiklik değerlendirme yöntemini sıkılaştırır; model doğruluğunu kanıtlamaz.
- Run #309 (`607f8c3`) ve Run #310 (`868ebd1`) başarılıdır. Ana dal ve canlı uygulama değiştirilmemiştir.


## Y189 — Gemini bağımlılığı geçiş denetimi (25 Aralık 2026)

Denetim yalnızca `local-fortune-engine` dalında yapılmıştır. Bu kayıt kod akışını değiştirmez; ana dal ve canlı uygulama etkilenmez.

### Doğrulanan mevcut bağımlılık

- `backend/worker.js` içinde Gemini model tanımı, `askGemini()` ve Google Generative Language API çağrısı bulunuyor.
- Worker, `GEMINI_API_KEY` yoksa fal isteğini 503 ile durduruyor.
- Standart ve kişiye özel fal işlerinin Worker akışında birden fazla Gemini çağrısı bulunuyor.
- `index.html` standart fal için yerel `makeOfflineReading()` yedeğine sahip; ancak kişiye özel falın normal akışı `jobs` Worker uç noktası üzerinden başlatılıyor ve sonuç bekliyor.
- Android `FortuneJobWorker.kt` da job kimliği/token ile Worker sonucunu alıyor. Dolayısıyla yalnızca anahtarı silmek veya Worker'dan Gemini çağrısını kaldırmak, kişiye özel falı çalışır halde bırakmaz.
- Yerel motor şu an görüntüden ölçülen telve geometrisi ve kullanıcı tarafından etiketlenmiş örneklerle sınırlı. Denetim kaydında da belirtildiği gibi, genel sembol tanıma doğruluğu kanıtlanmış değil.

### Güvenli geçiş sırası

1. Önce kişiye özel fal için yerel üretim akışını tasarla: mevcut fotoğraf sınırları, kişisel falın ayrı sunumu, geçmiş kaydı, fotoğraf tekrar kontrolü ve Android bildirim/sonuç köprüsü korunmalı.
2. Yerel motorun kişiye özel falda gerçekten yeterli ve tutarlı içerik ürettiğini otomatik testlerle doğrula. Semboller yalnızca kabul edilmiş kanıt varsa yazılmalı; para/aşk/iş temaları zorla eklenmemeli.
3. Standart ve kişiye özel akışların Worker/Gemini olmadan çalıştığını test et. Günlük ücretsiz hak ve ücretli satın alma doğrulaması ayrı güvenlik sınırları olarak korunmalı; cihazdan gelen bir parametre tek başına satın alma kanıtı sayılmamalı.
4. Ancak iki fal akışı ve Android köprüsü doğrulandıktan sonra Gemini çağrılarını, anahtar gereksinimini ve artık kullanılmayan Worker dağıtım bağımlılıklarını kaldır.
5. Google Play Billing, gizlilik/veri güvenliği ve yayın kontrollerini ayrıca test et. Bu denetim bunların tamamlandığı anlamına gelmez.

### Bu turda yapılmayanlar

- Çalışan uygulama akışları değiştirilmedi.
- Gemini anahtarı veya Worker kapatılmadı; mevcut ücretli fal akışını bozma riski nedeniyle erken kaldırma yapılmadı.
- Ana dala merge/deploy yapılmadı.
