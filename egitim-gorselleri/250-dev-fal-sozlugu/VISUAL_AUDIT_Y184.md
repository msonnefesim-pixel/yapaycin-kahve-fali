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


## İkinci örneklem incelemesi

İkinci turda farklı sembol türleri ve yüzeylerden üç ek dosya açılarak incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `005_Kopek.webp` | fincan / köpek | Köpek silueti fincan içinde büyük, tek parça ve kolay seçilir şekilde düzenlenmiş görünüyor. |
| `072_Kalp.webp` | fincan / kalp | Açık renk kalp, çevresindeki telve kontrastıyla çok net biçimde ortaya çıkarılmış. |
| `141_Ev.webp` | fincan / ev | Çatı, duvar ve kapı ayrıntıları belirgin bir ev silueti oluşturuyor. |
| `274_Tabak_Kaplan.webp` | tabak / kaplan | Kaplanın gövde, baş, bacak ve kuyruk ayrıntıları oldukça net; tabak üzerinde sembol sunumu gibi görünüyor. |

Bu ek örnekler de ilk turdaki izlenimi destekliyor: farklı sembol kategorilerinde ve tabak yüzeyinde de şekiller özellikle tanınabilir olacak kadar belirgin. Yine de görsel görünüm tek başına üretim yöntemini veya kaynağı kanıtlamaz; tüm veri kümesi için kesin hüküm değildir.

### Güncellenen karar

- Görsel incelemesi toplam 12 örneğe ulaştı: 9 fincan, 3 tabak.
- 12 örneğin hiçbirisi gerçek kullanıcı fotoğraflarından oluşan doğrulanmış eğitim verisi olarak kabul edilmedi.
- Hiçbir örnek eğitim hafızasına aktarılmadı.
- Veri kümesinin geri kalanı incelenmeden tüm 266 görsel hakkında kesin sınıflandırma yapılmayacak.


## Üçüncü örneklem incelemesi

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `211_Elma.webp` | fincan / elma | Elma gövdesi ve sap/yaprak ayrıntısı merkezde, net bir siluet halinde. |
| `297_Tabak_SoruIsareti.webp` | tabak / soru işareti | Soru işareti telveyle neredeyse grafik bir işaret gibi, çok yüksek okunabilirlikte oluşturulmuş. |

Bu iki örnek de belirgin sembol sunumu eğilimini destekliyor. İncelenen toplam örnek sayısı 14 oldu: 11 fincan ve 3 tabak. Bu hâlâ 266 dosyanın tamamını temsil eden istatistiksel bir örneklem değildir; kaynak/provenans doğrulaması yerine geçmez. Hiçbir görsel eğitim hafızasına aktarılmadı.


## Dördüncü örneklem incelemesi

Bu turda farklı görsel kategorileri ve tabak yüzeyi de örneklendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `050_Timsah.webp` | fincan / timsah | Uzun gövde, baş ve kuyruk tek bir timsah silueti oluşturuyor; biçim kolay seçiliyor. |
| `074_El.webp` | fincan / el | Parmaklar ve avuç içi belirgin bir el izi/silueti halinde. |
| `122_Gunes.webp` | fincan / güneş | Merkez çevresine düzenli biçimde dağılan ışınlar grafik bir güneş görünümü veriyor. |
| `267_Tabak_Dag.webp` | tabak / dağ | Birden fazla sivri tepe ve sırt çizgisi dağ siluetini belirginleştiriyor; telve dokusu önceki bazı örneklere göre daha düzensiz. |
| `280_Tabak_Guvercin.webp` | tabak / güvercin | Baş, gövde, kanat ve kuyruk ayrıntıları okunaklı bir kuş siluetinde birleşiyor. |

Bu tur, sembollerin yalnızca hayvan/nesne değil, insan eli ve doğa biçimleri gibi farklı kategorilerde de önceden okunabilir şekilde sunulduğunu gösteriyor. Dağ örneği daha düzensiz telve dokusu taşısa da tek başına doğal, kullanıcı kaynaklı eğitim fotoğrafı olduğunu kanıtlamaz.

### Kümülatif durum

- İncelenen örnek sayısı: 19 (14 fincan, 5 tabak).
- Bu örneklerin tamamı, etiketli ve sembolü özellikle seçilebilir gösterim görselleri niteliğinde; kaynakları doğrulanmış doğal kullanıcı fotoğrafları oldukları kanıtlanmış değil.
- Bu görsellerden hiçbiri eğitim hafızasına aktarılmadı.
- İnceleme görsel örneklemidir; dosyaların üretim kaynağına veya 266 dosyanın tamamına dair kesin hüküm değildir.


## Beşinci örneklem incelemesi

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `051_Kertenkele.webp` | fincan / kertenkele | Baş, gövde, kuyruk ve ayaklar ayrı ayrı seçilebilen, yüksek kontrastlı bir kertenkele biçimi. |
| `065_Bocek.webp` | fincan / böcek | Gövde, baş, antenler ve bacaklar simetrik, grafik bir böcek silueti oluşturuyor. |
| `095_Meditasyon.webp` | fincan / meditasyon | Oturan insan figürü ve bağdaş kurmuş bacaklar çok belirgin bir kompozisyon. |
| `155_Ucak.webp` | fincan / uçak | Uçak silueti merkezde ve çevresindeki açık alanla güçlü biçimde ayrılmış. |
| `265_Tabak_El.webp` | tabak / el | Parmaklar ve avuç içi net bir el izi biçiminde; fincan örneğindeki el ile benzer sunum dili taşıyor. |
| `285_Tabak_Para.webp` | tabak / para | Birkaç yuvarlak, madeni para benzeri kabartı/iz bir arada sunulmuş; doğal telve lekesinden çok hazırlanmış sembol gösterimi izlenimi veriyor. |

Bu turda özellikle soyut/figüratif bir insan pozu ve tabakta para sembolü de incelendi. Para görselinin kaynağı veya telveye nasıl aktarıldığı görüntüden doğrulanamaz; yalnızca düzenli yuvarlak izlerin para benzeri şekilde sunulduğu kaydedilmiştir.

### Kümülatif durum

- İncelenen örnek sayısı: 25 (18 fincan, 7 tabak).
- Örnekler genel olarak yüksek okunabilirlikte, sembolü açıkça gösterecek biçimde sunulmuş görsellerdir.
- Görsel incelemesi kaynak, lisans veya üretim yöntemini kanıtlamaz; 266 dosyanın tamamı için kesin hüküm değildir.
- Hiçbir örnek eğitim hafızasına aktarılmadı. Otomatik sembol tanıma bu görsellerle eğitilmiş değildir.


## Altıncı örneklem incelemesi

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `006_Kedi.webp` | fincan / kedi | Koyu telve alanı kedi başı/gövdesi gibi okunuyor; önceki bazı örneklere göre sınırlar daha dağınık, yine de kedi benzeri form seçiliyor. |
| `052_Yengec.webp` | fincan / yengeç | Gövde, iki kıskaç ve bacaklar simetrik, çok belirgin bir yengeç kompozisyonu oluşturuyor. |
| `110_Cicek.webp` | fincan / çiçek | Merkezden dışa açılan taç yaprakları düzenli ve yüksek kontrastlı bir çiçek görünümü veriyor. |
| `138_Elmas.webp` | fincan / elmas | Keskin geometrik kenarlar ve iç bölmeler, doğal rastlantısal telve izinden ziyade özellikle oluşturulmuş elmas çizimi izlenimi veriyor. |
| `290_Tabak_Merdiven.webp` | tabak / merdiven | Basamaklar paralel, eşit aralıklı ve net; merdiven sembolü grafik biçimde sunulmuş. |

### Kümülatif durum

- İncelenen örnek sayısı: 30 (22 fincan, 8 tabak).
- Örnekler içinde bazı daha dağınık telve alanları bulunsa da, seçilen sembollerin çoğu hâlâ çok okunaklı ve belirgin biçimde sunuluyor.
- Bu görsel gözlemi kaynak veya üretim yöntemi kanıtı değildir; 266 dosyanın tamamına genellenemez.
- Hiçbir örnek eğitim hafızasına aktarılmadı ve otomatik sembol tanıma için kullanılmadı.

## Yedinci örneklem incelemesi

Bu turda üç fincan ve iki tabak görseli açılarak incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `007_Kelebek.webp` | fincan / kelebek | İki kanat, gövde ve antenler simetrik ve çok net; sembol özellikle görünür kılınmış izlenimi veriyor. |
| `085_Beyin.webp` | fincan / beyin | Yoğun ve kıvrımlı telve dokusu var; ancak tek bakışta açık bir beyin silueti seçilmiyor. Etiketin görselden bağımsız doğrulanması gerekir. |
| `120_Ada.webp` | fincan / ada | Ortada tek, koyu ve düzensiz bir telve birikimi bulunuyor; ada biçimi güvenle ayırt edilemiyor. |
| `278_Tabak_Baykus.webp` | tabak / baykuş | Gözler, kulak/tüy çıkıntıları ve gövde ayrıntıları çok belirgin; grafik bir baykuş sunumu gibi. |
| `298_Tabak_Carpi.webp` | tabak / çarpı | İki çapraz telve izi net bir X/çarpı oluşturuyor; biçim oldukça okunaklı ve düzenli. |

### Kümülatif durum

- İncelenen örnek sayısı: 35 (25 fincan, 10 tabak).
- Bu örneklemde bazı etiketler (beyin ve ada) görüntüden açıkça doğrulanamıyor. Bu, etiket kalitesinin ayrıca insan incelemesi gerektirdiğini gösteriyor.
- Kelebek, baykuş ve çarpı görselleri sembolü özellikle okunur kılan belirgin kompozisyonlar taşıyor.
- Görsel görünüm tek başına kaynağı, lisansı veya üretim yöntemini kanıtlamaz; bu gözlemler 266 dosyanın tamamına genellenemez.
- Hiçbir görsel eğitim hafızasına aktarılmadı. Otomatik sembol tanıma bu arşivle eğitilmedi.

## Sekizinci örneklem incelemesi

Önceki turda bağlantı hatası nedeniyle açılamayan beş dosya bu turda tek tek açılarak incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `008_Kurbaga.webp` | fincan / kurbağa | Fincan içinde kurbağa benzeri belirgin bir telve figürü görülüyor. Figür çok okunaklı; ancak doğal birikim mi, özellikle şekillendirilmiş mi olduğu yalnızca görüntüden kanıtlanamaz. |
| `119_Yanardag.webp` | fincan / yanardağ | Merkezde yoğun koyu birikim ve yukarı uzanan izler var; yanardağ yorumu mümkün, fakat tek ve tartışmasız bir siluet değil. |
| `154_Tren.webp` | fincan / tren | Lokomotif ve vagon ayrıntıları olağanüstü net, çizim/kompozisyon görünümünde. Doğal telve fotoğrafı olarak eğitim için uygunluğu şüpheli. |
| `262_Tabak_Anahtar.webp` | tabak / anahtar | Anahtar şekli çok net, tek parça ve düzenli biçimde sunulmuş; doğal tabak tortusundan ziyade hazırlanmış sembol görseli izlenimi veriyor. |
| `267_Tabak_Dag.webp` | tabak / dağ | Birden fazla keskin zirve ve dağ sırası biçimi açıkça seçiliyor; sembol kompozisyonu oldukça belirgin. |

### Kümülatif durum

- İncelenen örnek sayısı: 40 (28 fincan, 12 tabak).
- Tren ve anahtar görselleri özellikle hazırlanmış/çizgisel sembol kompozisyonları izlenimi veriyor. Kurbağa ve dağ da çok belirgin; kaynakları yine de yalnızca görünüşten kesinleştirilemez.
- Yanardağ örneği daha belirsiz; etiket ile görsel eşleşmesi kesin kabul edilmemeli.
- Görsel inceleme kaynak/lisans/provenans doğrulaması değildir ve kalan 226 görsel hakkında sonuç vermez.
- Hiçbir görsel eğitim hafızasına aktarılmadı; otomatik tanıma verisi olarak kullanılmadı.


## Dokuzuncu örneklem incelemesi

Bu turda beş yeni fincan görseli incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `009_Kaplumbaga.webp` | fincan / kaplumbağa | Kabuk, baş ve uzuvlar belirgin; merkezde tek ve okunaklı bir kaplumbağa kompozisyonu var. |
| `010_Aslan.webp` | fincan / aslan | Yele, yüz ve burun profili çok net; telve, aslan portresi biçiminde özellikle okunabilir sunulmuş. |
| `045_Tavsan.webp` | fincan / tavşan | Uzun kulaklar ve gövde kolayca seçiliyor; yüksek kontrastlı, tek figürlü bir kompozisyon. |
| `046_Sincap.webp` | fincan / sincap | Baş, gövde ve büyük kuyruk net bir sincap silueti oluşturuyor; görüntüde sembol yorumu oldukça belirgin. |
| `047_Kirpi.webp` | fincan / kirpi | Yüz ve çok sayıda diken açıkça seçiliyor; düzenli diken dizilimi hazırlanmış sembol gösterimi izlenimi veriyor. |

Bu beş örnekte de etiketlenen hayvan figürleri ilk bakışta kolayca tanınabiliyor. Görsellerin fotoğraf biçiminde olması, bunların doğal kullanıcı fincanlarından geldiğini veya eğitim için temsil gücü taşıdığını kanıtlamaz. Kaynak ve üretim geçmişi ayrıca belgelenmeli.

### Kümülatif durum

- İncelenen örnek sayısı: 45 (33 fincan, 12 tabak).
- Bu turdaki beş görsel de belirgin, tek sembollü kompozisyonlar içeriyor.
- Görünüşten üretim yöntemi, kaynak veya lisans hakkında kesin hüküm verilemez; kalan 221 görsel incelenmiş sayılmaz.
- Hiçbir görsel eğitim hafızasına aktarılmadı. Otomatik sembol tanıma bu arşivle eğitilmedi.


## Onuncu örneklem incelemesi

Bu turda beş yeni fincan görseli incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `048_Fare.webp` | fincan / fare | Üst bölgede küçük bir fare profiline benzeyen koyu şekil var; figür diğer örneklere göre daha küçük ve daha az ayrıntılı. |
| `049_Maymun.webp` | fincan / maymun | Yüz, gövde ve kıvrımlı kuyruk çok belirgin; tek bakışta maymun figürü okunuyor. |
| `050_Timsah.webp` | fincan / timsah | Uzun gövde, çene ve kuyruk yatay bir timsah silueti oluşturuyor; şekil belirgin fakat kenarları telve dokulu. |
| `053_Ahtapot.webp` | fincan / ahtapot | Merkez gövde çevresinde sekiz kola benzeyen kıvrımlar düzenli ve açık biçimde dağılıyor; oldukça hazırlanmış bir sembol kompozisyonu izlenimi veriyor. |
| `054_Yunus.webp` | fincan / yunus | Sıçrayan yunus profili net biçimde seçiliyor; çevresindeki açık alan figürü güçlü biçimde ayırıyor. |

Fare örneğinde etiket görselden daha az kesin okunuyor; diğer dört görselde sembol daha açık. Ahtapotun kollarındaki düzenlilik, arşivin doğal fincan fotoğrafı olarak eğitimde kullanılmadan önce kaynak ve çekim geçmişinin doğrulanması gerektiğini bir kez daha gösteriyor.

### Kümülatif durum

- İncelenen örnek sayısı: 50 (38 fincan, 12 tabak).
- Örneklemde sembolü çok açık gösteren kompozisyonlar yanında, fare gibi daha belirsiz etiket eşleşmeleri de bulunuyor.
- Görsel görünüş; üretim yöntemi, kaynak, telvenin nasıl oluşturulduğu veya lisans hakkında kesin kanıt değildir. Bu sonuç yalnızca incelenen 50 dosyayla sınırlıdır.
- Hiçbir görsel eğitim hafızasına aktarılmadı. Otomatik sembol tanıma bu arşivle eğitilmedi.


## On birinci örneklem incelemesi

Bu turda beş yeni fincan görseli incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `055_Balina.webp` | fincan / balina | Büyük gövde, baş ve kuyruk net; balina profili kolayca okunuyor. |
| `056_Ari.webp` | fincan / arı | Kanatlar, gövde ve antenler ayrı ayrı seçiliyor; merkezde oldukça düzenli bir arı figürü var. |
| `057_Karinca.webp` | fincan / karınca | Tek bir karınca yerine fincan duvarında çok sayıda küçük karınca figürü ve izleri görülüyor; sahne kompozisyonu belirgin. |
| `058_UgurBocegi.webp` | fincan / uğur böceği | Gövde, baş ve açık renk benekler çok net; sembol yüksek kontrastla sunulmuş. |
| `059_Cekirge.webp` | fincan / çekirge | Uzun arka bacaklar, gövde ve antenler belirgin; çekirge profili kolayca ayırt ediliyor. |

Bu grupta etiket-görsel eşleşmeleri güçlü. Özellikle karınca görseli tekil şekil yerine tekrarlanan çoklu figürler içeriyor; ileride gerçek fincan fotoğraflarında tek bölge/tek sembol varsayımının her zaman geçerli olmayabileceğini hatırlatıyor.

### Kümülatif durum

- İncelenen örnek sayısı: 55 (43 fincan, 12 tabak).
- Bu beş görselin tümünde etiketlenen canlı/figürler görsel olarak belirgin.
- Görsel inceleme, fotoğrafların doğal kullanıcı fincanlarından geldiğini, üretim yöntemini veya lisansını kanıtlamaz. Değerlendirme yalnızca incelenen 55 dosyayla sınırlıdır.
- Hiçbir görsel eğitim hafızasına aktarılmadı; otomatik sembol tanıma bu arşivle eğitilmedi.


## On ikinci örneklem incelemesi

Bu turda beş yeni fincan görseli incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `060_Sivrisinek.webp` | fincan / sivrisinek | İnce bacaklar, gövde ve kanat/anten çizgileri üst bölgede seçiliyor; küçük ama belirgin bir böcek figürü. |
| `061_Akrep.webp` | fincan / akrep | Kıskaçlar, gövde ve yukarı kıvrılan kuyruk kolayca ayırt ediliyor; çok net bir akrep kompozisyonu. |
| `062_Salyangoz.webp` | fincan / salyangoz | Görselin merkezinde belirgin bir spiral var; ancak kabuk dışında baş ve gövde ayrıntıları seçilmediği için salyangoz etiketi tek başına görselden doğrulanamıyor. |
| `063_Tirtil.webp` | fincan / tırtıl | Üst kenarda sıralı koyu parçalar görülüyor; bütünlüklü baş/gövde/ayak ayrımı net değil, tırtıl yorumu belirsiz. |
| `064_Sinek.webp` | fincan / sinek | Gövde, kanatlar ve bacaklara benzeyen uzantılar merkezde seçiliyor; sinek figürü genel olarak okunaklı. |

Bu grup önemli bir ayrım gösteriyor: bazı dosyalarda etiketlenen canlı açıkça görünürken, salyangoz ve tırtıl örneklerinde etiket görselden güvenle doğrulanamıyor. Bu nedenle dosya adını tek başına doğru etiket kabul etmek uygun değil.

### Kümülatif durum

- İncelenen örnek sayısı: 60 (48 fincan, 12 tabak).
- Bu beşli içinde en az iki örneğin etiketi yalnızca görüntüden güvenle doğrulanamıyor.
- Görsellerin kaynağı, üretim yöntemi ve lisansı görünüşten kanıtlanamaz; kalan 206 dosya henüz incelenmedi.
- Hiçbir görsel eğitim hafızasına aktarılmadı. Arşiv, gerçek kullanıcı fotoğraflarıyla karıştırılmadı ve otomatik sembol tanıma bu arşivle eğitilmedi.


## On üçüncü örneklem incelemesi

Bu turda beş yeni fincan görseli incelendi:

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `065_Bocek.webp` | fincan / böcek | Baş, gövde, kanatlar/sert kanat örtüleri ve bacaklar simetrik, çok belirgin bir böcek figürü oluşturuyor. |
| `066_Solucan.webp` | fincan / solucan | Koyu iz kıvrımlı ve uzun; ancak baş, segment veya ayırt edici solucan ayrıntısı görünmüyor. Etiket yalnızca görüntüden doğrulanamıyor. |
| `067_DenizKabugu.webp` | fincan / deniz kabuğu | Telve geniş, dallanan/katmanlı bir alan oluşturuyor; belirgin bir kabuk konturu veya spiral kabuk seçilemiyor. Etiket belirsiz. |
| `068_Mercan.webp` | fincan / mercan | Dallanmış, ağaçsı yapı çok net; mercan benzeri yorum mümkün, ancak ağaç/dal görünümüyle de karışabilir. |
| `069_Karides.webp` | fincan / karides | Kavisli gövde, kuyruk, bıyık ve küçük uzantılar net; karides figürü güçlü biçimde okunuyor. |

Bu örneklemde iki etiket görselden doğrulanamıyor; mercan ise benzer dallı şekillerle karışabilecek durumda. Bu tür örnekleri otomatik eğitim sınıfına dahil etmek yanlış eşleşme riskini artırır.

### Kümülatif durum

- İncelenen örnek sayısı: 65 (53 fincan, 12 tabak).
- Bu turda böcek ve karides görselleri belirgin; solucan ve deniz kabuğu etiketleri zayıf, mercan yorumu orta belirsizlikte.
- Görsel görünüş kaynak, üretim yöntemi veya lisansı kanıtlamaz. Sonuçlar yalnızca incelenen 65 dosya için geçerlidir.
- Hiçbir görsel eğitim hafızasına aktarılmadı; otomatik sembol tanıma bu arşivle eğitilmedi.


## On dördüncü örneklem incelemesi

Bu turda sıradaki beş manifest kaydı (070–074) açılarak incelendi. 074_El.webp daha önceki örneklemde de yer aldığından yeni benzersiz dosya sayısına ikinci kez eklenmedi.

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| 070_Kalamar.webp | fincan / kalamar | Baş/gövde ve aşağı kıvrılan çok sayıda kol belirgin; kalamar figürü kolayca okunuyor. Kolların düzenli ve çizgisel görünümü hazırlanmış sembol kompozisyonu olasılığını düşündürüyor, ancak kaynağı kanıtlamıyor. |
| 071_Goz.webp | fincan / göz | Göz, iris ve çevresindeki kontur çok net. Şekil, telve izleriyle özellikle oluşturulmuş yüksek kontrastlı bir göz kompozisyonu gibi görünüyor. |
| 072_Kalp.webp | fincan / kalp | Açık renk kalp, koyu telve alanının ortasında kusursuza yakın ve belirgin biçimde ayrışıyor; sembol sunumu izlenimi güçlü. |
| 073_KirikKalp.webp | fincan / kırık kalp | Kalp silueti ve ortasındaki çatlak çizgileri çok açık; etiket-görsel eşleşmesi güçlü, kompozisyon oldukça kontrollü. |
| 074_El.webp | fincan / el | Parmaklar ve avuç içi belirgin bir el silueti oluşturuyor. Bu dosya önceki örneklemde de incelendi; tekrar sayılmadı. |

### Bu turun değerlendirmesi

- Dört yeni benzersiz dosya incelendi; göz, kalp ve kırık kalp örnekleri son derece okunaklı, kalamar da belirgin bir figür.
- Bu görünüm, fotoğrafların doğal kullanıcı fincanlarından geldiğini veya telvenin kendiliğinden bu biçimde biriktiğini kanıtlamaz.
- Önceki rapor bölümlerinde üç dosya tekrarlanmıştı (050_Timsah.webp, 065_Bocek.webp, 267_Tabak_Dag.webp). Bu nedenle kümülatif sayım benzersiz dosya adına göre düzeltildi: **64 benzersiz görsel (52 fincan, 12 tabak)**.
- Hiçbir görsel eğitim hafızasına aktarılmadı. Kaynak/provenans ve lisans doğrulaması yapılmış sayılmaz; arşiv otomatik sembol tanıma için kullanılmadı.


## On beşinci örneklem incelemesi

Bu turda manifest sırasındaki 075–079 numaralı beş yeni fincan görseli incelendi.

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| 075_TokalaSma.webp | fincan / tokalaşma | İki elin tokalaşması çok net; parmak ve el konturları düzenli, özellikle oluşturulmuş sembol kompozisyonu izlenimi güçlü. |
| 076_BasparmakYukari.webp | fincan / başparmak yukarı | El ve yukarı kalkmış başparmak çok belirgin; parmak boğumları sıralı ve şekil yüksek kontrastlı. Hazırlanmış kompozisyon olasılığını düşündürüyor. |
| 077_AyakIzi.webp | fincan / ayak izi | Taban ve beş parmak izi açıkça seçiliyor; etiket-görsel eşleşmesi güçlü, şekil oldukça kontrollü. |
| 078_Bebek.webp | fincan / bebek | Yana yatmış bebek/embriyo benzeri figür okunabiliyor; ancak yüz ve uzuv ayrıntıları net değil, etiket eşleşmesi orta güven düzeyinde. |
| 079_Gelin.webp | fincan / gelin | Baş ve geniş gelinlik silueti belirgin; duvak/elbise çizgileri kontrollü bir figür oluşturuyor. |

### Sayım düzeltmesi ve değerlendirme

- Bu turda beş yeni dosya incelendi; 075, 076 ve 077 çok net semboller, 078 daha belirsiz, 079 ise belirgin bir figür sunuyor.
- Önceki kümülatif sayımda hata vardı. Rapor içindeki dosya adları tekilleştirildiğinde bu tur öncesinde **64 benzersiz görsel (52 fincan, 12 tabak)** bulunuyordu. Bu beş yeni fincan görseliyle doğru toplam **69 benzersiz görsel (57 fincan, 12 tabak)** oldu.
- Görsellerin gerçek kullanıcı fincanlarından geldiği, telvenin doğal biçimde bu şekilleri oluşturduğu veya kaynak/lisans durumu kanıtlanmış değildir. Hiçbir görsel eğitim hafızasına aktarılmadı.


## On altıncı örneklem incelemesi

Bu turda manifest sırasındaki 080–084 numaralı beş yeni fincan görseli incelendi.

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| 080_Damat.webp | fincan / damat | Takım elbiseli erkek figürü baş, gövde ve kıyafet ayrıntılarıyla çok net; telve özellikle figür biçiminde düzenlenmiş izlenimi veriyor. |
| 081_InsanSilueti.webp | fincan / insan silueti | Açık renk insan silueti koyu telve alanı içinde belirgin; baş ve gövde kolayca seçiliyor. |
| 082_Dudak.webp | fincan / dudak | İki dudak ve aradaki ince açıklık kusursuza yakın biçimde ayrışıyor; güçlü bir sembol sunumu izlenimi var. |
| 083_Kulak.webp | fincan / kulak | Kulak dış hattı ve iç kıvrımları çok net, çizgisel ve kontrollü. |
| 084_Burun.webp | fincan / burun | Burun profili kısmen seçiliyor; çevresindeki telve yoğunluğu nedeniyle sınırlar diğer örneklere göre daha az net. Etiket eşleşmesi orta güven düzeyinde. |

### Bu turun değerlendirmesi

- Beş dosyanın tamamı incelendi. Damat, insan silueti, dudak ve kulak belirgin; burun yorumu daha belirsiz.
- Önceki raporun dosya adları tekilleştirilmiş toplamı bu tur öncesinde **69 benzersiz görsel (57 fincan, 12 tabak)** idi. Bu beş yeni dosyayla toplam **74 benzersiz görsel (62 fincan, 12 tabak)** oldu.
- Bu beş dosyanın tamamı fincan görselidir. Kaynak/provenans ve lisans doğrulanmış değildir; görünüşleri doğal kullanıcı telvesi olduklarını kanıtlamaz.
- Hiçbir görsel eğitim hafızasına aktarılmadı.


## On yedinci örneklem incelemesi

Bu turda manifest sırasındaki 085–089 numaralı beş fincan görseli incelendi.

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| 085_Beyin.webp | fincan / beyin | Merkezde kıvrımlı beyin benzeri yapı seçiliyor; ancak kıvrımlar düzensiz ve etiket eşleşmesi tek başına kesin değil. Orta güven. |
| 086_Kemik.webp | fincan / kemik | İki ucu genişleyen uzun kemik silueti çok açık ve yüksek kontrastlı; hazırlanmış sembol kompozisyonu izlenimi güçlü. |
| 087_KuruKafa.webp | fincan / kuru kafa | Göz boşlukları, burun ve diş hattıyla kafatası yüzü son derece net; kontrollü kompozisyon görünümü veriyor. |
| 088_Hayalet.webp | fincan / hayalet | Baş, yüz ve aşağı doğru genişleyen örtü/beden biçimi belirgin; hayalet yorumu mümkün, ancak insan/örtülü figür olarak da okunabilir. Orta güven. |
| 089_Melek.webp | fincan / melek | İnsan figürü ve iki yana açılan kanatlar çok belirgin; sembol düzeni oldukça kontrollü. |

### Kümülatif sayım notu

- Bu turda beş yeni dosya incelendi. Önceki rapordaki dosya adları yeniden tekilleştirildiğinde **74 benzersiz görsel (62 fincan, 12 tabak)** bulunuyordu. Bu beş yeni fincan görseliyle güncel toplam **78 benzersiz görsel (66 fincan, 12 tabak)** oldu.
- Önceki bölümlerde yer alan ara toplamlar arasında tutarsızlık vardı; bu son tekilleştirilmiş dosya adı sayımı, eski ara toplamların yerine esas alınmalıdır.
- Görsellerin kaynağı/provenansı ve lisansı doğrulanmış değildir. Görsel görünümü doğal kullanıcı telvesi olduğunu kanıtlamaz. Hiçbir görsel eğitim hafızasına aktarılmadı.


## On sekizinci örneklem incelemesi

Bu turda manifest sırasındaki 090–094 numaralı beş fincan görseli incelendi.

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| 090_Seytan.webp | fincan / şeytan | İki yana kıvrılan boynuz benzeri üst hat ve aşağı uzanan gövde seçiliyor; şeytan yorumu mümkün fakat figür bütünüyle açık değil. Orta güven. |
| 091_KralKralice.webp | fincan / kral-kraliçe | Taçlı, profilden insan başı/gövdesi belirgin; kral veya kraliçe ayrımı görselden yapılamıyor. Taçlı kişi yorumu yüksek güven. |
| 092_IkiKisi.webp | fincan / iki kişi | Birbirine dönük iki yüz ve üst bedenleri çok net; etiketle güçlü eşleşme. |
| 093_Aile.webp | fincan / aile | El ele duran iki yetişkin ve iki çocuk silueti açıkça görülüyor; aile kompozisyonu belirgin ve kontrollü. |
| 094_KosanInsan.webp | fincan / koşan insan | Üst sol bölgede hareket halinde insan benzeri bir şekil var; koşma yorumu olası ancak uzuvlar tam ayrışmıyor. Orta güven. |

### Kümülatif sayım

- Bu tur öncesi rapordaki tekil dosya sayısı **78 (66 fincan, 12 tabak)** idi. Beş yeni fincan dosyasıyla toplam **83 benzersiz görsel (71 fincan, 12 tabak)** oldu.
- Görseldeki belirgin ve belirsiz yorumlar ayrı kaydedildi; dosya etiketini otomatik olarak doğru kabul etmedim.
- Görsellerin kaynağı/provenansı ve lisansı doğrulanmış değildir. Hiçbir görsel eğitim hafızasına aktarılmadı.


## Yeni örneklem incelemesi: 095–099

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `095_Meditasyon.webp` | fincan / meditasyon | Oturan meditasyon figürü çok belirgin; insan gövdesi ve bağdaş kurmuş bacaklar tek, yüksek kontrastlı bir siluet oluşturuyor. |
| `096_TirmananInsan.webp` | fincan / tırmanan insan | Yukarı uzanan kolu ve basamak alan bacağı seçilen tırmanıcı figürü belirgin; sembol özellikle okunur hâle getirilmiş. |
| `097_DansEdenKadin.webp` | fincan / dans eden kadın | Kolları açık, hareket hâlindeki kadın silueti belirgin; telve büyük ölçüde tek figür çevresinde toplanmış. |
| `098_Dedektif.webp` | fincan / dedektif | Şapkalı ve paltolu insan silueti çok net; dedektif yorumu kıyafet/pozla destekleniyor ancak yine de etiketin yorumsal olduğu not edilmeli. |
| `099_Buyucu.webp` | fincan / büyücü | Sivri şapkalı, asa benzeri nesne taşıyan figür açıkça seçiliyor; masalsı karakter görünümü oldukça düzenlenmiş. |

Bu beş dosyanın tamamında tekil insan/karakter siluetleri yüksek kontrastla ve kolay okunacak biçimde öne çıkarılmış. Görünüm, önceden belirlenmiş sembolü göstermeye yönelik düzenlenmiş örnek izlenimi veriyor; ancak yalnızca görsele bakarak kaynağı veya üretim yöntemini kanıtlamak mümkün değil. Özellikle `098_Dedektif.webp` ve `099_Buyucu.webp` etiketleri, doğrudan nesne tanımından ziyade karakter yorumuna dayanıyor.

Bu beş örnek de doğrulanmış doğal kullanıcı fotoğrafı eğitim verisi sayılmadı. Hiçbiri `saveTrainingSample()` veya sembol tanıma hafızasına aktarılmadı. Veri kümesinin kaynağı/provenansı belirsiz olduğundan bu görseller eğitim amacıyla kullanılmamalı.


## Yeni örneklem incelemesi: 100–104

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `100_DenizKizi.webp` | fincan / deniz kızı | İnsan gövdesi ve balık kuyruğu benzeri alt bölüm tek bir figür olarak seçiliyor; deniz kızı yorumu belirgin ancak kompozisyon oldukça düzenlenmiş. |
| `101_Peri.webp` | fincan / peri | Küçük insan silueti ve kanat benzeri iki şekil net; peri yorumu görsel düzenle destekleniyor. |
| `102_Vampir.webp` | fincan / vampir | Pelerinli, sivri/uzun yüzlü karakter silueti güçlü; vampir kimliği doğrudan telveden kanıtlanamaz, karakter etiketi yorumsal. |
| `103_KasliKol.webp` | fincan / kaslı kol | Bükülmüş kol ve belirgin pazu biçimi yüksek kontrastla seçiliyor; tek parçalı, hedeflenmiş şekil izlenimi veriyor. |
| `104_Bacak.webp` | fincan / bacak | Kalça/diz/ayak yönelimi olan tek bacak silueti belirgin; etiket görsel biçimle uyumlu. |

Bu beş örnek de tek bir hedef şekli kolay okunacak biçimde öne çıkarıyor. Görsel görünüm önceden düzenlenmiş sembol gösterimi izlenimi verse de yalnızca görüntüden kaynağı veya üretim yöntemini kanıtlamak mümkün değil. Özellikle `100_DenizKizi.webp`, `101_Peri.webp` ve `102_Vampir.webp` doğrudan nesne tanımından çok karakter yorumuna dayanıyor.

Bu dosyalar doğrulanmış doğal kullanıcı fotoğrafı eğitim verisi kabul edilmedi. Hiçbiri `saveTrainingSample()` veya sembol tanıma hafızasına aktarılmadı. Veri kümesinin kaynak/provenans bilgisi doğrulanana kadar eğitimde kullanılmamalı.


## Yeni örneklem incelemesi: 105–109

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `105_Dis.webp` | fincan / diş | İki köklü azı dişini andıran tek koyu şekil çok net; simetrik ve hedeflenmiş kompozisyon izlenimi veriyor. |
| `106_Agac.webp` | fincan / ağaç | Gövde ve çok sayıda dallı taç belirgin; ağaç silueti okunaklı, ancak üst bölüm telve dokusuyla yoğun biçimde doldurulmuş. |
| `107_CamAgaci.webp` | fincan / çam ağacı | Üçgensi, katmanlı dallar ve dik gövde çam ağacı yorumunu destekliyor; şekil oldukça düzenli. |
| `108_Palmiye.webp` | fincan / palmiye | İnce gövde ve iki yana açılan uzun yapraklar net; palmiye silueti yüksek okunabilirlikte. |
| `109_Kaktus.webp` | fincan / kaktüs | Dikey ana gövde ve iki yana çıkan kollarla kaktüs biçimi çok net; belirgin biçimde tek sembole odaklanmış. |

Bu beş görselde etiketlenen şekiller kolay seçiliyor; özellikle diş, palmiye ve kaktüs örnekleri tek ve yüksek kontrastlı sembol kompozisyonları. Ağaç ve çam ağacı görüntüleri de okunaklı, fakat doğal telve dağılımından çok hedef sembolü göstermek üzere düzenlenmiş olabilir. Görünüş tek başına kaynağı veya üretim yöntemini kanıtlamaz.

Hiçbiri doğrulanmış doğal kullanıcı fotoğrafı eğitim verisi sayılmadı; `saveTrainingSample()` veya sembol tanıma hafızasına aktarılmadı. Kaynak/provenans doğrulanana kadar eğitimde kullanılmamalı.


## Yeni örneklem incelemesi: 110–114

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `110_Cicek.webp` | fincan / çiçek | Merkezden dışa yayılan çok sayıda geniş taç yaprağı ve yuvarlak merkez belirgin; çiçek biçimi güçlü, ancak kompozisyon oldukça simetrik. |
| `111_Gul.webp` | fincan / gül | İç içe kıvrılan taç yaprakları gül formunu çok net veriyor; telve çizgileri neredeyse spiral bir desen oluşturuyor. |
| `112_Aycicegi.webp` | fincan / ayçiçeği | Yuvarlak koyu merkez ve çevresindeki düzenli yaprak/ray biçimleri ayçiçeği yorumunu güçlü biçimde destekliyor. |
| `113_Lale.webp` | fincan / lale | Uzun sap, yaprak ve yukarıdaki kapalı çiçek başı lale siluetini belirgin kılıyor; tek figür hâlinde düzenlenmiş. |
| `114_DortYaprakliYonca.webp` | fincan / dört yapraklı yonca | Dört ayrı koyu yaprak ve ince sap çok net; yonca biçimi yüksek kontrastlı ve simetrik. |

Bu beş görselde çiçek/bitki sembolleri olağanüstü okunaklı ve çoğunlukla simetrik. Bu görünüm hedef sembolü göstermek için düzenlenmiş örnek izlenimi verebilir; yalnızca görüntüye bakarak kaynağı veya üretim yöntemini kanıtlamak mümkün değildir.

Hiçbiri doğrulanmış doğal kullanıcı fotoğrafı eğitim verisi sayılmadı; `saveTrainingSample()` veya sembol tanıma hafızasına aktarılmadı. Kaynak/provenans doğrulanana kadar eğitimde kullanılmamalı.


## Yeni örneklem incelemesi: 115–119

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `115_SonbaharYapragi.webp` | fincan / sonbahar yaprağı | Sapı ve girintili, çok loblu yaprak kenarı belirgin; tek büyük yaprak biçimi fincan tabanında neredeyse tam bir amblem gibi duruyor. |
| `116_YesilYaprak.webp` | fincan / yeşil yaprak | Tek, uzun oval yaprak ve ince orta damar/uzantı çok net; koyu telve neredeyse kusursuz bir yaprak silueti oluşturuyor. |
| `117_Mantar.webp` | fincan / mantar | Şapka ve sap biçimi son derece açık; merkezde tek başına ve yüksek kontrastlı bir mantar figürü var. |
| `118_Dag.webp` | fincan / dağ | Birden fazla sivri zirve ve aradaki vadiler belirgin; dağ sırası yorumu güçlü, ancak telve tabakası geniş ve yoğun. |
| `119_Yanardag.webp` | fincan / yanardağ | Ortadaki koyu kütle ve yukarı doğru çıkan dallı/akışkan çizgiler volkanik patlama veya lav akışı izlenimi verebilir; yanardağ etiketi makul fakat tek anlamlı değil. |

Bu grupta yaprak, mantar ve dağ biçimleri oldukça kolay okunuyor; özellikle 115–117 tek hedef sembolü merkezleyen düzenli kompozisyonlar. 119 için yanardağ yorumu daha belirsiz ve alternatif şekil okumaları mümkün. Yalnızca görsellerden kaynak veya üretim yöntemi kanıtlanamaz.

Hiçbiri doğrulanmış doğal kullanıcı fotoğrafı eğitim verisi kabul edilmedi; `saveTrainingSample()` veya sembol tanıma hafızasına aktarılmadı. Kaynak/provenans doğrulanana kadar eğitimde kullanılmamalı.


## Yeni örneklem incelemesi: 121–125

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `121_Col.webp` | fincan / çöl | Fincanın içinde dalgalı, katmanlı ve birbirini izleyen açık-koyu çizgiler görülüyor. Çöl kum tepeleri/ufuk çizgileri gibi okunabilir; ancak tek ve kesin bir çöl silueti değil. Etiket yorumsal. |
| `122_Gunes.webp` | fincan / güneş | Merkezî koyu daireden çevreye yayılan çok sayıda ışın net bir güneş biçimi oluşturuyor. Bu dosya önceki örneklemde de incelenmişti; tekrar sayılmadı. |
| `123_Ay.webp` | fincan / ay | Fincanın üst sol iç yüzeyinde belirgin hilal biçimi var; alt bölümdeki telve lekeleri ay sembolünün parçası olarak güvenle yorumlanamıyor. Hilal eşleşmesi güçlü. |
| `124_Yildiz.webp` | fincan / yıldız | Beş köşeli, dolu yıldız biçimi çok net ve yüksek kontrastlı; tek hedef sembolü merkezde sunulmuş. |
| `125_KayanYildiz.webp` | fincan / kayan yıldız | Uzun, çapraz bir iz ve uçta yoğunlaşan telve yıldız/kayan yıldız yorumunu destekliyor; ancak belirgin beş köşeli yıldız başı seçilmediğinden etiket orta güven düzeyinde. |

Bu turda 121, 123, 124 ve 125 yeni benzersiz dosyalar olarak incelendi. 122_Gunes.webp daha önce incelendiği için tekrar sayılmadı. Görsel görünümü dosyaların doğal kullanıcı telvesi olduğunu, kaynağını, üretim yöntemini veya lisansını kanıtlamaz. Hiçbir görsel eğitim hafızasına aktarılmadı; arşiv otomatik sembol tanıma için kullanılmadı.



### Güncel benzersiz dosya sayımı

Dosya adları tekilleştirilerek raporun erişilebilen tam metninde **118 benzersiz görsel** sayıldı: **106 fincan ve 12 tabak**. Sayım, raporda açıkça geçen dosya adlarına dayanır.


## Yeni örneklem incelemesi: 186–195

Bu turda manifestte fincan olarak kayıtlı on yeni dosya açılarak görsel içerikleri incelendi.

| Dosya | Manifest etiketi | Gözlem |
|---|---|---|
| `186_Kalkan.webp` | fincan / kalkan | Kalkan biçimi çok net; ancak sembol fincanın içinde değil, fincanın arkasındaki duvar yüzeyinde telveyle oluşturulmuş görünüyor. Fincan fotoğrafı eğitim örneği olarak uygun değil. |
| `187_OkYay.webp` | fincan / ok-yay | Yay, kiriş ve ok ucu belirgin; ok-yay kompozisyonu fincan tabanına çok düzenli biçimde yerleştirilmiş. |
| `188_Balta.webp` | fincan / balta | Balta başı ve uzun sapı tek, yüksek kontrastlı bir siluet oluşturuyor; hedef sembolü özellikle görünür kılan düzenli bir şekil. |
| `189_Cekic.webp` | fincan / çekiç | Çekiç başı ve sapı kolayca seçiliyor; tek sembollü ve kontrollü bir kompozisyon. |
| `190_Makas.webp` | fincan / makas | İki halka, merkez bağlantısı ve açık bıçaklar net biçimde seçiliyor; makas etiketi görselle güçlü eşleşiyor. |
| `191_Bicak.webp` | fincan / bıçak | Uzun bıçak ve ayrı sap bölümü çok belirgin; sade, yüksek kontrastlı bir bıçak silueti. |
| `192_Kasik.webp` | fincan / kaşık | Geniş kaşık haznesi ve uzun sapı net; tek parça, kolay tanınan bir kompozisyon. |
| `193_Catal.webp` | fincan / çatal | Sap ve dört diş açıkça ayırt ediliyor; etiket-görsel eşleşmesi güçlü. |
| `194_Tabak.webp` | fincan / tabak | Fincan tabanında eş merkezli halka/spiral tortu deseni var; ayrı bir tabak nesnesi görünmüyor. “Tabak” etiketi görüntüden doğrulanamıyor. |
| `195_Sise.webp` | fincan / şişe | Dar boyun, kapak/ağız ve geniş gövde belirgin bir şişe silueti oluşturuyor; sembol oldukça okunaklı. |

### Bu turun değerlendirmesi

- On dosyanın tamamı açıldı; manifestte onunun da yüzeyi fincan olarak kayıtlı.
- Kalkan görselindeki sembol fincan dışında, arka duvar yüzeyinde yer alıyor. 194_Tabak görselinde ise tabak nesnesi yerine fincan içinde halkalı tortu deseni görülüyor; bu iki örnekte etiket/yüzey doğruluğu ayrıca sorgulanmalı.
- Diğer nesneler çok belirgin ve tek sembollü kompozisyonlar. Bu görünüm doğal kullanıcı telvesinden geldiklerini kanıtlamaz; kaynak, lisans ve üretim geçmişi bilinmiyor.
- Hiçbir görsel eğitim hafızasına aktarılmadı; `saveTrainingSample()` çağrılmadı ve otomatik sembol tanıma bu arşivle eğitilmedi.

### Güncel benzersiz dosya sayımı

Önceki raporun erişilebilen tam metninde tekilleştirilmiş sayım 118 idi (106 fincan, 12 tabak). Bu turdaki on yeni ve benzersiz dosyanın tamamı manifestte fincan olarak kayıtlı olduğundan güncel toplam **128 benzersiz görsel: 116 fincan ve 12 tabak** olarak güncellendi. Sayım, raporda açıkça listelenen dosya adlarına dayanır; henüz incelenmeyen arşiv dosyaları bu sayıya dahil değildir.


## Yeni örneklem incelemesi: 196–205

Bu turda manifestte fincan olarak kayıtlı on yeni dosya tek tek açılarak incelendi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| `196_Bardak.webp` | fincan / bardak | Bardak silueti fincanın dışında, arka plandaki duvar yüzeyinde telveyle çizilmiş. Fincan içi sembol örneği olarak yüzey/konum uyumsuz. |
| `197_Mum.webp` | fincan / mum | Fincan tabanında mum biçimi çok net; üstte gerçek alev görüntüsü de var. Alevin telve deseninden geldiği söylenemez; fotoğraf kontrollü/kompoze görünüyor. |
| `198_Lamba.webp` | fincan / lamba | Abajur başlığı, gövde ve ayak tek parça lamba silueti oluşturuyor; çok net ve düzenli. |
| `199_Ampul.webp` | fincan / ampul | Ampulün yuvarlak başı ve çizgili vida tabanı açıkça seçiliyor; güçlü etiket eşleşmesi. |
| `200_Semsiye.webp` | fincan / şemsiye | Kubbe, dilimli kenar ve kıvrık sap net; tek sembollü, düzenlenmiş bir kompozisyon. |
| `201_Canta.webp` | fincan / çanta | Gövde, üst kenar ve sap belirgin; çanta biçimi kolayca ayırt ediliyor. |
| `202_Ayakkabi.webp` | fincan / ayakkabı | Görsel özellikle yüksek topuklu kadın ayakkabısı biçiminde; genel “ayakkabı” etiketinden daha dar bir şekil. |
| `203_Elbise.webp` | fincan / elbise | Baş/üst gövde ve geniş etekli elbise silueti çok belirgin; insan figürüyle birleştirilmiş stilize kompozisyon. |
| `204_Pantolon.webp` | fincan / pantolon | Bel kısmı ve iki paça net; pantolon şekli kolayca tanınıyor. |
| `205_Gomlek.webp` | fincan / gömlek | Yaka, omuzlar, kısa kollar ve gövde belirgin; gömlek/tişört benzeri siluet çok net. |

### Bu turun değerlendirmesi

- On dosyanın tamamı açıldı; manifestte onunun da yüzeyi fincan olarak kayıtlı.
- `196_Bardak.webp` sembolü fincan dışında, duvar yüzeyinde. Bu nedenle fincan içi telve sembolü olarak geçerli değil.
- `197_Mum.webp` içinde alevin fotoğrafik olarak bulunması, telve analizinde alev algılandığı anlamına gelmez; alev ayrı görsel unsur olarak değerlendirilmelidir.
- Kalan sekiz şekil çok net ve tek sembollü/özenle düzenlenmiş görünüyor. Kaynak ve üretim geçmişi bilinmediğinden gerçek kullanıcı fincanı oldukları kanıtlanmış değildir.
- Hiçbir görsel eğitim hafızasına aktarılmadı; `saveTrainingSample()` çağrılmadı ve otomatik sembol tanıma bu arşivle eğitilmedi.

### Güncel benzersiz dosya sayımı

Önceki raporun erişilebilen tam metninde tekilleştirilmiş sayım 128 idi (116 fincan, 12 tabak). Bu turdaki on yeni ve benzersiz dosyanın tamamı manifestte fincan olarak kayıtlı olduğundan güncel toplam **138 benzersiz görsel: 126 fincan ve 12 tabak** olarak güncellendi. Sayım, raporda açıkça listelenen dosya adlarına dayanır; henüz incelenmeyen arşiv dosyaları bu sayıya dahil değildir.


## Yeni örneklem incelemesi: 206–215

Bu turda manifestteki 206–215 aralığı kontrol edildi. 211_Elma.webp önceki örneklemde incelendiği için yeniden sayılmadı; diğer dokuz dosya bu turda açıldı.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 206_Ceket.webp | fincan / ceket | Yaka, ön açıklık, iki ön parça ve kolları olan ceket silueti fincan içinde çok belirgin; hedef şekil oldukça düzenli. |
| 207_Kravat.webp | fincan / kravat | Düğüm ve aşağı doğru daralan uzun kravat gövdesi çok net; neredeyse grafik bir tek sembol kompozisyonu. |
| 208_Kolye.webp | fincan / kolye | Zincir biçimindeki yay ve aşağıdaki yuvarlak/oval uç birlikte kolye olarak okunuyor; şekil belirgin ve kontrollü. |
| 209_Bilezik.webp | fincan / bilezik | Fincan duvarında geniş, koyu ve halka biçimli telve birikimi var; ancak ayrı bir bilezik silueti veya ayırt edici detay seçilemiyor. Etiket görselden güvenle doğrulanamıyor. |
| 210_Kupe.webp | fincan / küpe | İki benzer sarkan küpe biçimi; kanca, küçük bağlantı ve alt süs bölümleri belirgin. Etiketle güçlü eşleşme. |
| 211_Elma.webp | fincan / elma | Daha önce incelendi: gövde, sap ve yaprak ayrıntıları merkezde net bir elma silueti oluşturuyor. Tekrar sayılmadı. |
| 212_Armut.webp | fincan / armut | Geniş alt gövde, daralan üst bölüm ve kıvrık sap net bir armut silueti oluşturuyor. |
| 213_Muz.webp | fincan / muz | Kavisli, uzun gövde ve uç kısmındaki kısa sap belirgin; muz şekli kolayca tanınıyor. |
| 214_Cilek.webp | fincan / çilek | Kalp/konik meyve gövdesi, üstte yapraklı taç ve yüzey benekleri açıkça seçiliyor; çok belirgin bir sembol kompozisyonu. |
| 215_Uzum.webp | fincan / üzüm | Çok sayıda yuvarlak üzüm tanesi, salkım düzeni ve üstte kıvrımlı sap/asma izi net; etiketle güçlü eşleşme. |

### Bu turun değerlendirmesi

- 206–215 aralığındaki on dosyanın tamamı kontrol edildi; 211 numaralı elma daha önce incelendiğinden tekrar sayılmadı. Bu turda dokuz yeni benzersiz dosya açıldı.
- Ceket, kravat, kolye, küpe ve meyve şekilleri belirgin; 209_Bilezik.webp etiketi ise görüntüden doğrulanamıyor.
- Fotoğrafların kaynağı, lisansı ve telvenin nasıl oluşturulduğu bilinmiyor. Görseldeki yüksek okunabilirlik, bunların doğal kullanıcı fincanlarından geldiğini kanıtlamaz.
- Hiçbir görsel eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı ve otomatik sembol tanıma bu arşivle eğitilmedi.

### Güncel benzersiz dosya sayımı

Önceki tekilleştirilmiş toplam 138 benzersiz görsel (126 fincan, 12 tabak) idi. Bu turda dokuz yeni ve benzersiz fincan dosyası eklendi. Güncel rapor toplamı 147 benzersiz görsel: 135 fincan ve 12 tabak oldu. Daha önce incelenen 211_Elma.webp ikinci kez sayılmadı. Sayım yalnızca raporda açıkça listelenen dosyalara dayanır.

## Yeni örneklem incelemesi: 216–225

Manifestteki on dosyanın tamamı açılarak incelendi. Görsel gözlemler:

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 216_Karpuz.webp | fincan / karpuz | Koyu telve alanı yarım daire/kavun-karpuz dilimi gibi geniş bir yay oluşturuyor; içteki açık benekler çekirdekleri andırıyor. Ancak görüntü fincan içi yerine kulpsuz, geniş tabak/kâse benzeri bir yüzeyde çekilmiş görünüyor; yüzey etiketi ayrıca doğrulanmalı. |
| 217_Portakal.webp | fincan / portakal | Yuvarlak meyve gövdesi ve üstte iki yaprak biçimi açıkça seçiliyor; portakal yorumu güçlü ve kompozisyon oldukça düzenli. |
| 218_Limon.webp | fincan / limon | Alt kısımda geniş yuvarlak telve birikimi, üstte tek yaprak/uzantı var; limonun uzun oval gövdesi net değil. Etiket görselden ancak düşük-orta güvenle okunabiliyor. |
| 219_Kiraz.webp | fincan / kiraz | İki yuvarlak meyve, ince saplar ve birleşme noktası belirgin; kiraz çifti çok net bir sembol kompozisyonu. |
| 220_Seftali.webp | fincan / şeftali | Yan yana iki yuvarlak lob, orta çizgi ve üst yaprak/sap biçimi şeftaliyi güçlü biçimde çağrıştırıyor; tek hedefli düzenli şekil. |
| 221_Ananas.webp | fincan / ananas | Oval gövde, çapraz dokulu kabuk ve üstte sivri yaprak tacı çok belirgin; ananas etiketiyle güçlü eşleşme. |
| 222_Nar.webp | fincan / nar | Geniş yuvarlak meyve gövdesi ve üstte taç biçimli çanak yapraklar açıkça görülüyor; nar silueti belirgin. |
| 223_Kavun.webp | fincan / kavun | Geniş üçgensi/dilim biçimli koyu alan var; kavun dilimi olarak yorumlanabilir ancak çekirdek veya kabuk ayrıntısı görünmüyor. Etiket kesin değil, karpuz dilimi gibi de okunabilir. |
| 224_Incir.webp | fincan / incir | Damla/armut biçimli gövde ve üstte kısa kıvrık sap net; incir silueti güçlü ve tek sembollü. |
| 225_Erik.webp | fincan / erik | Büyük, oval ve tek parça koyu birikim ile kısa sap görülüyor; erik yorumu mümkün ancak tek başına bu şekil başka yuvarlak meyvelerden güvenle ayrılamıyor. |

### Bu turun değerlendirmesi

- On dosyanın tamamı açıldı; bu turda on yeni benzersiz dosya incelendi.
- Portakal, kiraz, şeftali, ananas, nar ve incir görsellerinde etiketlenen meyve biçimleri belirgin. Limon, kavun ve erik etiketleri görselden kesin doğrulanamıyor.
- 216_Karpuz.webp manifestte fincan olarak kayıtlı olsa da görüntüde fincan kulpu/duvarı yerine geniş tabak veya kâse benzeri yüzey görünüyor; yüzey sınıflandırması şüpheli.
- Fotoğrafların kaynağı, lisansı ve telvenin nasıl oluşturulduğu bilinmiyor. Belirgin/özenle seçilmiş şekiller doğal kullanıcı fotoğrafı olduklarını kanıtlamaz.
- Hiçbir görsel eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı ve otomatik sembol tanıma bu arşivle eğitilmedi.

### Güncel benzersiz dosya sayımı

Önceki tekilleştirilmiş toplam 147 benzersiz görsel (135 fincan, 12 tabak) idi. Bu turdaki on dosya yeni ve benzersizdir; manifestte hepsi fincan olarak etiketlendi. Güncel rapor toplamı 157 benzersiz görsel: 145 fincan ve 12 tabak oldu. 216 numaralı görselde yüzey etiketi şüpheli olarak ayrıca işaretlendi; sayım manifest sınıfını esas alır.

## Yeni örneklem incelemesi: 226–235

Manifestteki on dosyanın tamamı açılarak incelendi. Görsel gözlemler:

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 226_Havuc.webp | fincan / havuç | Uzun, sivrilen gövde ve üstte dallı/yeşil taç benzeri telve uzantısı görülüyor; havuç silueti güçlü. |
| 227_Domates.webp | fincan / domates | Yuvarlak meyve gövdesi ve üstte yıldız biçimli çanak yaprak/sap düzeni çok belirgin; etiketle güçlü eşleşme. |
| 228_Biber.webp | fincan / biber | Uzun, kıvrımlı ve uca doğru daralan tek parça biçim biberi çağrıştırıyor; üstte sap uzantısı seçiliyor. Fincan ve tabak kadrajı mevcut, telve fincan içinde. |
| 229_Patlican.webp | fincan / patlıcan | Geniş damla/oval gövde ve üstte kıvrık sap/yeşil taç biçimi belirgin; patlıcan etiketi güçlü. |
| 230_Kabak.webp | fincan / kabak | Dilimli, yuvarlak gövde ve belirgin kıvrık sap bir balkabağı görünümü veriyor. Genel “kabak” etiketiyle uyumlu olsa da türü özellikle balkabağına yakın. |
| 231_Misir.webp | fincan / mısır | Uzun koçan biçimi, düzenli tane dokusu ve iki yana açılan yaprak/kabuk çizgileri çok net; güçlü eşleşme. |
| 232_Patates.webp | fincan / patates | Tek, oval ve düzensiz kenarlı telve alanı var; patatesi ayırt ettirecek göz/filiz ayrıntısı görünmüyor. Etiket düşük güvenli, genel oval şekil olarak kalıyor. |
| 233_Sogan.webp | fincan / soğan | Katmanlı, damla biçimli gövde ve üstte daralan boyun/sürgün çizgisi belirgin; soğan silueti güçlü. |
| 234_Sarimsak.webp | fincan / sarımsak | Yuvarlak-alt gövde, üstte sivrilen boyun ve çevresel dilim/diş çizgileri sarımsak başını güçlü biçimde çağrıştırıyor. |
| 235_Ekmek.webp | fincan / ekmek | Oval somun biçimi ve üst yüzeydeki birkaç paralel kesik çizgisi açıkça görülüyor; ekmek/somun yorumu çok belirgin. |

### Bu turun değerlendirmesi

- 226–235 aralığındaki on dosyanın tamamı açıldı; on yeni benzersiz dosya incelendi.
- Havuç, domates, biber, patlıcan, mısır, soğan, sarımsak ve ekmek görsellerinde hedef şekil belirgin. 230 numara özellikle balkabağı görünümünde; 232 patates ise yalnızca oval kütle olduğundan güvenilir biçimde ayırt edilemiyor.
- Görsellerde telve şekilleri oldukça düzenli ve hedef nesneye benzer biçimde yerleştirilmiş. Bu görünüm tek başına fotoğrafların kaynağını veya doğal kullanıcı fincanı olup olmadığını kanıtlamaz; kaynak ve lisans bilgisi bilinmiyor.
- Hiçbir görsel eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı ve otomatik sembol tanıma bu arşivle eğitilmedi.

### Güncel benzersiz dosya sayımı

Önceki tekilleştirilmiş toplam 157 benzersiz görsel (145 fincan, 12 tabak) idi. Bu turdaki on dosya yeni ve benzersizdir; manifestte hepsi fincan olarak etiketlendi. Güncel rapor toplamı 167 benzersiz görsel: 155 fincan ve 12 tabak oldu. Sayım manifest sınıfını esas alır.


## Yeni örneklem incelemesi: 236–245

Manifestteki on dosyanın tamamı açılarak incelendi. Görsel gözlemler:

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 236_Pasta.webp | fincan / pasta | Katmanlı yuvarlak pasta gövdesi, krema çizgileri ve üstte üç mum belirgin; pasta/doğum günü pastası yorumu çok güçlü. |
| 237_Dondurma.webp | fincan / dondurma | Üstte yuvarlak dondurma topu ve altta çapraz kafes dokulu külah net; etiketle çok güçlü eşleşme. |
| 238_Yumurta.webp | fincan / yumurta | Görüntüde yalnızca dikey oval koyu telve alanı var; kabuk, kırık yumurta veya sarı gibi ayırt edici ayrıntı yok. Yumurta etiketi doğrulanamıyor. |
| 239_Peynir.webp | fincan / peynir | Üçgenimsi peynir dilimi ve içindeki yuvarlak delikler çok belirgin; hedef şekil güçlü. |
| 240_Zeytin.webp | fincan / zeytin | Dal, yapraklar ve oval meyve taneleri bir arada net biçimde seçiliyor; zeytin dalı yorumu güçlü. |
| 241_Bal.webp | fincan / bal | Kavanoz gövdesi, ağız/kapak çizgileri ve üstte bal çubuğundan uzayan akış şekli belirgin; bal kavanozu kompozisyonu güçlü. |
| 242_KahveFincani.webp | fincan / kahve fincanı | Küçük fincan gövdesi ve sağa uzanan kulp açıkça seçiliyor; hedef nesne belirgin. |
| 243_Caydanlik.webp | fincan / çaydanlık | Gövde, kapak, solda emzik ve sağda kulp bir arada net; çaydanlık silueti çok güçlü. |
| 244_Tencere.webp | fincan / tencere | Geniş gövde, iki yan kulp ve üst kapak belirgin; tencere etiketi güçlü biçimde doğrulanıyor. |
| 245_Sandalye.webp | fincan / sandalye | Sırtlık, oturak ve ayaklar seçiliyor; sandalye biçimi anlaşılır, ancak telve çizgileri çevreye karışıyor. Orta-yüksek güven. |

### Bu turun değerlendirmesi

- 236–245 aralığındaki on dosyanın tamamı açıldı; on yeni benzersiz dosya incelendi.
- Pasta, dondurma, peynir, zeytin dalı, bal kavanozu, kahve fincanı, çaydanlık ve tencere şekilleri belirgin. 238_Yumurta.webp yalnızca oval telve alanı sunduğundan etiketi doğrulanamadı.
- Bu örneklerde hedef nesneler çoğunlukla çok düzenli ve tek bakışta okunabilir kompozisyonlarla sunuluyor. Bu, gerçek kullanıcı fincanı kökenini veya telvenin oluşum biçimini kanıtlamaz; kaynak/lisans bilgisi bilinmiyor.
- Hiçbir görsel eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı ve otomatik sembol tanıma bu arşivle eğitilmedi.

### Güncel benzersiz dosya sayımı

Önceki tekilleştirilmiş toplam 167 benzersiz görsel (155 fincan, 12 tabak) idi. Bu turdaki on dosya yeni ve benzersizdir; manifestte hepsi fincan olarak etiketlendi. Güncel rapor toplamı 177 benzersiz görsel: 165 fincan ve 12 tabak oldu. Sayım manifest sınıfını esas alır.


## Son örneklem incelemesi: 246–250

Manifestteki son beş dosyanın tamamı açılarak incelendi. Görsel gözlemler:

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 246_Masa.webp | fincan / masa | Yuvarlak masa tablası ve iki yanında sandalyeler açıkça seçiliyor. Hedef “masa” var, ancak kompozisyon masa-sandalye takımı; yalnız masa olarak etiketlemek kısmen eksik. |
| 247_Yatak.webp | fincan / yatak | Uzun dikdörtgen yatak gövdesi ve baş/yastık bölümü belirgin; yatak silueti güçlü. |
| 248_Koltuk.webp | fincan / koltuk | Sırtlık, oturma minderi ve iki kolçak net; tekli koltuk biçimi güçlü. |
| 249_Televizyon.webp | fincan / televizyon | Ekran çerçevesi, gövde ve iki anten çizgisi açıkça görülüyor; çok güçlü eşleşme. |
| 250_Buzdolabi.webp | fincan / buzdolabı | Dikey dikdörtgen gövde, iki kapak bölümü ve tutamak/ayrım çizgileri belirgin; güçlü eşleşme. |

### Bu turun değerlendirmesi

- 246–250 aralığındaki beş dosyanın tamamı açıldı; beş yeni benzersiz dosya incelendi.
- Yatak, koltuk, televizyon ve buzdolabı şekilleri belirgin. Masa örneği masa ile iki sandalyeyi birlikte gösterdiği için tek nesne etiketi eksik kalıyor.
- Bu son grup da hedef nesneleri düzenli ve kolay okunur kompozisyonlarla sunuyor. Görsellerin kaynağı ve lisans durumu bilinmiyor; görünüşleri tek başına gerçek kullanıcı fincanı olduklarını kanıtlamaz.
- Hiçbir görsel eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı. Arşiv, gerçek fotoğraf eğitim verisi olarak kullanılmadı.

### 250 görsellik sözlük denetimi – güncel sayım

Önceki tekilleştirilmiş toplam 177 benzersiz görsel (165 fincan, 12 tabak) idi. Bu turdaki beş dosya yeni ve benzersizdir; manifestte hepsi fincan olarak etiketlendi. Güncel rapor toplamı 182 benzersiz görsel: 170 fincan ve 12 tabak oldu. Bu sayı rapora alınmış benzersiz dosyaları ifade eder; manifest sınıflandırmasını esas alır.

## Tabak örneklem incelemesi: 271–280

Bu gruptaki on görsel GitHub deposundaki özgün WebP dosyaları açılarak tek tek incelendi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 271_Tabak_Kopek.webp | tabak / köpek | Oturan köpek silueti; baş, gövde ve kıvrık kuyruk belirgin. Güçlü eşleşme. |
| 272_Tabak_Kedi.webp | tabak / kedi | Oturan kedi silueti ve yukarı kıvrılan kuyruk açıkça seçiliyor. Güçlü eşleşme. |
| 273_Tabak_Aslan.webp | tabak / aslan | Yele, yüz profili ve gövde bir arada; aslan başı/gövdesi belirgin. Güçlü eşleşme. |
| 274_Tabak_Kaplan.webp | tabak / kaplan | Dört ayaklı büyük kedi gövdesi, kuyruk ve çizgili desenler seçiliyor. Kaplan etiketiyle uyumlu. |
| 275_Tabak_Fil.webp | tabak / fil | Büyük gövde, dört bacak ve uzun hortum net. Çok güçlü eşleşme. |
| 276_Tabak_Deve.webp | tabak / deve | Tek hörgüç, uzun boyun ve dört bacaklı siluet belirgin. Güçlü eşleşme. |
| 277_Tabak_Tavsan.webp | tabak / tavşan | Uzun kulaklar, gövde ve arka ayaklar açıkça seçiliyor. Çok güçlü eşleşme. |
| 278_Tabak_Baykus.webp | tabak / baykuş | İki büyük göz, kulak püskülleri ve gövde simetrik biçimde belirgin. Çok güçlü eşleşme. |
| 279_Tabak_Kartal.webp | tabak / kartal | Açık kanatlar, kanca gagalı baş ve pençeler belirgin. Güçlü eşleşme. |
| 280_Tabak_Guvercin.webp | tabak / güvercin | Baş, gaga, gövde ve kanat biçimi net; güvercin silueti güçlü. |

### Bu turun değerlendirmesi

- 271–280 aralığındaki on dosyanın tamamı açıldı; on yeni ve benzersiz görsel incelendi.
- On görselin tamamı hedef hayvan siluetini açık biçimde gösteriyor; bu grup için etiket uyumsuzluğu saptanmadı.
- Kullanıcı düzeltmesi: 263_Tabak_Yuzuk.webp için halka biçimi yüzüğün beklenen ana görsel özelliğidir. Basit/yuvarlak halka görünümü tek başına uyumsuzluk sayılmamalı; yüzük etiketi bu ölçüte göre değerlendirilmeli. Bu not, 263 numaralı dosyanın bu turda yeniden açılıp incelendiği anlamına gelmez.
- Görsellerin kaynak ve lisans bilgisi bilinmediğinden gerçek kullanıcı fincanı örneği oldukları varsayılmamalıdır. Hiçbiri eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.

### Güncel benzersiz dosya sayımı

Raporun önceki toplamı 182 benzersiz dosyaydı (170 fincan, 12 tabak). Bu turda 10 yeni tabak dosyası incelendi. Güncel rapor toplamı 192 benzersiz dosya: 170 fincan ve 22 tabak. 251–270 aralığına ilişkin önceki sohbet notları bu raporda ayrıca görsel olarak doğrulanmış sayılmamıştır.

## Son tabak grubu: 281–300

Manifestteki son 20 tabak görseli açılarak tek tek incelendi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 281_Tabak_Bebek.webp | tabak / bebek | Baş ve kıvrılmış gövde/kol-bacak kütleleriyle bebek profili seçiliyor; orta-yüksek güven. |
| 282_Tabak_Gelin.webp | tabak / gelin | Gelin profili, geniş elbise ve uzun duvak çizgileri belirgin; güçlü eşleşme. |
| 283_Tabak_Damat.webp | tabak / damat | Erkek profili, takım elbise yakası ve papyon belirgin; güçlü eşleşme. |
| 284_Tabak_Tac.webp | tabak / taç | Birden fazla sivri uçlu taç biçimi net; güçlü eşleşme. |
| 285_Tabak_Para.webp | tabak / para | Birkaç yuvarlak madeni para/jeton biçimi açıkça görülüyor; para etiketiyle uyumlu. |
| 286_Tabak_Mektup.webp | tabak / mektup | Dikdörtgen zarf, kapak çizgileri ve ortada kalp biçimi net; güçlü eşleşme. |
| 287_Tabak_Ucak.webp | tabak / uçak | Kanatlar, gövde ve kuyruk görünümü olan uçak silueti net. |
| 288_Tabak_Gemi.webp | tabak / gemi | Gövde, direkler, yelkenler ve dalga çizgileri belirgin; güçlü eşleşme. |
| 289_Tabak_Araba.webp | tabak / araba | Otomobil gövdesi, camlar ve iki tekerlek açıkça seçiliyor; çok güçlü eşleşme. |
| 290_Tabak_Merdiven.webp | tabak / merdiven | İki yan taşıyıcı ve düzenli basamaklar belirgin; güçlü eşleşme. |
| 291_Tabak_Kapi.webp | tabak / kapı | Kemerli kapı gövdesi ve kapı kolu noktası net; güçlü eşleşme. |
| 292_Tabak_Pencere.webp | tabak / pencere | Dört bölmeli pencere çerçevesi ve kemerli üst kısım açık; güçlü eşleşme. |
| 293_Tabak_Bulut.webp | tabak / bulut | Üstte kümelenen açık renkli kabarık alanlar bulut/yağmur bulutu izlenimi veriyor; orta güven, tek başına güçlü bulut silueti değil. |
| 294_Tabak_Yagmur.webp | tabak / yağmur | Çok sayıda damla ve aşağı yönlü akış izleri net; güçlü eşleşme. |
| 295_Tabak_Ates.webp | tabak / ateş | Yukarı uzanan, farklı boylarda alev dilleri belirgin; güçlü eşleşme. |
| 296_Tabak_Simsek.webp | tabak / şimşek | Keskin zikzaklı yıldırım biçimi çok net; güçlü eşleşme. |
| 297_Tabak_SoruIsareti.webp | tabak / soru işareti | Kıvrımlı soru işareti ve ayrı nokta net; çok güçlü eşleşme. |
| 298_Tabak_Carpi.webp | tabak / çarpı | İki çapraz çizginin oluşturduğu X biçimi net; güçlü eşleşme. |
| 299_Tabak_Sonsuzluk.webp | tabak / sonsuzluk | Yatay sekiz/sonsuzluk döngüsü net; çok güçlü eşleşme. |
| 300_Tabak_Ucgen.webp | tabak / üçgen | Üç kenarlı kapalı üçgen biçimi net; güçlü eşleşme. |

### Bu turun değerlendirmesi

- 281–300 aralığındaki 20 dosyanın tamamı açıldı ve incelendi.
- 19 görselin etiketi belirgin veya yeterince uyumlu; 293 Bulut orta güvenli olarak işaretlendi.
- Bu son grupla 281–300 numaralı son tabak grubu incelendi. Bu, manifestteki tüm dosyaların denetlendiği anlamına gelmez: manifestte 266 dosya vardır ve raporun dosya bazlı kayıtları envanterle ayrıca uzlaştırılmalıdır. Sohbet notlarıyla rapor kayıtları birbirine karıştırılmamalıdır.
- Kaynak ve lisans bilgisi bilinmediğinden bu arşiv görselleri gerçek kullanıcı fincanı fotoğrafı olarak kabul edilmemelidir. Hiçbiri eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.

### Güncel rapor sayımı ve kapsam notu

Önceki raporun kümülatif sayımı 212 (170 fincan, 42 tabak) olarak yazılmıştı; bu sayı manifestteki dosya adlarıyla bağımsız olarak doğrulanamadı. Rapor metninde 196 benzersiz dosya adı geçiyor; bunların her birinin gerçekten açılıp incelendiği yalnızca ad geçişinden kanıtlanamaz. Manifestte 266 dosya bulunuyor. Bu nedenle 212 sayısı kesin denetim sayısı olarak kullanılmamalı ve kalan dosyalar dosya bazında uzlaştırılmalıdır. 281–300 grubundaki 20 dosya bu bölümde tek tek kaydedilmiştir.


## Sohbet içi yeniden açılarak denetlenen tabak grubu: 251–280

Bu ek bölümde 251–280 arasındaki 30 WebP dosyası GitHub deposundan tek tek açılarak görsel olarak kontrol edildi. Bu kayıt, önceki rapordaki kümülatif sayımlara eklenmeden ayrı bir doğrulama grubu olarak tutulur.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 251_Tabak_Kalp.webp | tabak / kalp | Kalp biçimi belirgin. |
| 252_Tabak_Yildiz.webp | tabak / yıldız | Beş köşeli yıldız biçimi belirgin. |
| 253_Tabak_Ay.webp | tabak / ay | Hilal biçimi belirgin. |
| 254_Tabak_Gunes.webp | tabak / güneş | Merkez ve çevresindeki ışınlar seçiliyor. |
| 255_Tabak_Cicek.webp | tabak / çiçek | Taç yapraklar ve sap/ yaprak bölümü seçiliyor; etiketle uyumlu. |
| 256_Tabak_Agac.webp | tabak / ağaç | Gövde ve dallı taç biçimi belirgin. |
| 257_Tabak_Kus.webp | tabak / kuş | Baş, gaga ve gövde/kanat biçimi seçiliyor. |
| 258_Tabak_Balik.webp | tabak / balık | Gövde, kuyruk ve yüzgeçler belirgin. |
| 259_Tabak_At.webp | tabak / at | Baş, yele ve gövde biçimi seçiliyor. |
| 260_Tabak_Kelebek.webp | tabak / kelebek | Gövde ve iki çift kanat belirgin. |
| 261_Tabak_Ev.webp | tabak / ev | Çatı, duvar, pencere ve kapı biçimleri net. |
| 262_Tabak_Anahtar.webp | tabak / anahtar | Halka başı, uzun gövde ve dişli uç belirgin. |
| 263_Tabak_Yuzuk.webp | tabak / yüzük | Dairesel halka biçimi açıkça görülüyor; kullanıcının belirttiği ölçüte göre yüzük etiketiyle uyumlu. Taş veya süs şartı aranmadı. |
| 264_Tabak_Goz.webp | tabak / göz | İris/göz bebeği ve badem biçimli dış hat belirgin. |
| 265_Tabak_El.webp | tabak / el | Avuç ve parmaklar belirgin. |
| 266_Tabak_Yol.webp | tabak / yol | Kıvrımlı yol/şerit ve çevresindeki manzara biçimleri seçiliyor. |
| 267_Tabak_Dag.webp | tabak / dağ | Birden fazla sivri zirve ve dağ sırası belirgin. |
| 268_Tabak_Kopru.webp | tabak / köprü | Görsel, köprüden ziyade büyüteç/mercek biçimini andırıyor; etiket uyumsuzluğu şüphesi yüksek. İnsan tarafından düzeltilmeden doğru etiket kabul edilmemeli. |
| 269_Tabak_Melek.webp | tabak / melek | İnsan figürü, hale ve geniş kanat biçimleri belirgin. |
| 270_Tabak_Yilan.webp | tabak / yılan | Uzun kıvrımlı gövde ve baş biçimi belirgin. |
| 271_Tabak_Kopek.webp | tabak / köpek | Oturan köpek silueti, baş, gövde ve kıvrık kuyruk belirgin. |
| 272_Tabak_Kedi.webp | tabak / kedi | Oturan kedi silueti ve kıvrık kuyruk belirgin. |
| 273_Tabak_Aslan.webp | tabak / aslan | Yele, yüz profili ve gövde belirgin. |
| 274_Tabak_Kaplan.webp | tabak / kaplan | Büyük kedi gövdesi, kuyruk ve çizgiler seçiliyor. |
| 275_Tabak_Fil.webp | tabak / fil | Büyük gövde, dört bacak ve uzun hortum net. |
| 276_Tabak_Deve.webp | tabak / deve | Tek hörgüç, uzun boyun ve bacaklar belirgin. |
| 277_Tabak_Tavsan.webp | tabak / tavşan | Uzun kulaklar, gövde ve arka ayaklar belirgin. |
| 278_Tabak_Baykus.webp | tabak / baykuş | İki büyük göz, kulak püskülleri ve gövde belirgin. |
| 279_Tabak_Kartal.webp | tabak / kartal | Açık kanatlar, kanca gagalı baş ve pençeler belirgin. |
| 280_Tabak_Guvercin.webp | tabak / güvercin | Baş, gaga, gövde ve kanat biçimi belirgin. |

### Bu ek denetimin kapsamı

- 251–280 aralığındaki 30 dosyanın tamamı bu çalışma sırasında tek tek açıldı.
- 29 dosyanın görseli manifest etiketiyle uyumlu bulundu; 268_Tabak_Kopru.webp yüksek şüpheli etiket uyumsuzluğu olarak ayrıldı.
- 263_Tabak_Yuzuk.webp için halka biçimi yeterli kabul edildi; taş veya süs ayrıntısı aranmadı.
- Bu ek kayıt yalnızca görsel/etiket tutarlılığı denetimidir. Kaynak, lisans veya doğal kullanıcı fotoğrafı kökeni kanıtı değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.
- Bu 30 kayıt, raporun eski 196 dosya adı/kümülatif sayımına otomatik eklenerek “toplam görsel denetim sayısı” diye sunulmamalıdır. Önce manifest ile tüm denetim kayıtları makine tarafından tekilleştirilip uzlaştırılmalıdır.


## Ek görsel denetimi: 126–137

Bu turda aşağıdaki 12 WebP dosyası depodan tek tek açılarak kontrol edildi:

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 126_Bulut.webp | fincan / bulut | Birkaç koyu, kümelenmiş telve alanı görülüyor; belirgin kabarık bulut dış hattı yok. Etiket düşük güvenli. |
| 127_Yagmur.webp | fincan / yağmur | Çok sayıda aşağı yönlü akış ve damla izi belirgin; etiketle uyumlu. |
| 128_Simsek.webp | fincan / şimşek | Keskin zikzaklı yıldırım biçimi seçiliyor; güçlü eşleşme. |
| 129_Gokkusagi.webp | fincan / gökkuşağı | Birbirini izleyen yay biçimli çizgiler belirgin; gökkuşağı yorumu güçlü. |
| 130_KarTanesi.webp | fincan / kar tanesi | Merkezden yayılan dallı ve simetrik kristal biçimi çok net. |
| 131_KardanAdam.webp | fincan / kardan adam | Üst üste iki yuvarlak gövde, yüz ve kollar belirgin. |
| 132_Ates.webp | fincan / ateş | Yukarı uzanan alev benzeri sivri şekiller seçiliyor; etiketle uyumlu. |
| 133_SuDamlasi.webp | fincan / su damlası | Tek, dolgun ve üstü sivrilen damla biçimi net. |
| 134_Dalga.webp | fincan / dalga | Büyük kıvrımlı dalga/akıntı biçimi belirgin. |
| 135_Hortum.webp | fincan / hortum | Merkezde spiral girdap biçimi var; hortum/fırtına yorumu mümkün ancak belirgin bir huni veya aşağı uzanan hortum silueti yok. Etiket düşük güvenli. |
| 136_Sis.webp | fincan / sis | Açık ve dağınık telve izleri var; sis biçimi görselden güvenle ayırt edilemiyor. Etiket doğrulanamadı. |
| 137_Kaya.webp | fincan / kaya | Büyük, tek parça, köşeli/tepe biçimli telve kütlesi görülüyor; kaya yorumu mümkün ancak dağ/tepe ile karışabilir. Orta-düşük güven. |

### Değerlendirme

- 126–137 aralığındaki 12 dosyanın tamamı açıldı.
- Yağmur, şimşek, gökkuşağı, kar tanesi, kardan adam, ateş, su damlası ve dalga etiketleri görsel biçimle uyumlu.
- Bulut, hortum ve sis etiketleri görselden güvenle doğrulanamadı; kaya etiketi ise genel kaya/tepe biçimi nedeniyle orta-düşük güvenli.
- Bu denetim yalnızca görsel/etiket tutarlılığı içindir. Kaynak veya lisans doğrulaması değildir; hiçbir görsel eğitim hafızasına aktarılmadı.


## Ek görsel denetimi: 139–150

Manifestte bu aralıkta bulunan 11 WEBP dosyası tek tek açılarak kontrol edildi. 141 numaralı dosya manifestte bulunmuyor.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 139_Dunya.webp | fincan / dünya | Kıta şekilleri dünya haritası olarak açıkça seçiliyor; güçlü eşleşme. |
| 140_Saturn.webp | fincan / Satürn | Küresel gezegen ve çevresindeki belirgin halka net; güçlü eşleşme. |
| 142_Villa.webp | fincan / villa | Büyük müstakil yapı, katlar, teras ve çevre düzeni belirgin; etiketle uyumlu. |
| 143_Apartman.webp | fincan / apartman | Çok katlı, pencereli yüksek bina belirgin; güçlü eşleşme. |
| 144_Kale.webp | fincan / kale | Birden fazla kule, mazgal ve sur biçimleri belirgin; güçlü eşleşme. |
| 145_Cami.webp | fincan / cami | Kubbe, hilal ve minare belirgin; güçlü eşleşme. |
| 146_Kilise.webp | fincan / kilise | Sivri kule, haç ve kilise gövdesi belirgin; güçlü eşleşme. |
| 147_Kopru.webp | fincan / köprü | İki tarafı birleştiren kemerli köprü biçimi açıkça görülüyor; güçlü eşleşme. |
| 148_Merdiven.webp | fincan / merdiven | Ardışık basamaklar ve yan sınırlar belirgin; güçlü eşleşme. |
| 149_Kapi.webp | fincan / kapı | Dikdörtgen kapı kanadı ve kapı kolu/çizgisi seçiliyor; güçlü eşleşme. |
| 150_Pencere.webp | fincan / pencere | Çerçeve ve dört bölmeli pencere net; güçlü eşleşme. |

### Değerlendirme

- Bu gruptaki 11 dosyanın tamamı açıldı ve görsel olarak kontrol edildi.
- 11 etiketin tamamı görsel biçimle uyumlu bulundu.
- Bu kayıt yalnızca görsel/etiket tutarlılığıdır; kaynak veya lisans doğrulaması değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 151–162

Bu turda 151–162 arasındaki 12 WebP dosyasının tamamı depodan tek tek açılarak kontrol edildi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 151_Yol.webp | fincan / yol | Koyu telve alanı içinde kıvrımlı, devam eden açık yol şeridi belirgin; güçlü eşleşme. |
| 152_Araba.webp | fincan / araba | Gövde, camlar ve iki tekerlekli otomobil silueti net. |
| 153_Otobus.webp | fincan / otobüs | Uzun gövde, çoklu camlar ve tekerlekler belirgin. |
| 154_Tren.webp | fincan / tren | Lokomotif ve arkasındaki vagonlar ile ray çizgisi belirgin. |
| 155_Ucak.webp | fincan / uçak | Gövde, kanatlar ve kuyruk görünümüyle uçak silueti net. |
| 156_Helikopter.webp | fincan / helikopter | Ana rotor, gövde ve kuyruk rotoru seçiliyor; güçlü eşleşme. |
| 157_Gemi.webp | fincan / gemi | Büyük gövde, birden fazla direk ve yelkenler belirgin. |
| 158_Tekne.webp | fincan / tekne | Küçük tekne gövdesi, yelken ve su dalgaları net. |
| 159_Bisiklet.webp | fincan / bisiklet | İki tekerlek, kadro, gidon ve sele belirgin. |
| 160_Motosiklet.webp | fincan / motosiklet | Motor gövdesi, gidon ve iki tekerlek seçiliyor; güçlü eşleşme. |
| 161_Roket.webp | fincan / roket | Uzun gövde ve sivri uçlu roket silueti görülüyor; egzoz/alev izi zayıf ama etiket uyumlu. |
| 162_Balon.webp | fincan / balon | Büyük balon zarfı, dikey paneller ve alt sepet net; sıcak hava balonu olarak uyumlu. |

### Değerlendirme

- 151–162 aralığındaki 12 dosyanın tamamı açıldı ve görsel olarak kontrol edildi.
- 12 etiketin tamamı görsel biçimle uyumlu bulundu.
- Bu kayıt yalnızca görsel/etiket tutarlılığıdır; kaynak veya lisans doğrulaması değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 163–185

Bu turda 163–185 aralığındaki 23 WebP dosyasının tamamı depodan tek tek açılarak kontrol edildi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 163_Anahtar.webp | fincan / anahtar | Yuvarlak halka başı, uzun gövde ve dişli uç açıkça seçiliyor; güçlü eşleşme. |
| 164_Kilit.webp | fincan / kilit | Kemer biçimli halka, kilit gövdesi ve anahtar deliği net. |
| 165_Yuzuk.webp | fincan / yüzük | Görselde tek başına kırmızı taş/gem benzeri oval bir nesne var; halka veya yüzük bandı görünmüyor. Yüzük etiketi uyumsuz/şüpheli; 263 numaralı halka görseliyle karıştırılmamalı. |
| 166_Tac.webp | fincan / taç | Üç sivri uçlu, süslü taç biçimi belirgin. |
| 167_Sapka.webp | fincan / şapka | Yuvarlak tepe ve geniş kenarlı şapka silueti net. |
| 168_Gozluk.webp | fincan / gözlük | İki yuvarlak cam ve köprü bağlantısı belirgin. |
| 169_Saat.webp | fincan / saat | Dairesel kadran, sayılar ve akrep-yelkovan açıkça görülüyor. |
| 170_Para.webp | fincan / para | Birden fazla madeni para ve para birimi işareti seçiliyor; genel para etiketiyle uyumlu. |
| 171_Altin.webp | fincan / altın | Üst üste dizilmiş külçe biçimleri belirgin; güçlü eşleşme. |
| 172_Hazine.webp | fincan / hazine | Açık sandık ve içindeki mücevher/para benzeri parçalar net. |
| 173_Mektup.webp | fincan / mektup | Katlanmış/üzerinde yazı çizgileri olan dikdörtgen kâğıt görünümü var; mektup olarak makul, zarf değil. |
| 174_Zarf.webp | fincan / zarf | Dikdörtgen zarf ve çapraz kapanış çizgileri belirgin. |
| 175_Kitap.webp | fincan / kitap | Açık kitap ve iki sayfa net. |
| 176_Kalem.webp | fincan / kalem | Uzun gövde ve sivri uçlu yazı aracı görülüyor; görsel kurşun kaleme benziyor, genel kalem etiketiyle uyumlu. |
| 177_Telefon.webp | fincan / telefon | Dikdörtgen akıllı telefon gövdesi ve üst kamera/ahize detayı belirgin. |
| 178_Bilgisayar.webp | fincan / bilgisayar | Ekran, klavye ve tabanıyla dizüstü bilgisayar net. |
| 179_Kamera.webp | fincan / kamera | Kamera gövdesi, büyük objektif ve üst çıkıntı belirgin. |
| 180_Gitar.webp | fincan / gitar | Gitar gövdesi, sap ve teller belirgin. |
| 181_Piyano.webp | fincan / piyano | Kuyruklu piyano gövdesi, klavye ve kapak biçimi net. |
| 182_Keman.webp | fincan / keman | Keman gövdesi, uzun sap ve burgular belirgin. |
| 183_Davul.webp | fincan / davul | Dairesel davul yüzeyi ve çapraz bagetler seçiliyor; etiketle uyumlu. |
| 184_Trompet.webp | fincan / trompet | Ağızlık, boru kıvrımları, valfler ve geniş çan belirgin. |
| 185_Kilic.webp | fincan / kılıç | Uzun sivri kılıç ağzı, kabza ve el koruması net. |

### Değerlendirme

- 163–185 aralığındaki 23 dosyanın tamamı açıldı ve görsel olarak kontrol edildi.
- 22 etiket genel görsel biçimle uyumlu; 165_Yuzuk.webp yüzük değil, tek başına taş/gem biçiminde göründüğünden etiket uyumsuzluğu şüphesiyle ayrıldı.
- Yüzük için halka biçimi ölçütü korunmuştur: 165 numaralı görselde halka yoktur; 263 numaralı görseldeki gibi gerçek halka biçimi aranır.
- Bu kayıt yalnızca görsel/etiket tutarlılığıdır; kaynak veya lisans doğrulaması değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 186–195

Bu turda 186–195 aralığındaki 10 WEBP dosyası tek tek açılarak kontrol edildi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 186_Kalkan.webp | fincan / kalkan | Geniş üst kenarlı, aşağı doğru sivrilen kalkan biçimli koyu alan belirgin; etiketle uyumlu. |
| 187_OkYay.webp | fincan / ok_yay | Yayın kıvrımlı gövdesi, gerilmiş kiriş ve ayrı ok silueti belirgin; güçlü eşleşme. |
| 188_Balta.webp | fincan / balta | Geniş balta ağzı ve uzun sap net; güçlü eşleşme. |
| 189_Cekic.webp | fincan / cekic | Çekiç başı ve uzun sap belirgin; güçlü eşleşme. |
| 190_Makas.webp | fincan / makas | İki halka sap, merkez birleşimi ve açık ağızlar net; güçlü eşleşme. |
| 191_Bicak.webp | fincan / bicak | Sivri bıçak ağzı ve ayrı sap bölümü belirgin; güçlü eşleşme. |
| 192_Kasik.webp | fincan / kasik | Kaşık haznesi ve uzun sap tek parça siluet olarak açıkça seçiliyor. |
| 193_Catal.webp | fincan / catal | Çatalın dört dişi, gövdesi ve sapı net; güçlü eşleşme. |
| 194_Tabak.webp | fincan / tabak | Fincan tabanında eş merkezli halka/spiral telve izi var; bağımsız bir tabak silueti görünmüyor. Etiket düşük güvenli/şüpheli. |
| 195_Sise.webp | fincan / sise | Dar boyun, ağız ve genişleyen gövdeyle şişe silueti belirgin; güçlü eşleşme. |

### Değerlendirme

- 186–195 aralığındaki 10 dosyanın tamamı açıldı ve görsel olarak kontrol edildi.
- 9 dosya etiketi görsel biçimle uyumlu bulundu.
- 194_Tabak.webp, tabak nesnesini değil fincan içinde eş merkezli telve izini gösterdiğinden otomatik eğitim için uygun kabul edilmedi.
- Bu kayıt yalnızca görsel/etiket tutarlılığı denetimidir; kaynak veya lisans doğrulaması değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 196–205

Bu turda 196–205 aralığındaki 10 WEBP dosyasının tamamı tek tek açılarak kontrol edildi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 196_Bardak.webp | fincan / bardak | Üst ağız açıklığı, uzun gövde ve taban çizgisiyle bardak silueti belirgin; güçlü eşleşme. |
| 197_Mum.webp | fincan / mum | Mum gövdesi, erimiş mum tabanı ve üstte alev biçimi net; etiketle uyumlu. |
| 198_Lamba.webp | fincan / lamba | Abajur başlığı, ince gövde ve yuvarlak taban belirgin; güçlü eşleşme. |
| 199_Ampul.webp | fincan / ampul | Ampulün yuvarlak cam gövdesi ve dişli taban çizgileri açıkça seçiliyor; güçlü eşleşme. |
| 200_Semsiye.webp | fincan / şemsiye | Kubbe biçimli açık şemsiye, orta sap ve kıvrık tutma yeri net; güçlü eşleşme. |
| 201_Canta.webp | fincan / çanta | Dikdörtgen çanta gövdesi ve üstte kemerli taşıma sapı belirgin; güçlü eşleşme. |
| 202_Ayakkabi.webp | fincan / ayakkabı | Topuklu ayakkabı profili, burun ve topuk çizgisi net; etiketle uyumlu. |
| 203_Elbise.webp | fincan / elbise | Baş/omuz bölümü ve genişleyen etek formuyla elbise silueti belirgin; güçlü eşleşme. |
| 204_Pantolon.webp | fincan / pantolon | Bel bölümü, iki paça ve aradaki ayrım net; güçlü eşleşme. |
| 205_Gomlek.webp | fincan / gömlek | Yaka, omuzlar, kollar ve gövde biçimi belirgin; güçlü eşleşme. |

### Değerlendirme

- 196–205 aralığındaki 10 dosyanın tamamı açıldı ve görsel olarak kontrol edildi.
- 10 etiketin tamamı genel görsel biçimle uyumlu bulundu.
- Bu kayıt yalnızca görsel/etiket tutarlılığı denetimidir; kaynak veya lisans doğrulaması değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 206–215

Bu turda 206–215 aralığındaki 10 WEBP dosyasının tamamı tek tek açılarak kontrol edildi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 206_Ceket.webp | fincan / ceket | Yaka, ön gövde ve iki kol biçimi seçiliyor; etiketle uyumlu. |
| 207_Kravat.webp | fincan / kravat | Düğüm ve aşağı doğru daralan/ucu sivrilen kravat gövdesi net; güçlü eşleşme. |
| 208_Kolye.webp | fincan / kolye | Boyun çevresini izleyen zincir ve merkezde sarkan kolye ucu belirgin; güçlü eşleşme. |
| 209_Bilezik.webp | fincan / bilezik | Kapalı, yuvarlak halka biçimi belirgin. Bilezik etiketiyle uyumlu; halka tek başına olduğundan yüzük/bilezik ayrımı görselden kesinleştirilemez. |
| 210_Kupe.webp | fincan / küpe | İki adet kancalı, aşağı sarkan küpe şekli belirgin; güçlü eşleşme. |
| 211_Elma.webp | fincan / elma | Yuvarlak meyve gövdesi, sap ve yaprak net; güçlü eşleşme. |
| 212_Armut.webp | fincan / armut | Dar üst ve geniş alt gövde ile kıvrık sap belirgin; güçlü eşleşme. |
| 213_Muz.webp | fincan / muz | Uzun, belirgin kıvrımlı muz silueti net; güçlü eşleşme. |
| 214_Cilek.webp | fincan / çilek | Kalp biçimli meyve gövdesi ve üstte yaprak/çanak yaprakları belirgin; güçlü eşleşme. |
| 215_Uzum.webp | fincan / üzüm | Bir araya gelmiş çok sayıda yuvarlak üzüm tanesi ve üstte kıvrımlı sap belirgin; güçlü eşleşme. |

### Değerlendirme

- 206–215 aralığındaki 10 dosyanın tamamı açıldı ve görsel olarak kontrol edildi.
- 10 etiketin tamamı genel görsel biçimle uyumlu bulundu; 209 numarada halka biçimi bilezikle uyumlu olsa da yüzükle görsel ayrımı yapılamaz.
- Bu kayıt yalnızca görsel/etiket tutarlılığı denetimidir; kaynak veya lisans doğrulaması değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 216–225

Bu turda 216–225 aralığındaki 10 WEBP dosyasının tamamı tek tek açılarak kontrol edildi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 216_Karpuz.webp | fincan / karpuz | Dilim biçimli geniş kabuk, iç alan ve çekirdek benzeri açık noktalar seçiliyor; karpuz dilimiyle uyumlu. |
| 217_Portakal.webp | fincan / portakal | Yuvarlak meyve gövdesi ve üstte iki yaprak biçimi net; portakalla uyumlu. |
| 218_Limon.webp | fincan / limon | Oval/yuvarlak meyve gövdesi ve tek yaprak seçiliyor; limon etiketi olası ancak siluet portakaldan kesin ayrılmıyor. Orta güven. |
| 219_Kiraz.webp | fincan / kiraz | İki yuvarlak meyve ve yukarıda birleşen ince saplar belirgin; güçlü eşleşme. |
| 220_Seftali.webp | fincan / seftali | Yuvarlak, ortadan oluklu meyve ve üst yaprak/sap biçimi belirgin; güçlü eşleşme. |
| 221_Ananas.webp | fincan / ananas | Oval gövde üzerindeki çapraz kabuk deseni ve tepede yaprak tacı net; güçlü eşleşme. |
| 222_Nar.webp | fincan / nar | Yuvarlak meyve gövdesi ve taç biçimli üst kısım belirgin; güçlü eşleşme. |
| 223_Kavun.webp | fincan / kavun | Büyük, kavisli dilim/yarım ay biçimi var; ancak kabuk veya ayırt edici iç detay yok. Kavun etiketi mümkün fakat karpuz dilimiyle de karışabilir. Düşük-orta güven. |
| 224_Incir.webp | fincan / incir | Damla biçimli gövde, kısa boyun/sap ve iç doku izleri belirgin; güçlü eşleşme. |
| 225_Erik.webp | fincan / erik | Oval, dolgun meyve gövdesi ve kısa kıvrık sap seçiliyor; erikle uyumlu, ancak tek başına genel meyve silueti. Orta güven. |

### Değerlendirme

- 216–225 aralığındaki 10 dosyanın tamamı açıldı ve görsel olarak kontrol edildi.
- 7 görselin etiketi belirgin biçimde uyumlu; 218 ve 225 orta güvenli, 223 ise düşük-orta güvenli olarak işaretlendi.
- Bu kayıt yalnızca görsel/etiket tutarlılığı denetimidir; kaynak veya lisans doğrulaması değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 226–250

Bu turda 226–250 aralığındaki 25 fincan WEBP dosyası tek tek açılarak kontrol edildi.

| Dosya | Etiket | Görsel gözlem |
|---|---|---|
| 226_Havuc.webp | havuç | Uzun, uca doğru daralan kök ve üstte yapraklı bölüm belirgin; güçlü eşleşme. |
| 227_Domates.webp | domates | Yuvarlak meyve gövdesi ve üstte yeşil taç/sap biçimi net; güçlü eşleşme. |
| 228_Biber.webp | biber | Uzun, kıvrımlı gövde ve üstte sap belirgin; güçlü eşleşme. |
| 229_Patlican.webp | patlıcan | Damla/oval gövde ve üstte kıvrık sap belirgin; güçlü eşleşme. |
| 230_Kabak.webp | kabak | Dilimli, yuvarlak kabak gövdesi ve sapı net; güçlü eşleşme. |
| 231_Misir.webp | mısır | Uzun koçan, tane dokusu ve yaprak/kabuk biçimi belirgin; güçlü eşleşme. |
| 232_Patates.webp | patates | Oval, yumru biçimli tek kütle; patates etiketiyle uyumlu ancak ayırt edici detay az. Orta güven. |
| 233_Sogan.webp | soğan | Katmanlı, damla biçimli soğan ve üst filiz/sap net; güçlü eşleşme. |
| 234_Sarimsak.webp | sarımsak | Baş ve dişleri çağrıştıran katmanlı oval biçim belirgin; güçlü eşleşme. |
| 235_Ekmek.webp | ekmek | Oval somun ve üstte kesik/çizgi izleri belirgin; güçlü eşleşme. |
| 236_Pasta.webp | pasta | Katlı pasta gövdesi, krema katları ve üç mum net; güçlü eşleşme. |
| 237_Dondurma.webp | dondurma | Külah ve üstte dondurma topu belirgin; güçlü eşleşme. |
| 238_Yumurta.webp | yumurta | Tek oval biçimli kütle görülüyor; kabuk/ yumurta ayrıntısı yok. Orta güven. |
| 239_Peynir.webp | peynir | Delikli üçgen peynir dilimi net; güçlü eşleşme. |
| 240_Zeytin.webp | zeytin | Dal ve yaprak biçimi belirgin; tek tek zeytin meyveleri seçilmiyor. Etiket kısmen uyumlu, düşük-orta güven. |
| 241_Bal.webp | bal | Bal kavanozu ve bal çubuğu/kaşığı belirgin; güçlü eşleşme. |
| 242_KahveFincani.webp | kahve fincanı | Kulplu fincan silueti açık; güçlü eşleşme. |
| 243_Caydanlik.webp | çaydanlık | Gövde, emzik, kulp ve kapak belirgin; güçlü eşleşme. |
| 244_Tencere.webp | tencere | Kapaklı gövde ve iki yan kulp net; güçlü eşleşme. |
| 245_Sandalye.webp | sandalye | Oturak, sırtlık ve ayaklar belirgin; güçlü eşleşme. |
| 246_Masa.webp | masa | Masa tablası ve iki sandalye birlikte görülüyor; masa/sofra düzeniyle uyumlu. |
| 247_Yatak.webp | yatak | Uzun yatak gövdesi ve başlık/yastık bölümü seçiliyor; güçlü eşleşme. |
| 248_Koltuk.webp | koltuk | Sırtlık, oturak ve iki kolçak belirgin; güçlü eşleşme. |
| 249_Televizyon.webp | televizyon | Ekran çerçevesi, antenler ve alt ayak net; güçlü eşleşme. |
| 250_Buzdolabi.webp | buzdolabı | Dikey dikdörtgen gövde ve iki kapı bölümü belirgin; güçlü eşleşme. |

### Değerlendirme

- 226–250 aralığındaki 25 dosyanın tamamı açıldı ve görsel olarak kontrol edildi.
- Çoğu etiket görsel biçimle uyumlu. 232 patates ve 238 yumurta orta güvenli; 240 zeytin görselinde zeytin meyveleri yerine yapraklı dal bulunduğundan düşük-orta güvenli olarak işaretlendi.
- Bu kayıt yalnızca görsel/etiket tutarlılığı denetimidir; kaynak veya lisans doğrulaması değildir.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 251–264 (kısmi tur)

Bu turda 251–264 aralığından 251–264 arasındaki aşağıdaki 14 tabak dosyası tek tek açıldı ve görsel olarak incelendi:

| Dosya | Etiket | Görsel gözlem |
|---|---|---|
| 251_Tabak_Kalp.webp | kalp | Simetrik kalp silueti net; güçlü eşleşme. |
| 252_Tabak_Yildiz.webp | yıldız | Beş köşeli yıldız biçimi belirgin; güçlü eşleşme. |
| 253_Tabak_Ay.webp | ay | Hilal biçimi net; güçlü eşleşme. |
| 254_Tabak_Gunes.webp | güneş | Merkez disk ve çevresel ışınlar belirgin; güçlü eşleşme. |
| 255_Tabak_Cicek.webp | çiçek | Çok yapraklı çiçek başı, sap ve yapraklar belirgin; güçlü eşleşme. |
| 256_Tabak_Agac.webp | ağaç | Gövde, dallar ve geniş taç net; güçlü eşleşme. |
| 257_Tabak_Kus.webp | kuş | Baş, gaga, gövde ve açılmış kanatlar belirgin; güçlü eşleşme. |
| 258_Tabak_Balik.webp | balık | Gövde, baş, kuyruk ve yüzgeçler net; güçlü eşleşme. |
| 259_Tabak_At.webp | at | Baş, boyun, gövde, bacaklar ve kuyruk belirgin; güçlü eşleşme. |
| 260_Tabak_Kelebek.webp | kelebek | Dört kanat ve gövde simetrisi net; güçlü eşleşme. |
| 261_Tabak_Ev.webp | ev | Çatılı ev, kapı ve pencere açık; güçlü eşleşme. |
| 262_Tabak_Anahtar.webp | anahtar | Halka başı ve dişli uzun gövde belirgin; güçlü eşleşme. |
| 263_Tabak_Yuzuk.webp | yüzük | Kapalı yuvarlak halka biçimi belirgin; kullanıcının yüzük kriteriyle uyumlu. |
| 264_Tabak_Goz.webp | göz | İris, göz bebeği ve göz çevresi biçimi net; güçlü eşleşme. |

- 251–264 aralığındaki 14 dosya açıldı ve kontrol edildi; tamamı etiketleriyle uyumlu.
- 265–270 bu ek kaydın kapsamına dahil edilmedi; ayrıca denetlenmeden tamamlandı sayılmayacak.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Ek görsel denetimi: 265–270

Bu turda 265–270 aralığındaki altı tabak WEBP dosyası tek tek açılarak kontrol edildi.

| Dosya | Etiket | Görsel gözlem |
|---|---|---|
| 265_Tabak_El.webp | el | Avuç içi ve beş parmak biçimi belirgin; güçlü eşleşme. |
| 266_Tabak_Yol.webp | yol | Kıvrılarak uzaklaşan yol, çevresel arazi ve küçük yerleşim izleri belirgin; güçlü eşleşme. |
| 267_Tabak_Dag.webp | dağ | Birden fazla sivri dağ zirvesi ve yamaçlar net; güçlü eşleşme. |
| 268_Tabak_Kopru.webp | köprü | Kemer/bağlantı biçimi seçiliyor ancak köprü tabliyesi ve ayakları net değil; orta güven. |
| 269_Tabak_Melek.webp | melek | İnsan silueti, kanatlar ve baş çevresindeki hale belirgin; güçlü eşleşme. |
| 270_Tabak_Yilan.webp | yılan | Uzun kıvrımlı gövde ve baş biçimi belirgin; güçlü eşleşme. |

- 265–270 aralığındaki altı dosya açıldı ve kontrol edildi.
- 268 köprü görseli orta güvenli; diğer beş etiket belirgin biçimde uyumlu.
- Hiçbir arşiv görseli eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Önceki görsel kontrollerinin rapora tamamlanması: 271–300

Bu bölüm, daha önce tek tek açılıp görsel olarak kontrol edilmiş 271–300 tabak görsellerinin bulgularını raporda bir araya getirir.

| Dosya | Etiket | Görsel gözlem |
|---|---|---|
| 271_Tabak_Kopek.webp | köpek | Oturan köpek silueti; baş, gövde ve kıvrık kuyruk belirgin. |
| 272_Tabak_Kedi.webp | kedi | Oturan kedi ve yukarı kıvrılan kuyruk belirgin. |
| 273_Tabak_Aslan.webp | aslan | Yele, yüz profili ve gövde biçimi seçiliyor. |
| 274_Tabak_Kaplan.webp | kaplan | Büyük kedi gövdesi, kuyruk ve çizgi izleri belirgin. |
| 275_Tabak_Fil.webp | fil | Gövde, dört bacak ve hortum belirgin. |
| 276_Tabak_Deve.webp | deve | Tek hörgüç, uzun boyun ve bacaklar seçiliyor. |
| 277_Tabak_Tavsan.webp | tavşan | Uzun kulaklar, gövde ve arka bacaklar belirgin. |
| 278_Tabak_Baykus.webp | baykuş | İki büyük göz, kulak püskülleri ve simetrik gövde belirgin. |
| 279_Tabak_Kartal.webp | kartal | Açık kanatlar, kıvrık gaga ve pençeler seçiliyor. |
| 280_Tabak_GuveCin.webp | güvercin | Baş, gaga, gövde ve kanat biçimi belirgin. |
| 281_Tabak_Bebek.webp | bebek | Bebek silueti seçiliyor; orta-yüksek güven. |
| 282_Tabak_Gelin.webp | gelin | Gelin profili, elbise ve duvak biçimi net. |
| 283_Tabak_Damat.webp | damat | Erkek profili, takım elbise yakası ve papyon belirgin. |
| 284_Tabak_Tac.webp | taç | Taç biçimli çıkıntılar belirgin. |
| 285_Tabak_Para.webp | para | Birden fazla madeni para/jeton biçimli daire görülüyor. |
| 286_Tabak_Mektup.webp | mektup | Zarf biçimi ve kalp işareti belirgin. |
| 287_Tabak_Ucak.webp | uçak | Uçak silueti belirgin. |
| 288_Tabak_Gemi.webp | gemi | Gövde, direkler/yelkenler ve dalga izleri seçiliyor. |
| 289_Tabak_Araba.webp | araba | Araç gövdesi, camlar ve iki tekerlek belirgin. |
| 290_Tabak_Merdiven.webp | merdiven | Yan destekler ve basamaklar belirgin. |
| 291_Tabak_Kapi.webp | kapı | Kemerli kapı ve küçük kapı kolu noktası seçiliyor. |
| 292_Tabak_Pencere.webp | pencere | Çerçeve, dört bölme ve kemerli üst kısım belirgin. |
| 293_Tabak_Bulut.webp | bulut | Küme biçimli bulut üstü ve yağmur bulutunu andıran form; orta güven. |
| 294_Tabak_Yagmur.webp | yağmur | Çok sayıda damla ve aşağı yönlü akış izleri belirgin. |
| 295_Tabak_Ates.webp | ateş | Yukarı yükselen alev dilleri belirgin. |
| 296_Tabak_Simsek.webp | şimşek | Zikzak şimşek biçimi net. |
| 297_Tabak_SoruIsareti.webp | soru işareti | Soru işareti gövdesi ve ayrı nokta belirgin. |
| 298_Tabak_Carpı.webp | çarpı | X biçimi net. |
| 299_Tabak_Sonsuzluk.webp | sonsuzluk | Yatay çift döngülü sonsuzluk biçimi belirgin. |
| 300_Tabak_Ucgen.webp | üçgen | Kapalı üçgen biçimi net. |

- 271–300 aralığındaki 30 görsel önceki denetimlerde tek tek açılarak kontrol edilmişti; bu rapor bölümü o bulguları derler.
- Bu kayıtlar görsel/etiket tutarlılığı içindir; kaynak veya lisans doğrulaması değildir.
- Arşiv görselleri eğitim hafızasına aktarılmadı; saveTrainingSample() çağrılmadı.


## Beşinci kapsamlı görsel denetim turu — 001–010 ve 045–084 (23 Aralık 2026)

Bu turda aşağıdaki 50 WebP dosyasının her biri GitHub dalından ayrı ayrı açılarak piksel içeriği incelendi. Dosya adları/manifest etiketleri tek başına kanıt sayılmadı.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 001_At.webp | at | Atın başı, gövdesi ve bacakları tek, belirgin bir siluet oluşturuyor. |
| 002_Balik.webp | balık | Baş, gövde, kuyruk ve göz ayrıntıları belirgin bir balık biçiminde. |
| 003_Kus.webp | kuş | Kanat ve gövde uzantıları olan kuş silueti seçiliyor. |
| 004_Yilan.webp | yılan | Kıvrımlı uzun gövde ve baş ucu çok net. |
| 005_Kopek.webp | köpek | Oturan köpek profili; baş, gövde ve kuyruk biçimi seçiliyor. |
| 006_Kedi.webp | kedi | Kulaklı baş ve oturan kedi gövdesi profili belirgin. |
| 007_Kelebek.webp | kelebek | Simetrik dört kanat ve gövde/anten çizgileri çok net. |
| 008_Kurbaga.webp | kurbağa | Geniş gövde, baş ve iki yana açılan uzuvlar kurbağa görünümü veriyor. |
| 009_Kaplumbaga.webp | kaplumbağa | Yuvarlak desenli kabuk, baş ve uzuvlar belirgin. |
| 010_Aslan.webp | aslan | Yeleli aslan başı profili belirgin; gövde ayrıntısı daha az. |
| 045_Tavsan.webp | tavşan | Uzun iki kulak ve oturan tavşan gövdesi belirgin. |
| 046_Sincap.webp | sincap | Dik duran küçük hayvan profili ve büyük kabarık kuyruk sincapla uyumlu. |
| 047_Kirpi.webp | kirpi | Sivri dikenli sırt ve küçük baş/ayaklar çok net. |
| 048_Fare.webp | fare | Küçük kemirgen profili ve ince kuyruk seçiliyor; tür ayrıntısı sınırlı. |
| 049_Maymun.webp | maymun | Oturan maymun profili ve kıvrık kuyruk belirgin. |
| 050_Timsah.webp | timsah | Uzun gövde, kuyruk ve çene/ağız hattı belirgin. |
| 051_Kertenkele.webp | kertenkele | Uzun kuyruk, gövde ve dört yana açılan ayaklar net. |
| 052_Yengec.webp | yengeç | Merkez gövde, iki kıskaç ve yan bacaklar belirgin. |
| 053_Ahtapot.webp | ahtapot | Merkez gövde çevresindeki çok sayıda kıvrımlı kol açıkça seçiliyor. |
| 054_Yunus.webp | yunus | Sırt yüzgeci, burun ve gövde profili yunus biçiminde. |
| 055_Balina.webp | balina | Büyük gövde ve kuyruk yüzgeci belirgin; balina etiketiyle uyumlu. |
| 056_Ari.webp | arı | Kanatlar, gövde ve çizgili karın bölümü arı biçiminde. |
| 057_Karinca.webp | karınca | Tek karınca yerine fincan iç yüzeyine yayılmış çok sayıda küçük karınca figürü görülüyor; etiket tür olarak uyumlu, tekil/çoğul sunum farklı. |
| 058_UgurBocegi.webp | uğur böceği | Oval gövde ve açık renk benekler çok belirgin. |
| 059_Cekirge.webp | çekirge | Uzun arka bacaklar ve böcek gövdesi çekirge biçiminde. |
| 060_Sivrisinek.webp | sivrisinek | İnce gövde, uzun bacaklar ve kanat/ince ağız uzantıları görülüyor; etiketle uyumlu. |
| 061_Akrep.webp | akrep | Kıskaçlar ve yukarı kıvrılan kuyruk belirgin. |
| 062_Salyangoz.webp | salyangoz | Büyük spiral kabuk benzeri şekil net; salyangozun başı/gövdesi görünmüyor. Bu nedenle tam salyangoz etiketi düşük-orta güvenli, spiral/kabuk olarak daha kesin. |
| 063_Tirtil.webp | tırtıl | Kavisli hat boyunca dizilmiş segmentler görülüyor; baş ve ayaklar net olmadığından tırtıl etiketi orta güvenli. |
| 064_Sinek.webp | sinek | Kanatlı bir böcek silueti var; sineğe özgü ayırt edici ayrıntılar sınırlı, genel böcek olarak daha güvenli. |
| 065_Bocek.webp | böcek | Gövde, kanatlar/kabuk ve anten/uzuvlar belirgin bir böcek biçimi oluşturuyor. |
| 066_Solucan.webp | solucan | Tek uzun, kıvrımlı ve bacaksız iz; solucan etiketiyle uyumlu. |
| 067_DenizKabugu.webp | deniz kabuğu | Yelpaze/katmanlı kabuk benzeri çizgiler görülüyor; kabuk çağrışımı var ancak sınırları net değil, orta güven. |
| 068_Mercan.webp | mercan | Çok dallı, ağaçsı mercan yapısı belirgin. |
| 069_Karides.webp | karides | Kavisli gövde, antenler ve bacaklar karides biçiminde. |
| 070_Kalamar.webp | kalamar | Uzun baş/gövde ve aşağı uzanan kollar kalamar biçimiyle uyumlu. |
| 071_Goz.webp | göz | İris ve göz çevresi çizgileriyle göz şekli çok belirgin. |
| 072_Kalp.webp | kalp | Koyu telve alanı içindeki açık kalp biçimi net. |
| 073_KirikKalp.webp | kırık kalp | Kalp silueti ve ortasından geçen çatlak çizgisi belirgin. |
| 074_El.webp | el | Avuç içi ve beş parmak biçimi net. |
| 075_TokalaSma.webp | tokalaşma | Birleşen iki el ve bilek/kol biçimleri tokalaşmayı açıkça gösteriyor. |
| 076_BasparmakYukari.webp | başparmak yukarı | Başparmak ve kapalı yumruk biçimi çok belirgin. |
| 077_AyakIzi.webp | ayak izi | Taban ve beş parmak izi tek bir ayak izi oluşturuyor. |
| 078_Bebek.webp | bebek | Baş ve kıvrılmış gövdeye benzeyen şekil var; bebek olduğu kesin seçilmiyor, düşük-orta güven. |
| 079_Gelin.webp | gelin | Kadın profili, geniş elbise ve duvak/örtü biçimi belirgin. |
| 080_Damat.webp | damat | Takım elbiseli ayakta erkek silueti ve yaka/kravat ayrıntısı seçiliyor. |
| 081_InsanSilueti.webp | insan silueti | Açık renk insan biçimi koyu alan içinde net bir ayakta duran siluet oluşturuyor. |
| 082_Dudak.webp | dudak | Üst ve alt dudak biçimi çok net. |
| 083_Kulak.webp | kulak | Dış kulak kıvrımı ve iç kulak çizgileri belirgin. |
| 084_Burun.webp | burun | Yandan yüz profili içinde burun çıkıntısı seçiliyor; tek başına burun sınırları diğer örneklere göre daha az net. |

### Tur sonucu ve sınırlar

- Bu turda 50 dosya tek tek açıldı: 001–010 ve 045–084.
- 011–044 dosyaları manifest/arşiv envanterinde bulunmuyor; bu nedenle inceleme aralığına dahil edilmedi.
- 062, 063, 064, 067, 078 ve 084 numaralı görsellerde etiketin tam özgüllüğü sınırlı; özellikle nesne türü konusunda kesin tanı iddiası yapılmamalı.
- Görsellerin çoğunda sembol telveyle özellikle belirginleştirilmiş, sunum amaçlı bir şekil olarak görünüyor. Bu gözlem görsellerin üretim kaynağını veya lisansını kanıtlamaz.
- Hiçbir görsel gerçek kullanıcı fotoğrafı olarak doğrulanmadı ve hiçbiri eğitim hafızasına aktarılmadı; `saveTrainingSample()` çağrılmadı.
- Bu inceleme yalnızca görsel/etiket tutarlılığı içindir; gerçek fincan fotoğraflarında model doğruluğu kanıtı değildir.


## Altıncı kapsamlı görsel denetim turu — 085–134 (23 Aralık 2026)

Bu turdaki 50 WebP dosyasının tamamı GitHub dalından ayrı ayrı açılarak görsel içerikleri incelendi. Etiketler yalnızca dosya adına göre onaylanmadı.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 085_Beyin.webp | beyin | Beyin kıvrımlarını andıran girintili-çıkıntılı merkezi şekil var; beyin görünümü seçiliyor, orta-yüksek güven. |
| 086_Kemik.webp | kemik | İki ucu geniş, ortası dar kemik silueti net. |
| 087_KuruKafa.webp | kuru kafa | Göz boşlukları, burun boşluğu ve diş sırası belirgin; güçlü eşleşme. |
| 088_Hayalet.webp | hayalet | Örtülü insan/ruh silueti ve yüz izleri var; hayalet yorumu mümkün, ancak kumaşlı insan siluetinden kesin ayrılmıyor. Orta güven. |
| 089_Melek.webp | melek | İnsan silueti, iki yana açılan kanatlar ve elbise biçimi net. |
| 090_Seytan.webp | şeytan | Boynuz benzeri iki çıkıntı ve insan başı/profilini andıran şekil var; şeytan etiketi yorum gerektiriyor, orta-düşük güven. |
| 091_KralKralice.webp | kral/kraliçe | Taçlı bir insan profili belirgin; kral/kraliçe ayrımı görselden yapılamaz. |
| 092_IkiKisi.webp | iki kişi | Birbirine dönük iki insan profili net. |
| 093_Aile.webp | aile | El ele duran iki yetişkin ve iki çocuk silueti belirgin. |
| 094_KosanInsan.webp | koşan insan | Üst sol bölgede hareketli insanı andıran şekil var; bacak/kol hareketi küçük ve tam net değil. Orta güven. |
| 095_Meditasyon.webp | meditasyon | Bağdaş kurmuş, elleri dizlere yakın simetrik oturan insan silueti belirgin. |
| 096_TirmananInsan.webp | tırmanan insan | Yukarı uzanan kol ve basamak/kaya yüzeyine tutunan insan biçimi net. |
| 097_DansEdenKadin.webp | dans eden kadın | Bir kolu yukarıda, diğeri açık, etek/elbise hareketi olan dansçı silueti belirgin. |
| 098_Dedektif.webp | dedektif | Şapkalı, paltolu insan silueti seçiliyor; dedektiflik mesleğini tek başına kanıtlayan ayrıntı yok. Orta güven. |
| 099_Buyucu.webp | büyücü | Sivri şapka, uzun giysi ve asa benzeri nesne belirgin. |
| 100_DenizKizi.webp | deniz kızı | İnsan üst gövdesi ve balık kuyruğunu andıran alt bölüm belirgin. |
| 101_Peri.webp | peri | Küçük insan silueti ve iki kanat net; peri etiketiyle uyumlu. |
| 102_Vampir.webp | vampir | Pelerinli insan profili ve sivri diş izlenimi veren yüz biçimi var; vampir yorumu mümkün ama kesin değil. Orta güven. |
| 103_KasliKol.webp | kaslı kol | Bükülmüş kol ve belirgin pazı biçimi net. |
| 104_Bacak.webp | bacak | Kalça/uyluk ve aşağı uzanan bacak biçimi seçiliyor; tek bacak olarak okunması daha güvenli. |
| 105_Dis.webp | diş | Üst taç kısmı ve iki kök çıkıntısı olan diş silueti net. |
| 106_Agac.webp | ağaç | Gövde, dallar ve geniş taç biçimi belirgin. |
| 107_CamAgaci.webp | çam ağacı | Katmanlı üçgensi dallar ve sivri tepe çam ağacı görünümünde. |
| 108_Palmiye.webp | palmiye | İnce gövde ve tepede yelpaze biçimli yapraklar net. |
| 109_Kaktus.webp | kaktüs | Dikey ana gövde ve iki yana kalkık kollar kaktüs biçiminde. |
| 110_Cicek.webp | çiçek | Merkez ve çevresine yayılan çok sayıda taç yaprağı belirgin. |
| 111_Gul.webp | gül | Spiral merkez ve katmanlı taç yaprakları gül görünümünde. |
| 112_Aycicegi.webp | ayçiçeği | Yuvarlak merkez ve çevresindeki uzun yapraklar ayçiçeğiyle güçlü biçimde uyumlu. |
| 113_Lale.webp | lale | Tek çiçek başı, uzun sap ve yaprak biçimi net. |
| 114_DortYaprakliYonca.webp | dört yapraklı yonca | Dört ayrı yaprak ve sap açıkça seçiliyor. |
| 115_SonbaharYapragi.webp | sonbahar yaprağı | Damarlı, çok loblu akçaağaç benzeri yaprak net; sonbahar mevsimi görselden çıkarılamaz. |
| 116_YesilYaprak.webp | yeşil yaprak | Tek, oval-mızraksı yaprak ve orta damar belirgin; renk bilgisi telve görselinden doğrulanamaz. |
| 117_Mantar.webp | mantar | Şapka ve sap biçimi net. |
| 118_Dag.webp | dağ | Birden çok sivri zirve/dağ sırtı görünümü var; dağ silueti belirgin, orta-yüksek güven. |
| 119_Yanardag.webp | yanardağ | Yükselen dağ/tepe ve çevreye yayılan akış izleri var; lav püskürmesi açıkça seçilmediğinden yanardağ etiketi orta güvenli. |
| 120_Ada.webp | ada | Ortada tek, düzensiz koyu kütle var; su/deniz sınırı görünmediği için ada olduğu doğrulanamıyor. Düşük güven; yalnızca ada benzeri leke. |
| 121_Col.webp | çöl | Katmanlı dalgalı yatay çizgiler görülüyor; kum tepesi/çöl çağrışımı mümkün fakat ayırt edici öğe yok. Düşük-orta güven. |
| 122_Gunes.webp | güneş | Dairesel merkezden yayılan çok sayıda ışın belirgin. |
| 123_Ay.webp | ay | Hilal biçimi çok net. |
| 124_Yildiz.webp | yıldız | Beş köşeli yıldız silueti net. |
| 125_KayanYildiz.webp | kayan yıldız | Uzun iz ve ucunda parlak/dağılan şekil var; kuyruklu yıldız veya meteor çağrışımı güçlü, kayan yıldız etiketi orta güvenli. |
| 126_Bulut.webp | bulut | Birkaç dağınık koyu küme görülüyor; tek ve net bulut sınırı yok. Düşük güven. |
| 127_Yagmur.webp | yağmur | Çok sayıda aşağı yönlü damla/akış çizgisi belirgin. |
| 128_Simsek.webp | şimşek | Keskin zikzaklı, aşağı uzanan yıldırım biçimi net. |
| 129_Gokkusagi.webp | gökkuşağı | Birbirini izleyen geniş kavisli yaylar belirgin; renkler telve fotoğrafından doğrulanamaz. |
| 130_KarTanesi.webp | kar tanesi | Merkezden altı yönlü dallanan simetrik kristal biçimi çok net. |
| 131_KardanAdam.webp | kardan adam | Üst üste iki yuvarlak gövde, yüz ve iki yana uzanan kollar belirgin. |
| 132_Ates.webp | ateş | Birkaç yukarı yükselen alev dili seçiliyor; alev biçimiyle uyumlu. |
| 133_SuDamlasi.webp | su damlası | Tek, sivri uçlu damla biçimi çok net. |
| 134_Dalga.webp | dalga | Kıvrılarak yükselen büyük su dalgası ve köpük/kıvrım çizgileri belirgin. |

### Tur sonucu ve sınırlar

- 085–134 aralığındaki 50 dosya tek tek açılarak kontrol edildi.
- Özellikle 090 şeytan, 098 dedektif, 102 vampir, 119 yanardağ, 120 ada, 121 çöl, 125 kayan yıldız ve 126 bulut etiketleri daha düşük güvenle ele alınmalı.
- 091 görseli taçlı insan profili gösterir; kral mı kraliçe mi olduğu görselden ayrılamaz. 116 görselinde yaprak biçimi görünür, ancak yeşil renk doğrulanamaz.
- Bu tur da yalnızca arşiv görsellerinin görsel/etiket tutarlılığını değerlendirir. Kaynak/lisans doğrulaması veya gerçek kullanıcı telvesinde tanı başarısı değildir.
- Hiçbir görsel eğitim hafızasına aktarılmadı; `saveTrainingSample()` çağrılmadı.


## Altıncı kapsamlı görsel denetim turu — 085–134 (23 Aralık 2026)

Bu turda 085–134 arasındaki 50 WebP dosyasının her biri GitHub dalından ayrı ayrı açılarak görsel içeriği incelendi. Dosya adı veya manifest etiketi tek başına kanıt kabul edilmedi.

| Dosya | Manifest etiketi | Görsel gözlem |
|---|---|---|
| 085_Beyin.webp | beyin | Fincan dibinde kıvrımlı beyin loblarını andıran merkezi şekil var; beyin çağrışımı güçlü, kenarları telve dokusuyla birleşiyor. |
| 086_Kemik.webp | kemik | Uzun gövde ve iki uçtaki genişlemelerle kemik biçimi net. |
| 087_KuruKafa.webp | kuru kafa | Göz boşlukları, burun boşluğu ve diş hattı olan kafatası biçimi çok belirgin. |
| 088_Hayalet.webp | hayalet | Örtülü/akışkan gövdeli yüz figürü görülüyor; hayalet etiketi mümkün ancak insan/ruh silueti olarak da okunabilir, orta güven. |
| 089_Melek.webp | melek | İnsan silueti, iki yana açılmış büyük kanatlar ve elbise biçimi belirgin. |
| 090_Seytan.webp | şeytan | Boynuzlu baş ve aşağı uzanan gövde biçimi seçiliyor; şeytan çağrışımı güçlü, yüz ayrıntısı sınırlı. |
| 091_KralKralice.webp | kral/kraliçe | Taçlı, profilden görünen hükümdar başı/gövdesi belirgin; cinsiyet ayrımı görselden kesinleşmiyor. |
| 092_IkiKisi.webp | iki kişi | Birbirine dönük iki insan profili açıkça seçiliyor. |
| 093_Aile.webp | aile | Yan yana duran iki yetişkin ve iki çocuk silueti belirgin; aile etiketiyle uyumlu. |
| 094_KosanInsan.webp | koşan insan | İnsan gövdesi ve koşma hareketini andıran uzuv pozisyonu seçiliyor; hareket hissi belirgin. |
| 095_Meditasyon.webp | meditasyon | Bağdaş kurmuş, elleri dizlerinde duran insan silueti çok net. |
| 096_TirmananInsan.webp | tırmanan insan | Dikey yüzeye tutunmuş, bir kolu yukarı uzanan insan silueti belirgin. |
| 097_DansEdenKadin.webp | dans eden kadın | Etekli figürün açılmış kolları ve hareketli duruşu dans eden kadın çağrışımını destekliyor. |
| 098_Dedektif.webp | dedektif | Şapkalı, uzun paltolu insan silueti seçiliyor; dedektif kimliği tek başına şekilden kesin ayırt edilemez, orta güven. |
| 099_Buyucu.webp | büyücü | Sivri şapka ve elde asa benzeri nesne taşıyan figür belirgin. |
| 100_DenizKizi.webp | deniz kızı | İnsan üst gövdesi ve balık kuyruğunu andıran alt bölüm belirgin. |
| 101_Peri.webp | peri | Küçük insan figürü ve arkasındaki kanat biçimleri net. |
| 102_Vampir.webp | vampir | Pelerinli, sivri/uzun yakalı insan profili seçiliyor; vampir kimliği görsel biçimden kesin kanıtlanamaz, orta güven. |
| 103_KasliKol.webp | kaslı kol | Bükülmüş kol ve belirgin pazı biçimi net. |
| 104_Bacak.webp | bacak | Kalça/üst bacak hattından ayağa uzanan tek bacak profili seçiliyor; bacak etiketi uyumlu. |
| 105_Dis.webp | diş | Taç kısmı ve iki kök uzantısıyla diş biçimi çok net. |
| 106_Agac.webp | ağaç | Kalın gövde ve çok dallı geniş taç biçimi belirgin. |
| 107_CamAgaci.webp | çam ağacı | Katmanlı üçgensi dallar ve sivri tepe çam ağacı görünümünde. |
| 108_Palmiye.webp | palmiye | İnce gövde ve tepedeki yayvan yapraklar belirgin palmiye biçiminde. |
| 109_Kaktus.webp | kaktüs | Dikey ana gövde ve iki yana yükselen kollar kaktüs silueti oluşturuyor. |
| 110_Cicek.webp | çiçek | Merkez çevresinde çok sayıda geniş yaprak/taç yaprak radyal olarak dizilmiş; genel çiçek biçimi net. |
| 111_Gul.webp | gül | İç içe kıvrımlı spiral taç yapraklar gül tomurcuğu biçimini belirgin veriyor. |
| 112_Aycicegi.webp | ayçiçeği | Dairesel merkez ve çevresindeki uzun ışınsal taç yapraklar ayçiçeğiyle uyumlu. |
| 113_Lale.webp | lale | Tek çiçek başı, uzun sap ve yapraklar lale biçiminde seçiliyor. |
| 114_DortYaprakliYonca.webp | dört yapraklı yonca | Dört ayrı yaprak ve birleşen sap bölümü çok net. |
| 115_SonbaharYapragi.webp | sonbahar yaprağı | Çok loblu, sivri uçlu yaprak ve orta damar/yan damarlar belirgin. |
| 116_YesilYaprak.webp | yeşil yaprak | Tek oval yaprak ve orta damar net; görselden yeşil renk doğrulanamaz, yalnızca yaprak şekli görülür. |
| 117_Mantar.webp | mantar | Şapka ve sap biçimi açıkça seçiliyor. |
| 118_Dag.webp | dağ | Birden fazla sivri zirve ve dik yamaç görünümü güçlü; dağ silueti belirgin. |
| 119_Yanardag.webp | yanardağ | Ortada yükselen koyu kütle ve yukarı uzanan lav/dumanı andıran kollar var; patlayan yanardağ çağrışımı güçlü, krater ayrıntısı sınırlı. |
| 120_Ada.webp | ada | Tek başına koyu, düzensiz kara parçası görülüyor; çevresinde su çizgisi belirgin olmadığı için ada etiketi düşük-orta güvenli, yalnızca kara parçası demek daha kesin. |
| 121_Col.webp | çöl | Katmanlı kıvrımlı yatay çizgiler kum tepelerini andırıyor; çöl teması mümkün ancak özgül değil, orta-düşük güven. |
| 122_Gunes.webp | güneş | Dairesel merkezden çıkan çok sayıda ışın net. |
| 123_Ay.webp | ay | Hilal biçimi çok belirgin; alttaki dağınık telve ayın parçası sayılmamalı. |
| 124_Yildiz.webp | yıldız | Beş köşeli yıldız biçimi net. |
| 125_KayanYildiz.webp | kayan yıldız | Uzun, kuyruklu ve parlak iz bırakan gök cismi biçimi görülüyor; yıldız başı ayrı bir nokta olarak net değil, orta güven. |
| 126_Bulut.webp | bulut | Birbirine bağlı iki yoğun yuvarlak kütle var; bulut çağrışımı mümkün ancak sınırlar düzensiz, orta güven. |
| 127_Yagmur.webp | yağmur | Çok sayıda aşağı yönlü damla/akış izi ve dikey çizgiler yağmur temasını destekliyor. |
| 128_Simsek.webp | şimşek | Keskin zikzaklı, aşağı uzanan şimşek biçimi belirgin. |
| 129_Gokkusagi.webp | gökkuşağı | Birden çok eş merkezli kavisli bant görülüyor; gökkuşağı biçimi net, ancak renk katmanları fotoğraftan doğrulanamaz. |
| 130_KarTanesi.webp | kar tanesi | Merkezden yayılan simetrik dallı kristal şekli çok belirgin. |
| 131_KardanAdam.webp | kardan adam | Üst üste iki yuvarlak gövde, yüz ve iki yana açılan kollar net. |
| 132_Ates.webp | ateş | Yukarı doğru yükselen birden fazla alev dili ve düzensiz alev sınırı seçiliyor. |
| 133_SuDamlasi.webp | su damlası | Tek, dolgun damla/ters gözyaşı biçimi net. |
| 134_Dalga.webp | dalga | Kıvrılarak içe dönen belirgin dalga tepesi ve köpük/akış hattı görülüyor. |

### Tur sonucu ve sınırlar

- 085–134 aralığındaki 50 dosya tek tek açılarak incelendi.
- 088, 091, 098, 102, 120, 121, 125 ve 126 numaralı görsellerde etiketin özgüllüğü sınırlı; motor bunları kesin sembol olarak kullanmamalı.
- 116 ve 129 görsellerinde şekil tanınabilir; ancak fotoğraf üzerinden yeşil renk veya gökkuşağının gerçek renk katmanları doğrulanamaz.
- Bu arşiv görselleri kullanıcıların doğal telve fotoğrafları olarak kabul edilmedi; hiçbiri eğitim hafızasına aktarılmadı ve `saveTrainingSample()` çağrılmadı.
- Bu kontrol görsel/etiket tutarlılığı içindir; kaynak/lisans doğrulaması veya gerçek kullanıcı fotoğraflarında model doğruluğu değildir.


## Görsel denetim turu: 135–185 (23 Aralık 2026)

| Dosya | Görselde görülen | Değerlendirme |
|---|---|---|
| 135_Hortum.webp | Fincan içinde içe dönen geniş spiral | Hortum çağrışımı güçlü; tek başına hortum olduğu kesin değil, orta güven. |
| 136_Sis.webp | Açık renkli fincanda çok soluk, dağınık telve izleri | Sis biçimi seçilemiyor; etiket görselden doğrulanamıyor, düşük güven. |
| 137_Kaya.webp | Büyük, sivri ve tek parça koyu kütle | Kaya/dağ kütlesi çağrışımı var; kaya ile dağ ayrımı net değil, orta güven. |
| 138_Elmas.webp | Keskin köşeli, çok yüzeyli geometrik taş | Elmas biçimi belirgin; yüksek görsel tutarlılık. |
| 139_Dunya.webp | Kıtaları andıran koyu kara parçaları | Dünya haritası çağrışımı güçlü; yüksek görsel tutarlılık. |
| 140_Saturn.webp | Halkalı küresel gezegen | Satürn biçimi net; yüksek görsel tutarlılık. |
| 141_Ev.webp | Çatılı, kapı ve pencereli tek ev | Ev biçimi net. |
| 142_Villa.webp | Geniş, iki katlı yapı, bahçe ve havuz | Villa teması net; yüksek görsel tutarlılık. |
| 143_Apartman.webp | Çok katlı, balkon/pencereli yüksek bina | Apartman biçimi net. |
| 144_Kale.webp | Kuleli, mazgallı sur/kale silueti | Kale biçimi net. |
| 145_Cami.webp | Kubbe, hilal ve minare | Cami biçimi net. |
| 146_Kilise.webp | Çan kulesi ve haçlı tepe | Kilise biçimi net. |
| 147_Kopru.webp | İki tarafı birleştiren kemerli koyu bant | Köprü çağrışımı güçlü; korkuluk/yol ayrıntısı sınırlı, orta-yüksek güven. |
| 148_Merdiven.webp | Basamak gibi tekrarlanan paralel kavisler | Merdiven çağrışımı mümkün ancak perspektif belirsiz; orta-düşük güven. |
| 149_Kapi.webp | Dikdörtgen kapı kanadı ve kol/çizgi | Kapı biçimi net. |
| 150_Pencere.webp | Çerçeveli, dört bölmeli pencere | Pencere biçimi net. |
| 151_Yol.webp | Koyu alan içinde kıvrılarak ilerleyen açık şerit | Yol biçimi belirgin; yüksek görsel tutarlılık. |
| 152_Araba.webp | İki tekerlekli, gövdeli otomobil profili | Araba biçimi net. |
| 153_Otobus.webp | Pencereli uzun yolcu taşıtı | Otobüs biçimi net. |
| 154_Tren.webp | Lokomotif ve vagonlardan oluşan tren | Tren biçimi net. |
| 155_Ucak.webp | Kanatları ve kuyruğu görülen uçak silueti | Uçak biçimi net. |
| 156_Helikopter.webp | Gövde, kuyruk ve uzun rotor çizgisi | Helikopter biçimi net. |
| 157_Gemi.webp | Çok direkli, yelkenli büyük gemi | Gemi/yelkenli biçimi net. |
| 158_Tekne.webp | Tek direkli küçük yelkenli | Tekne biçimi net; 157'deki gemiden ayırt edilebilir. |
| 159_Bisiklet.webp | İki tekerlek, kadro ve gidon | Bisiklet biçimi net. |
| 160_Motosiklet.webp | Motor gövdesi, sele ve iki tekerlek | Motosiklet biçimi net. |
| 161_Roket.webp | Yukarı yönelen uzun, sivri araç silueti | Roket/uzay aracı çağrışımı var; kanat/ateş ayrıntısı net değil, orta güven. |
| 162_Balon.webp | Sepetli, dikey çizgili sıcak hava balonu | Sıcak hava balonu biçimi net. |
| 163_Anahtar.webp | Halkalı baş ve dişli uzun gövde | Anahtar biçimi net. |
| 164_Kilit.webp | Kemerli halka ve anahtar deliği olan gövde | Asma kilit biçimi net. |
| 165_Yuzuk.webp | Fincan tabanında tek kırmızı taş; halka bandı görünmüyor | Yüzük etiketi doğrulanmıyor. Görsel taş/mücevher gösteriyor; halka olmadığı için sembol eşleştirmesinde kullanılmamalı. |
| 166_Tac.webp | Üç sivri uçlu, taşlı taç | Taç biçimi net. |
| 167_Sapka.webp | Yuvarlak tepe ve geniş kenarlı şapka | Şapka biçimi net. |
| 168_Gozluk.webp | İki yuvarlak camı ve köprüsü olan gözlük | Gözlük biçimi net. |
| 169_Saat.webp | Rakamları ve akrep/yelkovanı görülen analog saat | Saat biçimi net. |
| 170_Para.webp | Para simgeleri, madeni paralar ve artış oku | Para/finans teması net; tek bir para birimini temsil etmiyor. |
| 171_Altin.webp | Üst üste dizilmiş külçe blokları | Altın külçesi biçimi net; renk/gerçek altın niteliği fotoğraftan doğrulanamaz. |
| 172_Hazine.webp | Açık kapaklı, içi dolu sandık ve etrafa saçılmış parçalar | Hazine sandığı biçimi net. |
| 173_Mektup.webp | Üzerinde yatay çizgiler bulunan dikdörtgen kâğıt | Mektup/kâğıt çağrışımı var; zarf veya yazı içeriği görünmüyor, orta güven. |
| 174_Zarf.webp | Üçgen kapak çizgileri görülen kapalı zarf | Zarf biçimi net. |
| 175_Kitap.webp | Ortadan ayrılmış iki sayfalı açık kitap | Kitap biçimi net. |
| 176_Kalem.webp | Fincanın dışında duvar üzerinde büyük kalem çizimi | Kalem şekli belirgin olsa da telve fincanının içinde değil; sahne/etiket uyumsuzluğu nedeniyle eğitim örneği olarak kullanılmamalı. |
| 177_Telefon.webp | Dikey dikdörtgen akıllı telefon gövdesi | Telefon biçimi net. |
| 178_Bilgisayar.webp | Ekran ve klavyeli dizüstü bilgisayar | Bilgisayar biçimi net. |
| 179_Kamera.webp | Objektifli fotoğraf makinesi gövdesi | Kamera biçimi net. |
| 180_Gitar.webp | Gövde, sap ve telleri seçilen gitar | Gitar biçimi net. |
| 181_Piyano.webp | Tuşlu, kapaklı kuyruklu piyano | Piyano biçimi net. |
| 182_Keman.webp | Gövde, uzun sap ve burgulu baş | Keman biçimi net; yay görünmüyor. |
| 183_Davul.webp | Dairesel davul yüzeyi ve çapraz iki baget | Davul biçimi net. |
| 184_Trompet.webp | Ağızlık, boru ve genişleyen çan bölümü | Trompet biçimi net. |
| 185_Kilic.webp | Uzun, sivri namlu ve kabzalı kılıç | Kılıç biçimi net. |

### Tur sonucu ve sınırlar

- 135–185 aralığındaki 51 dosyanın tamamı tek tek açılarak incelendi.
- 136 (sis), 137 (kaya), 148 (merdiven), 161 (roket) ve 173 (mektup) düşük/orta güvenli; kesin sembol olarak kullanılmamalı.
- 165 numaralı dosya yüzük değil, halka bandı görünmeyen tek taş görselidir. Yuvarlak halka biçimi şartını karşılamadığı için bu etiket reddedilmelidir.
- 176 numaralı kalem çizimi fincanın dışında duvarda yer alıyor; gerçek telve sembolü olarak değerlendirilmemeli.
- Bu arşiv görselleri doğal kullanıcı telvesi kabul edilmedi; eğitim hafızasına aktarılmadı ve saveTrainingSample() çağrılmadı.
- Bu denetim görsel/etiket tutarlılığıdır; kaynak/lisans doğrulaması veya gerçek kullanıcı fotoğraflarında model başarısı değildir.
