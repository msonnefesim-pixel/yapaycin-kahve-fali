# YaPaYCiN güvenli fal servisi

Bu klasördeki `worker.js`, GitHub Pages uygulamasının Gemini API'ye güvenli şekilde erişmesi için Cloudflare Worker olarak tasarlanmıştır.

## Kurulum (ücretsiz katman)

1. Cloudflare hesabı açıp Workers & Pages bölümüne gir.
2. Create Worker ile bir Worker oluştur.
3. Bu dosyanın içeriğini Worker editörüne yapıştırıp Deploy et.
4. Worker Settings > Variables and Secrets bölümünde `GEMINI_API_KEY` adında **Secret** oluştur.
5. Google AI Studio'dan alınan Gemini API anahtarını Secret değerine gir. Anahtarı GitHub'a, sohbetlere veya uygulama koduna yazma.
6. Worker URL'sini sakla; sonraki adımda web uygulamasının Falımı hazırla düğmesine bağlanacak.

Model: `gemini-2.5-flash`. Gemini ücretsiz katmanının model erişimi ve istek sınırları değişebilir. Ücretsiz katmandaki içerikler Google tarafından ürün geliştirmede kullanılabilir.

## Güvenlik notları

- CORS yalnızca bu GitHub Pages alan adına izin verir.
- API anahtarı yalnızca Cloudflare Secret içinde tutulur.
- Yalnızca 3-4 adet JPG, PNG veya WEBP fincan fotoğrafı kabul edilir.
- Bu ilk sürümde kullanıcı hesabı, kalıcı fotoğraf depolama veya bildirim sistemi yoktur.
- Üretim kullanımından önce istek başına ve kullanıcı başına kötüye kullanım koruması eklenmelidir.
