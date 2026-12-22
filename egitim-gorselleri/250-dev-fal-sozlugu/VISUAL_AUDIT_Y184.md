# Y184 Görsel İçerik Ön İncelemesi

Tarih: 2026-12-22
Dal: `local-fortune-engine`
İnceleme türü: örneklem üzerinden görsel, insan denetimi

## İncelenen örnekler

Aşağıdaki WebP dosyaları gerçek piksel içerikleri açılarak incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `001_At.webp` | fincan / at | Telve, at siluetini belirgin ve merkezî biçimde oluşturacak şekilde yerleştirilmiş görünüyor. |
| `002_Balik.webp` | fincan / balık | Balık biçimi çok belirgin, tek ve merkezî bir şekil olarak sunulmuş. |
| `003_Kus.webp` | fincan / kuş | Kuş silueti, fincan içindeki telve izlerinden özellikle ayrıştırılmış. |
| `004_Yilan.webp` | fincan / yılan | Kıvrımlı yılan biçimi oldukça net ve düzenli. |
| `071_Goz.webp` | fincan / göz | Göz biçimi merkezî, yüksek kontrastlı ve belirgin. |
| `111_Gul.webp` | fincan / gül | Gül biçimi telveyle çizilmiş/oluşturulmuş izlenimi veriyor. |
| `251_Tabak_Kalp.webp` | tabak / kalp | Telve kalp biçiminde yoğunlaştırılmış; doğal dağınık birikimden çok düzenlenmiş örnek. |
| `261_Tabak_Ev.webp` | tabak / ev | Ev silueti açık ve geometrik biçimde oluşturulmuş. |

## Ön değerlendirme

- İncelenen örnekler, rastlantısal ve doğal fincan/tabak telvesinin belirsiz izlerinden ziyade, belirli sembolleri özellikle görünür kılmak için hazırlanmış veya düzenlenmiş gösterim görsellerine benziyor.
- Bu görsel incelemesi, dosyaların yapay zekâ ile üretildiğini veya telvenin hangi yöntemle şekillendirildiğini kanıtlamaz. Kaynak/provenans bilgisi mevcut README ve manifestte kayıtlı değildir.
- Dosya adları ile görülen semboller, incelenen sekiz örnekte birbiriyle uyumlu. Bu sonuç 266 dosyanın tamamı için genellenemez.
- Bu örnekler mevcut motorun doğal telve fotoğraflarındaki bağlantılı bileşen özellikleriyle eşleşme başarısını kanıtlamaz. Sembollerin çok belirgin ve önceden şekillendirilmiş olması, gerçek kullanıcı fotoğraflarında yanıltıcı eşleşme riski taşır.

## Karar

1. İncelenen sekiz görsel, gerçek kullanıcı fotoğraflarından oluşan doğrulanmış eğitim kümesi olarak kabul edilmedi.
2. Hiçbir görsel `saveTrainingSample()` veya otomatik sembol tanıma hafızasına aktarılmadı.
3. Bu görseller şimdilik yalnızca sözlük/arayüz gösterimi ve görsel referans amacıyla tutulabilir.
4. 266 dosyanın tamamı için görsel denetim yapılmış gibi rapor verilmeyecek. Kalan örnekler sınıf ve yüzey çeşitliliği gözetilerek ayrıca incelenmeli.
5. Eğitim için kullanılacak veri, doğal telve izleri içeren, kaynağı bilinen, gerçek fincan/tabak fotoğraflarından ve kullanıcı tarafından doğrulanmış etiketlerden oluşmalı.
6. Bu aşamada ücretli servis, haricî API veya sunucuya fotoğraf yükleme yapılmadı.

## Sonraki adım

Fincan ve tabak görsellerinden daha geniş, dengeli bir örneklem incelemesi yapılmalı; doğal telve fotoğrafı, düzenlenmiş/şekillendirilmiş örnek ve çizim/illüstrasyon kategorileri ayrı tutulmalı. Ancak bu inceleme ve bağımsız testlerden sonra eğitim yaklaşımı seçilmeli.
