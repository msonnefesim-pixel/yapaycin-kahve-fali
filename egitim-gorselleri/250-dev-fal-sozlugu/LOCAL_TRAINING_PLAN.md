# YaPaYCiN Yerel Sembol Eğitim Planı

## Amaç
266 mevcut sembol görselini, ücretli API veya zorunlu bulut hizmeti kullanmadan, cihaz üzerinde çalışan yerel fal motorunun geliştirilmesinde kullanmak.

## Mevcut envanter
Kaynak envanter: `DATASET_MANIFEST.csv`
- 266 görsel; mevcut dosya adlarına göre 216 fincan, 50 tabak.
- Görseller WEBP biçiminde.
- Toplam boyut yaklaşık 152.92 MiB.
- 011–044 numaraları mevcut klasörde yok; proje 266 görselle ilerleyecek.

## Mevcut motorun çalışma biçimi
`fortune-memory.js` içindeki `analyzeTelve()` fotoğrafı 96×96 alana ölçekler, yerel eşikleme ile koyu bölgeleri ayırır, bağlantılı bileşenleri bulur ve her bileşen için 8×8 şekil ızgarası, 12 dilimli radyal profil ve geometrik ölçüler çıkarır.
`classifyShape()` bu özellikleri, cihazda daha önce elle etiketlenmiş örneklerle karşılaştırır. Üretim sınıflandırmasında her sembol/yüzey sınıfı için en az 4 onaylı örnek ve en az 2 farklı fincan grubu gerekir. Ayrıca en iyi sınıfın benzerliği en az 0.88 ve ikinci sınıfa farkı en az 0.10 olmalıdır. Bağımsız doğrulama, aynı fincan grubunu eğitim ve testte birlikte kullanmaz; karşılaştırılabilir diğer sınıflarda en az 3 ayrı fincan grubu örneği arar.

## Kritik uyumluluk kuralı
Manifestteki görselleri doğrudan `saveTrainingSample()` içine aktarmak doğru değildir. Bu fonksiyonun beklediği veri, mevcut motorun telve bileşenlerinden çıkardığı şekil özellikleridir; tam fotoğrafın piksel verisi veya dosya adı değildir. Fotoğrafları doğrudan bu hafızaya sokmak yanlış eşleşmelere neden olabilir.

## Önerilen aşamalar
1. **Envanter ve etiket doğrulama:** Dosya adlarından sembol anahtarı ve yüzey türü çıkarılır. Bu ilk etiketler görsel içerik denetiminin yerine geçmez.
2. **Görsel örnekleri inceleme:** Her sınıftan fincan ve tabak görselleri örneklenir; dosya adı ile gerçek görsel içeriği karşılaştırılır. Hatalı/karışık etiketler düzeltilmeden eğitim yapılmaz.
3. **Eğitim yaklaşımını seçme:** Görsellerin tüm fotoğraf mı, sembol çizimi mi, yoksa telve benzeri şekiller mi olduğu belirlenir. Mevcut geometrik özellik çıkarıcının bunlarla uyumu ölçülür.
4. **Cihaz içi özellik çıkarımı:** Yalnızca uygun örneklerden, mevcut motorla aynı özellik şeması üretilir. Fincan ve tabak sınıfları ayrı tutulur.
5. **Bağımsız doğrulama:** Eğitimde kullanılmayan örnekler üzerinde doğruluk ve kapsama ölçülür. Yanlış eşleşmeler ve belirsiz sonuçlar ayrı raporlanır.
6. **Kademeli entegrasyon:** Yalnızca doğrulama sonuçları yeterli olduğunda yerel motorun otomatik tanıma yoluna alınır. Üretim fal akışı, günlük hak, geçmiş ve fotoğraf gizliliği korunur.

## Güvenlik ve maliyet sınırları
- Fotoğraflar bu eğitim planı kapsamında herhangi bir sunucuya gönderilmez.
- Ücretli API, ücretli bulut, abonelik veya yeni servis eklenmez.
- Testler günlük fal hakkını tüketmemeli ve kullanıcı geçmişini değiştirmemelidir.
- Gerçek fotoğraflarda doğrulanmamış semboller kesin tanınmış gibi sunulmaz.
- Yüksek güven yoksa motor sembol uydurmak yerine eşleşmeyi reddeder.

## Şu anki durum
- Envanter CSV'si 266 görsel içeriyor: 216 fincan ve 50 tabak. Numaralandırmanın 001–300 aralığında olması, 300 dosya bulunduğu anlamına gelmez; 011–044 arası eksiktir.
- `VISUAL_AUDIT_Y184.md` içinde dosya adı olarak 210 benzersiz manifest görseli geçmektedir. Bu, tek başına 196 dosyanın her birinin görsel olarak açılıp incelendiğini kanıtlamaz; rapordaki kümülatif 212 (170 fincan, 42 tabak) sayımı manifestle bağımsız olarak doğrulanamamıştır. Manifestteki 266 dosyanın 56'sı raporda dosya adıyla hiç geçmemektedir. Bu nedenle tam denetim tamamlandı veya 212 görsel kesin incelendi denmeyecek; dosya bazlı denetim listesi uzlaştırılmalıdır.
- Denetlenen arşiv görsellerinin kaynağı/lisansı doğrulanmış değildir; sembolü belirgin gösteren referans görseller gerçek kullanıcı telvesi örneği kabul edilmez.
- Gerçek kullanıcı fincan/tabak fotoğraflarından doğrulanmış eğitim örneği henüz sağlanmadı. Bu nedenle otomatik sembol tanıma için hazır eğitim kümesi veya eğitilmiş model bulunduğu söylenemez.
- Henüz ZIP arşivi veya eğitilmiş model oluşturulmadı.
- Mevcut sembol hafızasına 266 arşiv fotoğrafı otomatik aktarılmadı; bu bilinçli bir güvenlik kararıdır.
- Sonraki aşama: kalan arşiv görsellerinin denetimini tamamlamak; ardından yalnızca kullanıcının açıkça sağladığı, kaynağı bilinen doğal telve fotoğraflarını cihaz üzerinde analiz edip bağımsız fincan gruplarıyla doğrulamak.
