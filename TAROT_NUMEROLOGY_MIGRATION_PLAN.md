# YaPaYCiN Tarot & Numeroloji — dönüşüm çalışma planı

## Koruma
- Başlangıç noktası: main branch, 2026-12-26.
- Güvenlik dalı: backup/pre-tarot-conversion-20261226.
- Geliştirme dalı: feature/tarot-numerology-conversion.
- Oyunlar (games.js), kişisel tema tercihleri, Android paket kimliği ve kullanıcı verileri korunacak.
- Eski kahve motoru ve veri dosyaları ilk aşamalarda silinmeyecek.

## Ürün sırası
1. Yerel Tarot motoru ve 78 kart kataloğu.
2. Yerel numeroloji motoru.
3. Ücretsiz deneme ekranları ve günlük kart hakkı.
4. Kullanıcı cihazında gerçek deneme ve geri bildirim.
5. Ancak testlerden sonra Google Play Billing ve ürün kimlikleri.

## Satın alma kuralı
İlk deneme sürümünde ücretli satın alma varmış gibi sahte düğme veya sahte başarı gösterilmeyecek. Billing son aşamaya kadar dokunulmadan bırakılacak. Kullanıcı ücretsiz/deneme özelliklerini bizzat test edip onayladıktan sonra ürünler ve satın alma akışı ele alınacak.

## Sıfır API
Tarot çekimi, kart yorumları, numeroloji ve günlük kart yerel JavaScript ile çalışacak. Harici AI/API çağrısı olmayacak. Cloudflare ve mevcut kota kayıtları bağımlılık analizi tamamlanmadan kaldırılmayacak.
