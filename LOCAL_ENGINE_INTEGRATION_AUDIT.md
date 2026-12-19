# Yerel fal motoru entegrasyon denetimi

## Y129 — mevcut durum

Denetim yalnızca `local-fortune-engine` dalında yapılmıştır. Ana dal ve canlı uygulama değiştirilmemiştir.

### Doğrulanan bulgular

1. `local-fortune-engine.js` dosyası kendi başına çalışan `YaPaYCiNLocalFortune` API'sini sunuyor.
2. `index.html` içindeki script yükleme listesinde `fortune-memory.js` ve `games.js` var; `local-fortune-engine.js` yüklenmiyor. Bu nedenle canlı arayüzde `window.YaPaYCiNLocalFortune` oluşmuyor.
3. `fortune-memory.js` içindeki `makeOfflineReading()` zaten görüntü geometrisini ölçüyor ve ayrı bir yerel en-yakın-örnek sembol eşleştirmesi yapıyor. Bu akışta `YaPaYCiNLocalFortune.extractEvidence()` veya `compose()` çağrısı yok.
4. Yerel kompozitör yalnızca güven eşiğini geçen geometrik sınıfları kabul ediyor; fincan için en az iki ayrı bölgeden kanıt istiyor. Tabak yorumunda ayrıca yüzey geometrisi gerekiyor. Bu korumalar entegrasyonda korunmalı.
5. Analizde yüzey türü `plate`, kompozitörde `saucer` olarak normalize edilmeli.

## Güvenli entegrasyon sırası

- Önce kompozitörün tarayıcıda gerçekten yüklendiğini doğrulayan bir regresyon testi ekle.
- Sonra analiz çıktısından kompozitör kanıtına dönüşümü ayrı bir adaptör fonksiyonuyla test et.
- En az iki farklı fincan bölgesi, güven eşiği, fincan/tabak yüzey ayrımı ve tabak elips geometrisi koşullarını test et.
- Son olarak kompozitör çıktısını mevcut yerel fal sonucuna kontrollü biçimde ekle; tanınmayan hayvan/nesne sembolü uydurma ve mevcut güvenli sembol eşleştirmesini ezme.
- Tüm adımlar yalnızca deneysel dalda kalmalı. Canlıya alma veya ana dala birleştirme için ayrıca açık onay gerekir.

## Sınırlar

Bu denetim, yerel kompozitörün gerçek fotoğraflarda sembol tanıma doğruluğunu kanıtlamaz. Geometrik alan sınıfları gerçek nesne/sembol tanıması değildir. Kullanıcı tarafından etiketlenmiş yeterli gerçek telve fotoğrafı ve ayrı fincan grupları olmadan sınıflandırma başarısı iddia edilmemelidir.
