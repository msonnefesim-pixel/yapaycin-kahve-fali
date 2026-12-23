# 250 Dev Fal Sözlüğü – Görsel Arşivi

Bu klasör, kahve fincanı ve tabak sembollerine ait görsel referansları için ayrılmıştır. Burada bulunmak, bir görselin gerçek kullanıcı fotoğrafı veya doğrulanmış eğitim örneği olduğu anlamına gelmez.

Görselleri JPG, PNG veya WebP dosyaları olarak ayrı ayrı yükleyin. Dosya adlarında mümkünse sembol adını ve yüzeyi (`fincan`/`tabak`) belirtin. Görseller, incelenip etiketlenmeden otomatik eğitim verisi sayılmaz.

## Her yeni görsel için kaynak bilgisi

Yeni görsel eklerken aşağıdaki bilgileri aynı klasördeki bir kaynak/provenans kaydına ekleyin:

- Dosya adı ve sembol etiketi.
- Yüzey: fincan veya tabak.
- Kaynak: fotoğrafı çeken kişi/kurum veya özgün kaynak bağlantısı.
- Görsel türü: doğal kullanım sonrası telve fotoğrafı, sembol oluşturmak için düzenlenmiş telve, çizim/illüstrasyon, sentetik/AI üretimi veya bilinmiyor.
- Görselde sonradan şekil verme, birleştirme, rötuş ya da kırpma yapılıp yapılmadığı.
- Kullanım/yeniden dağıtım izni ve lisans bilgisi.
- Etiketi kimin, hangi tarihte ve hangi inceleme yöntemiyle doğruladığı.

Kaynağı veya görsel türü bilinmeyen dosyaları `provenance=unknown` olarak işaretleyin; gerçek fotoğraf gibi sunmayın.

## Eğitim verisi için kabul ilkeleri

1. Sözlük/arayüz referans görselleri ile model eğitimi için uygun fotoğrafları ayrı tutun.
2. Otomatik sembol tanıma eğitiminde yalnızca kaynağı bilinen, doğal telve izleri içeren gerçek fincan/tabak fotoğraflarını değerlendirin.
3. Her etiket insan tarafından doğrulanmalı; belirsiz örnekler zorla bir sembole atanmayıp belirsiz olarak bırakılmalıdır.
4. Aynı fincana ait birden fazla görüntü bağımsız eğitim ve doğrulama gruplarına bölünmemelidir.
5. Görseller, özellik çıkarımı ve ayrı grup bazlı doğrulama yapılmadan doğrudan eğitim hafızasına aktarılmamalıdır.

Mevcut görsel arşivinin örneklem incelemesi için `VISUAL_AUDIT_Y184.md` dosyasına bakın. Bu rapor, tüm dosyaların kaynağını doğruladığı veya tüm 266 görseli incelediği anlamına gelmez.
