# YaPaYCiN Yerel Sembol Eğitim Planı

## Amaç
266 arşiv görselini, ücretli API veya zorunlu bulut hizmeti olmadan, cihaz üzerinde çalışan yerel fal motorunun geliştirilmesinde güvenli biçimde değerlendirmek.

## Mevcut envanter
Kaynak envanter: `DATASET_MANIFEST.csv`
- 266 görsel: 216 fincan, 50 tabak.
- WEBP biçimi; toplam boyut yaklaşık 152.92 MiB.
- Numara aralığı 001–300 olsa da 011–044 dosyaları yok.
- Manifestteki her dosya adı görsel denetim raporunda en az bir kez geçmektedir. Dosya adının raporda geçmesi, o dosyanın açılıp görsel olarak incelendiği anlamına gelmez.

## Görsel denetim durumu
- 186–270 aralığındaki 85 dosya bu çalışma akışında tek tek açılarak incelendi.
- 271–300 aralığındaki 30 dosya önceki incelemelerde tek tek açılarak kontrol edildi; bulguları rapora işlendi.
- 23 Aralık 2026 turlarında 001–010, 045–084, 085–134 ve 135–185 aralıklarındaki toplam 151 dosya tek tek açılarak incelendi; bulgular `VISUAL_AUDIT_Y184.md` dosyasına eklendi. 011–044 dosyaları envanterde yoktur. 135–185 turunda 165 (yüzük) etiketi halka görünmediği için, 176 (kalem) örneği fincan dışında olduğu için reddedildi; 136, 137, 148, 161 ve 173 düşük/orta güvenli ayrıldı. Daha önceki örneklem notları, eksik aralıkların tamamı için inceleme kanıtı sayılmaz.
- 194 numaralı fincan görseli tabak sembolü gibi etiketlenmiş; şüpheli olarak ayrıldı.
- 218, 223, 232, 238, 240 ve 268 gibi bazı görsellerin etiketleri orta veya düşük güvenli olarak işaretlendi. Ayrıntılar `VISUAL_AUDIT_Y184.md` içindedir.
- Arşiv görsellerinin kaynağı/lisansı doğrulanmış değildir. Bazıları sembolü özellikle belirginleştiren düzenlenmiş örnekler gibi görünmektedir; doğal kullanıcı telvesi oldukları varsayılamaz.

## Mevcut motorun çalışma biçimi
`fortune-memory.js` içindeki `analyzeTelve()` fotoğrafı 96×96 alana ölçekler, yerel eşikleme ile koyu bölgeleri ayırır, bağlantılı bileşenleri bulur ve her bileşen için 8×8 şekil ızgarası, 12 dilimli radyal profil ve geometrik ölçüler çıkarır.
`classifyShape()` bu özellikleri cihazda daha önce elle etiketlenmiş örneklerle karşılaştırır. Üretim sınıflandırmasında her sembol/yüzey sınıfı için en az 4 onaylı örnek ve en az 2 farklı fincan grubu gerekir. En iyi sınıf benzerliği en az 0.88 ve ikinci sınıfa farkı en az 0.10 olmalıdır. Bağımsız doğrulama, aynı fincan grubunu eğitim ve testte birlikte kullanmaz; karşılaştırılabilir sınıflarda en az 3 ayrı fincan grubu örneği arar.

## Kritik uyumluluk kuralı
Manifest görsellerini doğrudan `saveTrainingSample()` içine aktarmak doğru değildir. Fonksiyonun beklediği veri, motorun telve bileşenlerinden çıkardığı şekil özellikleridir; tam fotoğrafın piksel verisi veya dosya adı değildir. Fotoğrafları doğrudan bu hafızaya sokmak yanlış eşleşmelere neden olabilir.

## Gerçek eğitim verisi ve sonraki aşama
- Gerçek kullanıcı fincan/tabak fotoğraflarından doğrulanmış eğitim örneği henüz sağlanmadı.
- Bu nedenle otomatik sembol tanıma için hazır eğitim kümesi veya eğitilmiş model bulunduğu söylenemez.
- Sonraki gerekli adım, kaynağı bilinen doğal telve fotoğraflarının kullanıcı onayıyla cihaz üzerinde etiketlenmesi ve farklı fincan gruplarından yeterli örnek toplanmasıdır.
- Her sembol/yüzey sınıfı eşikleri karşılamadan üretim sınıflandırmasına alınmamalıdır.
- Eğitim ve test kümeleri fincan grubu bazında ayrılmalı; doğruluk, yanlış pozitif ve kapsama oranları raporlanmalıdır.
- Y188 düzeltmesi: çapraz doğrulamada bir test fincanı dışarıda bırakıldıktan sonra her aday sembol için en az 3 ayrı fincan grubundan en az 3 örnek kalmıyorsa sonuç hesaplanmaz; çoklu fotoğraflar tek fincan grubundan geliyorsa bağımsız kanıt sayılmaz. Üretim sınıflandırmasının eşiği ayrıca en az 4 örnek ve 2 fincan grubudur.
- Kullanıcıya gösterilen fal, sembol güveni düşük olduğunda belirli bir nesne gördüğünü iddia etmemeli; yine de doğal ve dolu bir fal metni üretmelidir.

## Güvenlik ve maliyet sınırları
- Fotoğraflar bu eğitim planı kapsamında herhangi bir sunucuya gönderilmez.
- Ücretli API, ücretli bulut, abonelik veya yeni servis eklenmez.
- Testler günlük fal hakkını tüketmemeli ve kullanıcı geçmişini değiştirmemelidir.
- Arşiv görselleri otomatik eğitim hafızasına aktarılmaz; `saveTrainingSample()` yalnızca kullanıcı tarafından doğrulanmış, gerçek fotoğraftan çıkarılmış özelliklerle çağrılır.
- Yüksek güven yoksa motor sembol uydurmak yerine sembol eşleşmesini reddeder; müşteri ekranında teknik hata/başarısız tanıma açıklaması gösterilmez.
- Canlı ana sürüme yayın, kullanıcı açıkça onaylamadan yapılmaz.

## Güncel karar
Arşiv görsellerinin görsel/etiket denetimi raporlandı; bu işlem eğitim verisi üretmedi. Gerçek fotoğraflarla cihaz içi örnek toplama ve bağımsız doğrulama tamamlanana kadar sembol tanıma motoru hazır kabul edilmeyecek.