import { buildCoffeeSymbolReference } from "./coffee-symbol-dictionary.js";

const ALLOWED_ORIGIN = "https://msonnefesim-pixel.github.io";
const MODEL = "gemini-3.5-flash-lite";

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}
function reply(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...cors(origin), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
function turkeyDayKey() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return values.year + "-" + values.month + "-" + values.day;
}
function imageParts(images) {
  return images.map(image => ({ inline_data: { mime_type: image.mimeType, data: image.data } }));
}
async function askGemini(env, parts, generationConfig = {}, metricLabel = "unknown") {
  const url = "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent";
  const retryable = new Set([429, 500, 502, 503, 504]);
  let lastStatus = 0;
  let lastDetail = "";
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({ contents: [{ role: "user", parts }], generationConfig })
      });
      let result = {};
      try { result = await response.json(); } catch {}
      if (response.ok) {
        const usage = result.usageMetadata || {};
        console.log("GEMINI_TOKEN_USAGE " + JSON.stringify({
          model: MODEL,
          operation: metricLabel,
          promptTokenCount: Number.isFinite(usage.promptTokenCount) ? usage.promptTokenCount : null,
          candidatesTokenCount: Number.isFinite(usage.candidatesTokenCount) ? usage.candidatesTokenCount : null,
          thoughtsTokenCount: Number.isFinite(usage.thoughtsTokenCount) ? usage.thoughtsTokenCount : null,
          cachedContentTokenCount: Number.isFinite(usage.cachedContentTokenCount) ? usage.cachedContentTokenCount : null,
          totalTokenCount: Number.isFinite(usage.totalTokenCount) ? usage.totalTokenCount : null
        }));
        const candidate = result.candidates?.[0];
        const text = (candidate?.content?.parts || []).map(part => part.text || "").join("\n").trim();
        if (text) return text;
        const blockReason = result.promptFeedback?.blockReason || "";
        const finishReason = candidate?.finishReason || "";
        const detail = blockReason ? "İstek güvenlik filtresine takıldı (" + blockReason + ")."
          : finishReason ? "Yanıt tamamlanamadı (" + finishReason + ")."
          : "Yapay zekâ servisi boş yanıt döndürdü.";
        const error = new Error(detail);
        error.status = 502;
        throw error;
      }
      lastStatus = response.status;
      lastDetail = String(result.error?.message || "Google AI servisi geçici olarak yanıt vermedi.").slice(0, 300);
      if (!retryable.has(lastStatus)) {
        const error = new Error("Fal servisi isteği kabul etmedi. Lütfen biraz sonra tekrar dene.");
        error.status = lastStatus;
        throw error;
      }
      if (attempt === 4) break;
      const retryInfo = Array.isArray(result.error?.details)
        ? result.error.details.find(item => String(item["@type"] || "").includes("RetryInfo"))?.retryDelay
        : "";
      const retryInfoSeconds = typeof retryInfo === "string" && /^\d+(?:\.\d+)?s$/.test(retryInfo)
        ? Number.parseFloat(retryInfo)
        : 0;
      const retryHeader = response.headers.get("Retry-After") || "";
      const headerSeconds = retryHeader
        ? (Number.isFinite(Number(retryHeader)) && Number(retryHeader) > 0
            ? Number(retryHeader)
            : Math.max(0, (Date.parse(retryHeader) - Date.now()) / 1000))
        : 0;
      const backoffSeconds = lastStatus === 429
        ? Math.min(3 * (2 ** attempt), 30)
        : Math.min(1 * (2 ** attempt), 8);
      const delay = Math.min(Math.max(retryInfoSeconds, headerSeconds, backoffSeconds) * 1000, 60000);
      await new Promise(resolve => setTimeout(resolve, delay));
    } catch (error) {
      if (error.status && !retryable.has(error.status)) throw error;
      lastDetail = String(error?.message || "Ağ bağlantısı hatası").slice(0, 300);
      if (attempt === 4) break;
      await new Promise(resolve => setTimeout(resolve, Math.min(1000 * (2 ** attempt), 8000)));
    }
  }
  console.error("Gemini request exhausted retries:", { status: lastStatus, detail: lastDetail });
  const friendly = new Error(lastStatus === 429
    ? "☕ Fal servisi şu anda kullanım sınırına ulaştı. Biraz bekleyip tekrar deneyebilirsin; fotoğrafların güvende."
    : "☕ Fal servisi geçici olarak yanıt vermiyor. Biraz bekleyip tekrar deneyebilirsin; fotoğrafların güvende.");
  friendly.status = lastStatus || 503;
  throw friendly;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const url = new URL(request.url);

    if (url.pathname === "/quota/check" && request.method === "POST") {
      if (origin && origin !== ALLOWED_ORIGIN) return reply({ error: "Bu kaynaktan erişime izin verilmiyor." }, 403, origin);
      if (!env.FORTUNE_JOBS) return reply({ error: "Günlük fal hakkı şu anda kontrol edilemiyor." }, 503, origin);
      let body;
      try { body = await request.json(); } catch { return reply({ error: "İstek okunamadı." }, 400, origin); }
      const deviceId = String(body.deviceId || "");
      if (deviceId.length < 8 || deviceId.length > 160) return reply({ error: "Cihaz bilgisi alınamadı. Uygulamayı yenileyip tekrar dene." }, 400, origin);
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(deviceId));
      const deviceHash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
      const day = turkeyDayKey();
      const quotaStub = env.FORTUNE_JOBS.get(env.FORTUNE_JOBS.idFromName("daily-free-fal-limit-v1"));
      const quotaResponse = await quotaStub.fetch("https://fortune-job/quota/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deviceHash, day }) });
      const quota = await quotaResponse.json();
      if (!quotaResponse.ok) return reply({ error: "Günlük fal hakkı şu anda kontrol edilemiyor." }, 503, origin);
      if (!quota.allowed) return reply({ error: "Bugünkü ücretsiz fal hakkını kullandın. Yeni ücretsiz fal hakkın Türkiye saatiyle gece yarısı yenilenecek. ☕" }, 429, origin);
      return reply({ allowed: true }, 200, origin);
    }

    if (url.pathname === "/jobs" && request.method === "POST") {
      if (origin && origin !== ALLOWED_ORIGIN) return reply({ error: "Bu kaynaktan erişime izin verilmiyor." }, 403, origin);
      if (!env.FORTUNE_JOBS) return reply({ error: "Kalıcı fal altyapısı henüz etkinleştirilmedi." }, 503, origin);
      let body;
      try {
        const raw = await request.text();
        if (raw.length > 15000000) return reply({ error: "Fotoğraflar çok büyük. Daha küçük fotoğraflar seç." }, 413, origin);
        body = JSON.parse(raw);
      } catch { return reply({ error: "İstek okunamadı." }, 400, origin); }
      const isPersonal = body.kind === "personal";
      if (!Array.isArray(body.images) || body.images.length < 3 || body.images.length > (isPersonal ? 6 : 4) ||
          (body.kind && !["personal","standard"].includes(body.kind)) ||
          body.images.some(image => !image || !["image/jpeg","image/png","image/webp"].includes(image.mimeType) ||
            typeof image.data !== "string" || image.data.length > 5000000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(image.data))) {
        return reply({ error: isPersonal ? "Kişiye özel fal için 3 ile 6 fotoğraf gerekli." : "Fal için uygun biçimde 3 veya 4 fotoğraf gerekli." }, 400, origin);
      }
      let deviceHash = "", quotaDay = "";
      if (!isPersonal) {
        const deviceId = String(body.deviceId || "");
        if (deviceId.length < 8 || deviceId.length > 160) return reply({ error: "Cihaz bilgisi alınamadı. Uygulamayı yenileyip tekrar dene." }, 400, origin);
        const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(deviceId));
        deviceHash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
        quotaDay = turkeyDayKey();
        const quotaStub = env.FORTUNE_JOBS.get(env.FORTUNE_JOBS.idFromName("daily-free-fal-limit-v1"));
        const quotaResponse = await quotaStub.fetch("https://fortune-job/quota/reserve", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deviceHash, day: quotaDay }) });
        const quota = await quotaResponse.json();
        if (!quotaResponse.ok || !quota.allowed) return reply({ error: "Bugünkü ücretsiz fal hakkını kullandın. Yeni ücretsiz fal hakkın Türkiye saatiyle gece yarısı yenilenecek. ☕" }, 429, origin);
      }
      const id = crypto.randomUUID();
      const token = crypto.randomUUID() + crypto.randomUUID();
      const stub = env.FORTUNE_JOBS.get(env.FORTUNE_JOBS.idFromName(id));
      const created = await stub.fetch("https://fortune-job/create", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, token, images: body.images, kind: isPersonal ? "personal" : "standard", language: "tr", deviceHash, quotaDay })
      });
      if (!created.ok) {
        if (deviceHash) {
          const quotaStub = env.FORTUNE_JOBS.get(env.FORTUNE_JOBS.idFromName("daily-free-fal-limit-v1"));
          await quotaStub.fetch("https://fortune-job/quota/release", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deviceHash, day: quotaDay }) });
        }
        return reply({ error: "Fal işlemi başlatılamadı. Lütfen tekrar dene." }, 503, origin);
      }
      return reply({ jobId: id, accessToken: token, status: "queued" }, 202, origin);
    }

    if (url.pathname.startsWith("/jobs/") && request.method === "GET") {
      if (origin && origin !== ALLOWED_ORIGIN) return reply({ error: "Bu kaynaktan erişime izin verilmiyor." }, 403, origin);
      if (!env.FORTUNE_JOBS) return reply({ error: "Kalıcı fal altyapısı henüz etkinleştirilmedi." }, 503, origin);
      const id = url.pathname.slice("/jobs/".length);
      const token = url.searchParams.get("token") || "";
      if (!/^[0-9a-f-]{36}$/i.test(id) || token.length < 32 || token.length > 100) return reply({ error: "Fal kaydı bulunamadı." }, 404, origin);
      const stub = env.FORTUNE_JOBS.get(env.FORTUNE_JOBS.idFromName(id));
      const result = await stub.fetch("https://fortune-job/status?token=" + encodeURIComponent(token));
      return new Response(result.body, { status: result.status, headers: { ...cors(origin), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
    }

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (origin !== ALLOWED_ORIGIN) return reply({ error: "Bu kaynaktan erişime izin verilmiyor." }, 403, origin);
    if (request.method !== "POST") return reply({ error: "Yalnızca POST isteği kabul edilir." }, 405, origin);
    return reply({ error: "Bu fal uç noktası artık kullanılmıyor." }, 410, origin);
    if (!env.GEMINI_API_KEY) return reply({ error: "Fal servisi henüz yapılandırılmadı." }, 503, origin);

    let body;
    try {
      const raw = await request.text();
      if (raw.length > 15000000) return reply({ error: "Fotoğraflar çok büyük. Daha küçük fotoğraflar seç." }, 413, origin);
      body = JSON.parse(raw);
    } catch {
      return reply({ error: "İstek okunamadı." }, 400, origin);
    }
    if (!Array.isArray(body.images) || body.images.length < 3 || body.images.length > 4) {
      return reply({ error: "Fal için 3 veya 4 fotoğraf gerekli." }, 400, origin);
    }
    for (const image of body.images) {
      if (!image || !["image/jpeg", "image/png", "image/webp"].includes(image.mimeType) ||
          typeof image.data !== "string" || image.data.length > 5000000 ||
          !/^[A-Za-z0-9+/]+={0,2}$/.test(image.data)) {
        return reply({ error: "Fotoğraflardan biri uygun biçimde gönderilemedi. JPG, PNG veya WEBP kullan." }, 400, origin);
      }
    }

    const photos = imageParts(body.images);
    try {
      const checkText = "Görevin her fotoğrafın Türk kahvesi falı setine ait olup olmadığını sınıflandırmak. " +
        "Fotoğraflar aynı kahve içimine ait fincanın farklı açıları ve isteğe bağlı fincan tabağı fotoğraflarıdır. " +
        "Her görsel için role alanına yalnızca cup veya saucer yaz. cup: Türk kahvesi fincanının içi/duvarları ve gerçek telvesi görünür. " +
        "saucer: Türk kahvesi fincan tabağı ve üzerinde fincandan dökülmüş gerçek telve, kahve kalıntısı veya belirgin telve izi görünür. " +
        "ÖNEMLİ: Tabak fotoğrafında fincanın görünmesi şart DEĞİLDİR. Telveli tabak tek başına geçerli bir saucer fotoğrafıdır; fincan fotoğrafı gibi değerlendirme. " +
        "Tüm sette en az bir cup rolünde, içindeki telvesi açıkça görünen gerçek Türk kahvesi fincanı bulunmalıdır. Tabak zorunlu değildir; hiç tabak fotoğrafı olmaması tamamen normaldir. " +
        "Boş/temiz tabak, telvesiz fincan, normal kupa, başka eşya, insan, hayvan, manzara, yemek, ekran görüntüsü, çizim veya yapay görseli invalid say. " +
        "Sadece şu JSON biçiminde cevap ver: " +
        '{"roles":["cup","cup","saucer"],"cupPresent":true,"reason":"kısa Türkçe açıklama"}. ' +
        "roles dizisi tam olarak " + body.images.length + " elemanlı olmalı ve fotoğraf sırasını korumalı. Her eleman cup veya saucer olmalı; alakasız görsel varsa invalid yaz. cupPresent en az bir geçerli cup fotoğrafı varsa true olmalı.";
      const check = await askGemini(env, [{ text: checkText }, ...photos], {
        temperature: 0, maxOutputTokens: 200, responseMimeType: "application/json"
      });

      let verdict;
      try { verdict = JSON.parse(check); }
      catch {
        const match = check.match(/\{[\s\S]*\}/);
        if (match) { try { verdict = JSON.parse(match[0]); } catch {} }
      }
      const roles = verdict?.roles;
      if (!Array.isArray(roles) || roles.length !== body.images.length ||
          roles.some(role => !["cup", "saucer", "invalid"].includes(role))) {
        return reply({ error: "Fotoğrafları güvenilir biçimde kontrol edemedim. Lütfen fincan ve telve net görünecek şekilde tekrar yükle." }, 422, origin);
      }
      if (roles.some(role => role === "invalid")) {
        return reply({ error: "Fotoğraflardan biri kahve fincanı veya telveli fincan tabağı olarak tanınmadı. Alakasız görselleri çıkarıp tekrar dene." }, 422, origin);
      }
      if (!roles.includes("cup") || verdict.cupPresent !== true) {
        return reply({ error: "En az bir fotoğrafta içi ve telvesi görünen Türk kahvesi fincanı bulunmalı. Tabak fotoğrafı isteğe bağlıdır." }, 422, origin);
      }

      const photoRoleGuide = roles.map((role, index) =>
        "Fotoğraf " + (index + 1) + ": " + (role === "cup" ? "YALNIZCA FİNCAN fotoğrafı; tabak değildir." : "TELVELİ FİNCAN TABAĞI fotoğrafı.")
      ).join(" ");
      const saucerRule = roles.includes("saucer")
        ? "Tabak yorumu yalnızca yukarıda tabak olarak işaretlenen fotoğrafa dayanabilir. Fincan fotoğraflarından tabak şekli çıkarma."
        : "BU YÜKLEMEDE HİÇ TABAK FOTOĞRAFI YOK. Tabak, tabak telvesi, tabak halkası veya tabağa ait izlerden kesinlikle söz etme; fincan fotoğraflarını tabak gibi yorumlama. details bölümünde yalnızca 'Fincan gözlemi' başlığını kullan.";

      const readingPrompt = "Sen YaPaYCiN adlı Türk kahvesi falı uygulamasının dikkatli ve gözlemci yorumcususun. " +
        "Fotoğraf rolleri: " + photoRoleGuide + " " + saucerRule + " " +
        "Ön kontrol, fotoğrafların rollerini belirledi. Yukarıdaki fotoğraf rolleri kesin kabul edilmeli; rolü fincan olan görselden tabak yorumu çıkarılmamalı. " +
        "Önce fincanı, sonra tabağı ayrı ayrı incele; ardından ikisini aynı kahve içiminin parçaları olarak ilişkilendir. Farklı açılardaki aynı izi yeni sembol gibi sayma. " +
        "Yalnızca fotoğraflarda gerçekten seçilebilen 2-3 belirgin telve izini kullan. Her iz için türünü ve yaklaşık konumunu (ağız/üst duvar/orta duvar/dip; tabakta merkez/kenar) belirt. Konum veya şekil net değilse tahmin yürütme; bunu dürüstçe söyle. " +
        "Ücretsiz temel fal yorumunda amaç kısa ama anlamlı bir okuma sunmaktır: fotoğrafa dayalı gözlem, üç zaman bölümü ve kısa konu başlıkları. Uzunlukla değer üretmeye çalışma. " +
        "Geçmiş, şimdi ve gelecek birbirinden farklı işlev taşısın: geçmişte telvenin dipte toplanması gibi geride kalan ağırlık/yoğunluk temasını, şimdide duvarlara uzanan çizgilerin çağrıştırdığı mevcut hareket veya dağınık gündemi, gelecekte ise izlerin yönünün çağrıştırdığı olası açılma/değişimi yorumla. Bu örnekleri fotoğrafta gerçekten görülen şekle göre uygula; her fincanda aynı anlamları kullanma. Aynı telve izini geçmiş, şimdi ve gelecekte kopyalayıp farklı kelimelerle anlatma. " +
        "Past, present ve future alanlarının her biri 2-3 cümle olsun ve birbirinden farklı bir tema anlatsın. Aynı telve izini farklı kelimelerle üç bölümde tekrar etme: geçmişte geride kalan konuya, şimdi mevcut duruma, gelecekte ise izin çağrıştırdığı yeni ihtimale odaklan. Her yorumda en az bir somut fotoğraf ayrıntısını (fotoğraf numarası, fincanın dibi/duvarı/ağzı veya tabağın merkezi/kenarı ve izin görünüşü) yorumla ilişkilendir. Görüntüde sembolik bir figür net değilse telve yığınının biçimini ve çizginin yönünü yorumla; kuş, kalp, kişi, haber veya yol gibi şekilleri uydurma. money alanında fincan veya varsa tabakta gerçekten görülen izden hareketle para/iş temasını 2-3 cümlede yorumla. Belirgin bir para/iş işareti yoksa bunu tek cümleyle doğal biçimde belirt ve ikinci cümlede görünen izin çağrıştırdığı genel hareketi/istikrarı ihtiyatla yorumla; her falda aynı 'net bir şey söylemek güç' kalıbını kullanma. Kesin kazanç, borç kapanması, yatırım veya finansal karar tavsiyesi verme. details alanını boş metin (boş string) bırak; kullanıcıya fotoğraf betimlemesi veya teknik gözlem raporu gösterme. AŞK VE İLİŞKİLER ile YAKIN DÖNEM yorumlarını ayrı alanlara ekle. Aşk bölümünde yalnızca ilişki temasına, yakın dönem bölümünde ise farklı bir kısa olasılığa odaklan; ikisinde de aynı belirsizlik/bekleme cümlesini kullanma. Zorla sembol üretme ama yalnızca 'figür yok' deyip yorumu kesme; görünen telvenin yoğunluğu, dağılması, çizgisi ve konumundan ölçülü anlam çıkar. Zaman bölümlerini ve Para Falı yorumunu details içinde tekrarlama. " +
        "Fotoğraf yalnızca telvenin şeklini ve konumunu gösterir; kişinin zihnini, kararsızlığını, günlük ruh halini, geçmişte yaşadığı olayları veya ilişkisindeki gerçek iletişimi kanıtlamaz. 'Zihnini meşgul ediyor', 'kararsızsın', 'dengeni koruyorsun', 'eski meseleler kapandı' gibi kişilik/yaşam çıkarımlarını görüntüden kesin gerçekmiş gibi söyleme. Bunları ancak açıkça fal diliyle, ihtimal olarak ve somut telve biçimine bağlayarak ifade et. 'Sadeleşme', 'ufak değişim', 'beklemek', 'akış değişikliği' gibi genel kalıpları farklı başlıklarda tekrar etme. Her başlık kendi konusuna özgü bir yorum taşısın; dolgu cümlesi yazma. " +
        "Sağlık, ölüm, hamilelik veya hukuki/finansal kararlar hakkında tahmin ya da yönlendirme yapma. " +
        "Yalnızca şu JSON biçiminde cevap ver, başka metin ekleme: " +
        '{"past":"Geçmiş yorumu","present":"Şimdi yorumu","future":"Gelecek yorumu","money":"Para Falı yorumu","details":""}. ' +
        (job.language === "en" ? "All fields must be complete and written in English. Aim for 180-260 words total." : "Dört alanın tamamı Türkçe ve dolu olmalı. Toplam 180-260 kelimeyi hedefle.") + "\n\n" + buildCoffeeSymbolReference();
      const readingText = await askGemini(env, [{ text: readingPrompt }, ...photos], {
        temperature: 0.65, maxOutputTokens: job.kind === "personal" ? 2400 : 1500, responseMimeType: "application/json"
      });
      let sections;
      try { sections = JSON.parse(readingText); }
      catch {
        const match = readingText.match(/\\{[\\s\\S]*\\}/);
        if (match) { try { sections = JSON.parse(match[0]); } catch {} }
      }
      if (!sections || !["past","present","future","money"].every(key => typeof sections[key] === "string" && sections[key].trim()) || typeof sections.details !== "string") {
        return reply({ error: "Falın üç zaman bölümü hazırlanırken yanıt okunamadı. Biraz bekleyip tekrar deneyebilirsin." }, 502, origin);
      }
      const reading = "GEÇMİŞ\\n" + sections.past.trim() + "\\n\\nŞİMDİ\\n" + sections.present.trim() +
        "\\n\\nGELECEK\\n" + sections.future.trim() + "\\n\\nPARA FALI\\n" + sections.money.trim();

      job.stage = "Telve işaretleri hazırlanıyor"; await this.state.storage.put("job", job);
      let annotations = [];
      let annotationStatus = "empty";
      let annotationMessage = "Model bu denemede işaretlenecek kadar belirgin bir telve şekli döndürmedi.";
      try {
        const markPrompt = "Türk kahvesi fincanı ve varsa fincan tabağı fotoğraflarındaki belirgin telve izlerini işaretle. Gerçekten görülen telve kümeleri, çizgiler, dallanan izler ve halkaları seç; olmayan şekil uydurma. Her fotoğraf için en fazla 2, toplamda en fazla 8 işaret ver. x,y koordinatları 0-1000 aralığında; imageIndex sıfır tabanlı fotoğraf sırasıdır. label " + (job.language === "en" ? "a short English name" : "kısa Türkçe isim") + ", description " + (job.language === "en" ? "a cautious sentence describing position and appearance" : "konum ve görünüşü anlatan ihtiyatlı bir cümle") + " olsun. Yalnızca JSON nesnesi döndür; nesnede annotations dizisi ve her elemanda imageIndex, x, y, label, description alanları bulunsun. Fotoğraf sayısı " + job.images.length + ".";
          "Sadece kuş, kalp gibi sembolleri arama: belirgin telve kümeleri, çizgiler, dallanan izler, halka ve yol benzeri izler de işaretlenebilir. " +
          "Bir şekil telvede gerçekten görülebiliyorsa yaklaşık merkezini işaretle; yalnızca bulanık/gelişigüzel lekeleri işaretleme ve olmayan şekil uydurma. " +
          "Fotoğrafları sırayla değerlendir; her fotoğraf için en fazla 2, toplamda en fazla 8 işaret ver. " +
          "x,y koordinatları 0-1000 aralığında, görselin sol üstü 0,0 ve sağ altı 1000,1000 olacak. imageIndex sıfır tabanlı fotoğraf sırasıdır. " +
          "label kısa Türkçe isim; description konum ve görünüşü anlatan kısa, ihtiyatlı bir cümle olsun. " +
          "İşaretlenecek hiçbir iz yoksa annotations boş dizi olsun. Yalnızca geçerli JSON döndür: " +
          "{\"annotations\":[{\"imageIndex\":0,\"x\":500,\"y\":350,\"label\":\"Dallanan telve izi\",\"description\":\"Fincanın üst sağında dallanır gibi görünen koyu telve kümesi.\"}]}. " +
          "Tam " + body.images.length + " fotoğraf var; geçersiz imageIndex kullanma.";
        const markText = await askGemini(env, [{ text: markPrompt }, ...photos], {
          temperature: 0, maxOutputTokens: 700, responseMimeType: "application/json"
        });
        let parsedMarks;
        try { parsedMarks = JSON.parse(markText); }
        catch {
        try { parsed = JSON.parse(markText); } catch { parsed = null; }
          if (match) { try { parsedMarks = JSON.parse(match[0]); } catch {} }
        }
        if (!Array.isArray(parsedMarks?.annotations)) {
          annotationStatus = "invalid_response";
          annotationMessage = "Şekil işaretleme servisi beklenen JSON listesini döndürmedi.";
          console.error("Cup annotation response was not a valid annotations array.");
        } else {
          annotations = parsedMarks.annotations.filter(mark =>
            Number.isInteger(mark.imageIndex) && mark.imageIndex >= 0 && mark.imageIndex < body.images.length &&
            Number.isFinite(mark.x) && mark.x >= 0 && mark.x <= 1000 &&
            Number.isFinite(mark.y) && mark.y >= 0 && mark.y <= 1000 &&
            typeof mark.label === "string" && mark.label.length > 0 && mark.label.length <= 45 &&
            typeof mark.description === "string" && mark.description.length > 0 && mark.description.length <= 180
          ).slice(0, 8);
          if (annotations.length) {
            annotationStatus = "ok";
            annotationMessage = "";
          }
        }
      } catch (error) {
        annotationStatus = "error";
        annotationMessage = String(error?.message || "Bilinmeyen işaretleme hatası").slice(0, 220);
        console.error("Cup annotation request failed:", annotationMessage);
      }
      return reply({ reading, sections, details: sections.details, annotations, annotationStatus, annotationMessage }, 200, origin);
    } catch (error) {
      return reply({ error: error.message || "Fal servisine şu anda ulaşılamıyor." }, error.status || 502, origin);
    }
  }
};

// Kalıcı fal işi: uygulama kapansa da Durable Object alarmı işlemi sürdürür.
export class FortuneJob {
  constructor(state, env) { this.state = state; this.env = env; }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/quota/check" && request.method === "POST") {
      const data = await request.json();
      if (!/^[a-f0-9]{64}$/.test(data.deviceHash || "") || !/^\d{4}-\d{2}-\d{2}$/.test(data.day || "")) return Response.json({ error: "invalid" }, { status: 400 });
      const key = "used:" + data.deviceHash;
      return Response.json({ allowed: await this.state.storage.get(key) !== data.day });
    }
    if (url.pathname === "/quota/reserve" && request.method === "POST") {
      const data = await request.json();
      if (!/^[a-f0-9]{64}$/.test(data.deviceHash || "") || !/^\d{4}-\d{2}-\d{2}$/.test(data.day || "")) return Response.json({ error: "invalid" }, { status: 400 });
      const key = "used:" + data.deviceHash;
      if (await this.state.storage.get(key) === data.day) return Response.json({ allowed: false });
      await this.state.storage.put(key, data.day);
      return Response.json({ allowed: true });
    }
    if (url.pathname === "/quota/release" && request.method === "POST") {
      const data = await request.json();
      const key = "used:" + data.deviceHash;
      if (/^[a-f0-9]{64}$/.test(data.deviceHash || "") && /^\d{4}-\d{2}-\d{2}$/.test(data.day || "") && await this.state.storage.get(key) === data.day) await this.state.storage.delete(key);
      return Response.json({ released: true });
    }
    if (url.pathname === "/create" && request.method === "POST") {
      if (await this.state.storage.get("job")) return new Response("exists", { status: 409 });
      const job = await request.json();
      await this.state.storage.put("job", { id: job.id, token: job.token, status: "queued", images: job.images, kind: job.kind === "personal" ? "personal" : "standard", language: "tr", deviceHash: job.deviceHash || "", quotaDay: job.quotaDay || "", createdAt: Date.now() });
      await this.state.storage.setAlarm(Date.now() + 1000);
      return Response.json({ ok: true });
    }
    if (url.pathname === "/status" && request.method === "GET") {
      const job = await this.state.storage.get("job");
      if (!job || url.searchParams.get("token") !== job.token) return Response.json({ error: "Fal kaydı bulunamadı." }, { status: 404 });
      const response = { jobId: job.id, status: job.status };
      if (job.status === "done") response.result = job.result;
      if (job.status === "error") response.error = job.error;
      return Response.json(response, { headers: { "Cache-Control": "no-store" } });
    }
    return new Response("Not found", { status: 404 });
  }
  async alarm() {
    const job = await this.state.storage.get("job");
    if (!job || job.status === "done" || job.status === "error") return;
    try {
      job.status = "processing"; job.stage = "Fotoğraflar kontrol ediliyor"; await this.state.storage.put("job", job);
      const parts = job.images.map(image => ({ inline_data: { mime_type: image.mimeType, data: image.data } }));
      const validationPrompt = "Fotoğrafları sırayla sınıflandır. Türk kahvesi fincanının içi/duvarlarında gerçek telve görünüyorsa cup; fincan tabağında kahve telvesi veya belirgin kahve kalıntısı görünüyorsa saucer; kahve falıyla ilgisiz görselse invalid yaz. Tabakta fincanın görünmesi gerekmez. Aynı fincanın birden fazla açıdan çekilmiş olması normaldir. En az bir fotoğraf cup olmalı; diğer fotoğraflar cup veya saucer olabilir. Boş/temiz tabak invalid. Yalnızca JSON döndür: " +
        '{"roles":["cup","cup","saucer"]}. roles dizisi tam olarak ' + job.images.length + ' elemanlı olsun ve fotoğraf sırasını korusun. Ek alan üretme.';
      const validationText = await askGemini(this.env, [{ text: validationPrompt }, ...parts], {
        temperature: 0, maxOutputTokens: 180, responseMimeType: "application/json"
      }, job.kind + "_photo_validation");
      let validation;
      try { validation = JSON.parse(validationText); }
      catch { const match = validationText.match(/\\{[\\s\\S]*\\}/); if (match) validation = JSON.parse(match[0]); }
      if (!Array.isArray(validation?.roles) || validation.roles.length !== job.images.length ||
          validation.roles.some(role => !["cup", "saucer"].includes(role)) ||
          !validation.roles.includes("cup")) {
        throw new Error("Fotoğraflar doğrulanamadı. En az bir net, telveli fincan fotoğrafı gerekli; telveli tabak fotoğrafı da fincanla birlikte yorumlanır. Lütfen fotoğrafları yeniden seç.");
      }
      job.stage = "Fal yorumu hazırlanıyor"; await this.state.storage.put("job", job);
      const photoRoleGuide = validation.roles.map((role, index) =>
        "Fotoğraf " + (index + 1) + ": " + (role === "cup" ? "YALNIZCA FİNCAN fotoğrafı; tabak değildir." : "TELVELİ FİNCAN TABAĞI fotoğrafı.")
      ).join(" ");
      const saucerRule = validation.roles.includes("saucer")
        ? "Tabak yorumu yalnızca yukarıda tabak olarak işaretlenen fotoğrafa dayanabilir. Fincan fotoğraflarından tabak şekli çıkarma."
        : "BU YÜKLEMEDE HİÇ TABAK FOTOĞRAFI YOK. Tabak, tabak telvesi, tabak halkası veya tabağa ait izlerden kesinlikle söz etme; fincan fotoğraflarını tabak gibi yorumlama. details bölümünde yalnızca 'Fincan gözlemi' başlığını kullan.";
      const prompt = "Sen YaPaYCiN adlı Türk kahvesi falı uygulamasının dikkatli ve gözlemci yorumcususun. Fotoğraf rolleri: " + photoRoleGuide + " " + saucerRule + " Fotoğrafları önce ayrı ayrı, sonra aynı kahve içiminin parçaları olarak birlikte incele; yalnızca gerçekten yüklenen tabak fotoğrafını tabak olarak değerlendir. Farklı açılardaki aynı izi tekrar sembol sayma. " +
        "Yalnızca fotoğraflarda gerçekten seçilebilen en fazla 2-3 belirgin telve izini ana kanıt olarak kullan. Önce kendi içinde kısa bir kanıt listesi oluştur: her izin fotoğraf numarası, fincan/tabak ayrımı, şekli ve yaklaşık konumu. Yorumlarda bu kanıt listesinin dışına çıkma. Her sembolü olduğundan daha net gösterme; şekil veya konum belirsizse açıkça belirsiz olduğunu söyle. " +
        "Her bölümde en az bir somut görsel dayanak ile yorum arasındaki bağlantı anlaşılmalı; fakat aynı izi her bölümde yeniden anlatma. Fotoğrafta görünmeyen kapı, yol, mesaj, kişi, evrak, yolculuk, buluşma veya belirli bir olay uydurma. Sırf bölümü doldurmak için gündelik görev ya da idari iş tahmini ekleme. ÇOK ÖNEMLİ: Kullanıcı fincanın fiziksel tarifini değil, fal yorumunu okumak istiyor. Bölümlere 'fincanın tabanındaki yoğun telve', 'kenara uzanan izler', 'yukarı çıkan çizgiler' diye başlayıp fotoğrafı tekrar tekrar betimleme. Görsel dayanağı yalnızca gerektiği yerde kısa bir işaret olarak kullan; her bölümün ağırlığı o işaretin farklı ve başlığa özgü sembolik anlamında olsun. Aynı görseli iki bölümde kullanma. Her bölümde farklı bir ana fikir ve farklı kelime dağarcığı kullan. 'yoğun bir dönem', 'çaba', 'hareketlilik', 'ufak yön değişimi', 'ferahlama', 'dengeyi koruma', 'küçük sürpriz' gibi genel kalıpları otomatik doldurma; fotoğrafa özgü bir işaret gerçekten desteklemiyorsa kullanma. Geçmişte geçmişte kalmış bir meseleye dair sembolik kapanış/öğrenme, şimdide somut bir seçim veya gündelik fırsat, gelecekte ise yeni bir gelişme ihtimali gibi birbirinden ayrışan anlamlar üret; bunları kesin yaşanmış olay gibi sunma. Para bölümünde para/iş alanına, aşk bölümünde ilişki dinamiğine, yakın dönem bölümünde ise bunlardan farklı kısa bir gelişme ihtimaline odaklan. Bu üç bölümü geçmiş/şimdi/gelecek cümlelerinin yeniden yazılmış hali yapma. Her bölüm 2-3 kısa cümle olsun; cümleler anlam taşısın, telve tarifiyle uzamasın. " +
        "Geçmiş, şimdi ve gelecek için farklı yorum eksenleri kullan: dipteki yoğun birikim geçmişte kapanış/yoğunluk, yukarı uzanan çizgiler şimdide hareket/çaba, kenara doğru incelen izler gelecekte açılma/ufak yön değişimi çağrıştırabilir; yalnızca fotoğraftaki gerçek şekiller destekliyorsa kullan ve her okumada otomatik eşleştirme yapma. Bir izi tek bölümün ana dayanağı seç; diğer bölümlerde aynı izi tekrar edip yeniymiş gibi sunma. " +
        "past, present ve future alanlarının her biri 2-3 cümle olsun; her biri farklı bir tema taşısın ve aynı telve izini tekrar tekrar başka sözlerle anlatmasın. Her bölümde fotoğraftaki somut konumu ve biçimi yorumla ilişkilendir (ör. dipte yoğun birikim, duvara doğru incelen iz, kenara uzanan çizgi, tabakta merkezde toplanma). Net figür yoksa şekil uydurma; telvenin yoğunluğu, dağılması, yönü ve konumundan ölçülü sembolik anlam çıkar. money alanında görülen iz para/iş temasıyla ilişkilendirilebiliyorsa özgün yorum yap; değilse bunu en fazla bir cümleyle belirt, ardından görünen biçimin çağrıştırdığı istikrar veya hareketi ihtiyatla yorumla. Her seferinde aynı 'belirgin işaret yok' kalıbını tekrarlama. Para sembolü uydurma; kesin kazanç, borç kapanması, yatırım veya finansal karar tavsiyesi verme. love alanında ilişki temasına özel, 1-2 cümlelik anlamlı yorum yap; yalnızca 'net figür yok' diyerek geçiştirme, görünen telvenin biçiminden ölçülü bir ilişki teması çıkar ve kişi/olay uydurma. nearFuture alanında aşk ve zaman bölümlerinden farklı, tek kısa olasılık anlat; otomatik 'sakin kalıp bekle' cümlesini kullanma. details alanını boş string olarak bırak; kullanıcıya fotoğrafın fiziksel tarifini veya teknik gözlem raporunu gösterme. " +
        (job.language === "en" ? "Write natural, warm English, not translated-sounding boilerplate. Make the interpretation personal through precise visual evidence, never invented biography. Avoid clichés such as 'you have carried a burden' unless a visible mark supports that reading. Do not present the future as certain. Do not make predictions or give guidance about health, death, pregnancy, or legal/financial decisions. " : "Fotoğraf telve biçimini gösterir; kullanıcının zihinsel durumu, kararsızlığı, geçmiş olayları veya gerçek ilişki dinamikleri hakkında kanıt sunmaz. 'Zihnin dolu', 'kararsızsın', 'eski meseleler kapandı' gibi psikolojik/yaşam iddialarını gerçekmiş gibi yazma. Fal diliyle olasılık sun, kesin teşhis gibi konuşma. 'Ufak değişim', 'sadeleşme', 'bekle' gibi soyut kalıpları tekrarlama; her bölümde o başlığa özgü, farklı bir anlam ver. ") +
        "Yalnızca şu JSON biçiminde cevap ver: {\"past\":\"...\",\"present\":\"...\",\"future\":\"...\",\"money\":\"...\",\"love\":\"...\",\"nearFuture\":\"...\",\"details\":\"...\"}. " + (job.language === "en" ? "All seven fields must be complete and entirely in English; aim for 260-330 words total. Write 3-5 meaningful sentences in each of the six reading sections. The details field must be an empty string." : "Altı fal alanının tamamı Türkçe ve dolu olmalı; toplam 260-330 kelimeyi hedefle. Geçmiş, Şimdi, Gelecek, Para Falı, Aşk ve İlişkiler, Yakın Dönem alanlarının HER BİRİ 3-5 anlamlı cümle içersin. details alanını kesinlikle boş string bırak.") + " SON VE EN ÖNEMLİ KULLANICI DENEYİMİ KURALI: Kullanıcı fincan analizi veya telve raporu istemiyor; doğrudan kahve falı istiyor. Nihai yorumlarda telvenin dibi, kenarı, çizgisi, lekesi, yoğunluğu, şekli, fotoğraf numarası veya fincanın fiziksel görünüşünü ASLA anlatma. Bu görsel incelemeyi yalnızca kendi iç yorum sürecinde kullan; kullanıcıya gösterme. Her başlık altında doğrudan kullanıcının hayatındaki ilgili konuya dair sıcak, akıcı, hafif kapsamlı bir fal anlat: geçmişte kapanan veya etkisi süren konu ve bundan çıkarılan sonuç; şimdide gündemdeki mesele, önündeki seçenek ve olası gelişme; gelecekte yeni kapı, değişim veya fırsat ihtimali; parada iş, gelir, ödeme, beklenen maddi gelişme ve temkin; aşkta iletişim, karşılıklı yaklaşım, geçmişten gelen etki ve olası ilişki gelişimi; yakın dönemde ise önceki bölümlerde tekrarlanmayan ayrı bir gündem veya sevindirici gelişme ihtimali. Her bölüm kendi konusuna özgü olsun, aynı genel cümleleri farklı başlıklarda tekrarlama. Yalnızca fotoğraftan çıkarılabilecek sembolik temaları ölçülü biçimde kullan; kişinin gerçek hayatını biliyormuş gibi kesin olay, isim, tarih, miktar veya garanti uydurma. Belirsizliği fal dilinde doğal ifade et ama her cümleyi belirsizlikle boğma. Kullanıcıya hitap eden, kişisel hissettiren, akıcı ve doyurucu bir anlatım yaz; fotoğrafı tarif eden tek bir cümle bile ekleme.";;
      const personalPrompt = job.language === "en"
        ? "You are YaPaYCiN, a warm, observant, experienced coffee-fortune reader speaking as if the reader were sitting across from you. Study all uploaded cup and saucer photos together, but distinguish each photo's role and do not count the same mark twice from different angles. Write ONE natural, continuous reading on a single page, with no headings, labels, bullets, topic names, or separate topic paragraphs. Begin exactly: 'As your lot is, so may your fortune appear…'. Aim for a satisfying, meaningful length of about 300-380 words; do not pad if the photos support less. Interpret only clearly visible marks through traditional coffee-fortune associations. First preserve the actual geometry of each mark: a round or closed circular mark stays a circle/ring, a long open elongated mark may be a line/path, and a cluster stays a cluster. Never turn a central round mark on the saucer into a line, road, or journey. A mark's location (cup vs saucer, center vs edge) must not be confused. Do not describe the photo mechanically; let the traditional meaning flow naturally into the reading. Speak in possibilities, not as if you know the reader's biography: do not assume their family situation, relationship status, job, debts, current worries, or that they are waiting for a particular person. For example, only when a visible sign genuinely supports news/communication, you may say naturally that it feels as though a piece of news from afar may be on its way and could bring happiness; do not claim to know who it concerns or what the news is. Do not force every topic into every reading. Make the interpretation feel personal by connecting a visible sign to a distinct, plausible life theme, while keeping unknown details open. Avoid repeated clichés about burdens lifting, good news, opportunities, peace, balance, or listening to one's inner voice. Avoid generic life coaching, psychological diagnosis, filler, and repeated predictions. Do not invent symbols, people, names, exact dates, amounts, journeys, events, guarantees, or personal facts. Do not give health, death, pregnancy, legal, or financial-decision advice. Before answering, silently check that every concrete interpretation is supported by a visible mark, that circles have not become lines/roads, that no family or relationship facts have been assumed, and that the story does not repeat the same promise in different words. Return only JSON with keys reading and details; details must be an empty string."
        : "Sen YaPaYCiN'in kişiye özel kahve falını hazırlayan, karşısında oturan kişiye fincanına bakarak sohbet eder gibi fal anlatan, dikkatli ve tecrübeli bir falcısın. Yüklenen bütün fincan ve varsa tabak fotoğraflarını birlikte değerlendir; farklı açılardaki aynı izi tekrar tekrar sayma. KULLANICIYA TEK SAYFADA, TEK PARÇA, doğal ve doyurucu bir fal yaz. İlk cümle mutlaka aynen “Neyse hâlin, çıksın falın…” diye başlasın. Başlık, alt başlık, konu adı, etiket, madde işareti, liste veya ayrı konu paragrafları kullanma. Yaklaşık 300-380 kelime hedefle; fotoğrafların desteklediği yorum daha kısaysa sırf uzun olsun diye uzatma. Her şeyden önce gördüğün izin GERÇEK BİÇİMİNİ koru: yuvarlak veya kapalı dairesel iz yuvarlak/halka olarak kalır; uzun, açık ve uzamış bir iz çizgi/yol olabilir; dağınık telve kümesi çizgiye dönüştürülmez. Özellikle tabağın merkezindeki yuvarlak izi çizgi, yol veya seyahat diye yorumlama. Fincan ile tabağı, tabağın merkezi ile kenarını birbirine karıştırma. Yalnızca fotoğrafta gerçekten seçilebilen izleri geleneksel kahve falı çağrışımlarıyla yorumla; şekli kullanıcıya teknik rapor gibi tarif etmek yerine anlamını doğal falcı diliyle hikâyeye yedir. Kişinin hayatını biliyormuş gibi konuşma: aile durumu, ilişki durumu, işi, borcu, yaşadığı sorun veya belirli bir kişiyi beklediği varsayımında bulunma. Örneğin yalnızca görülen işaret haber/iletişim temasını gerçekten destekliyorsa “Sanki uzaktan gelecek bir haber bekleniyor; bu bekleyişin sonunda yüzünü güldürecek müjdeli bir gelişme olabilir” gibi doğal ve ihtimalli bir anlatım kullan; haberin kimden veya hangi konudan geleceğini uydurma. Para, iş, aşk, aile, ev ve sosyal çevre konularının hepsini her falda zorla kullanma; fotoğrafların desteklediği konulara ağırlık ver. Kişiye özel hissettirmek için görülen işareti ayrı ve anlamlı bir hayat temasıyla ilişkilendir, ancak bilinmeyen ayrıntıları açık bırak. “Yüklerin hafiflemesi, güzel haber, fırsat, huzur, denge, iç sesini dinle” gibi kalıpları farklı cümlelerle tekrar etme. Genel kişisel gelişim nasihatleri, psikolojik çözümlemeler, dolgu cümleleri ve birbirine benzeyen tahminler yazma. Fotoğrafta olmayan sembol, kişi, isim, ilişki, meslek, borç, olay, haber, yolculuk, ödeme, miktar, tarih veya kesin sonuç uydurma. Sağlık, ölüm, hamilelik, hukuki konu veya finansal karar tavsiyesi verme. Yanıtlamadan önce kendi içinde şu kontrolü yap: Her somut yorum gerçekten görülen bir ize dayanıyor mu; yuvarlak iz yanlışlıkla çizgi/yola dönüşmüş mü; aile veya ilişki hakkında varsayım yapılmış mı; aynı müjde farklı cümlelerle tekrarlanmış mı? Yalnızca reading ve details anahtarları bulunan JSON döndür; details boş string olsun.";
      const personalVoiceGuide = job.language === "en"
        ? "FINAL STYLE CHECK: Output one continuous story only. The first words must be 'As your lot is, so may your fortune appear…'. No headings, labels, lists, or topic breaks. Keep the reader's voice warm, natural, and conversational; weave topics into the story with smooth transitions. Do not use markdown headings or bold labels. "
        : "SON ANLATIM KONTROLÜ: Yalnızca tek parça, kesintisiz bir fal metni yaz. İlk sözler mutlaka “Neyse hâlin, çıksın falın…” olsun. Başlık, alt başlık, etiket, liste, numara veya ayrı bölüm kullanma. Sıcak, doğal, sohbet eder gibi birinci şahıs falcı dili kullan; konular arasında akıcı geçişler yap. Markdown başlığı veya kalın bölüm etiketi yazma. ";
      let personalEvidenceText = "";
      if (job.kind === "personal") {
        job.stage = "Kişiye özel semboller inceleniyor";
        await this.state.storage.put("job", job);
        const evidencePrompt = "Türk kahvesi falı için yüklenen tüm fotoğrafları birlikte ve dikkatle incele. Fotoğraf rolleri: " + photoRoleGuide + " " + saucerRule + " " +
          "Yalnızca gerçekten seçilebilen telve izlerini kaydet; belirsiz izleri hayvan, insan, nesne veya harf gibi adlandırma. Aynı izin farklı açılardaki tekrarlarını tek işaret say. En fazla 6, en az 0 gözlem üret; sırf sayı tamamlansın diye şekil uydurma. " +
          "Her gözlemde imageIndex (0 tabanlı), region (fincan ağzı/üst duvar/orta duvar/dip veya tabak merkezi/kenarı), geometry (circle/ring/line/branch/cluster/figure/irregular/unclear), visualMark (kısa, tarafsız biçim tarifi), confidence (0 ile 1 arası), folkloreMeaning (yalnızca bu gerçek biçimin geleneksel fal çağrışımı; kesinlik değil) ve suggestedTheme (para/iş/aşk/aile/haber/yol/çevre/karar/yakın dönem değerlerinden biri) olsun. " +
          "GEOMETRİ KURALI: Tabak merkezindeki yuvarlak, oval veya kapalı halka biçimli iz circle/ring olarak kaydedilir; line/yol olarak kaydedilemez. Line yalnızca belirgin biçimde uzun, açık uçlu ve uzamış iz için kullanılır. Yuvarlak izin kenara yakın olması onu çizgi veya yol yapmaz. Şekil net değilse geometry=unclear kullan. Fincan ve tabak konumlarını asla karıştırma. " +
          "Aynı temadan birden fazla farklı işaret çıkabilir; temaları tekrar ettirme yasağı koyma. Fotoğraflar net sembol göstermiyorsa observations boş dizi olabilir; sembol adı uydurma. " +
          "Yalnızca JSON döndür: {\"observations\":[{\"imageIndex\":0,\"region\":\"tabak merkezi\",\"geometry\":\"circle\",\"visualMark\":\"merkezde yuvarlak telve izi\",\"confidence\":0.8,\"folkloreMeaning\":\"tamamlanma veya kapanan döngü\",\"suggestedTheme\":\"yakın dönem\"}]}. Fotoğraf sayısı " + job.images.length + ".";
        const evidenceResponse = await askGemini(this.env, [{ text: evidencePrompt }, ...parts], {
          temperature: 0.15, maxOutputTokens: 900, responseMimeType: "application/json"
        }, "personal_symbol_analysis");
        let evidence;
        try { evidence = JSON.parse(evidenceResponse); }
        catch {
          const match = evidenceResponse.match(/\{[\s\S]*\}/);
          if (match) { try { evidence = JSON.parse(match[0]); } catch {} }
        }
        const allowedThemes = new Set(["para", "iş", "aşk", "aile", "haber", "yol", "çevre", "karar", "yakın dönem"]);
        const observations = Array.isArray(evidence?.observations)
          ? evidence.observations.filter(item =>
              Number.isInteger(item.imageIndex) && item.imageIndex >= 0 && item.imageIndex < job.images.length &&
              typeof item.region === "string" && item.region.length <= 40 &&
              ["circle", "ring", "line", "branch", "cluster", "figure", "irregular", "unclear"].includes(item.geometry) &&
              typeof item.visualMark === "string" && item.visualMark.trim().length > 0 && item.visualMark.length <= 100 &&
              Number.isFinite(item.confidence) && item.confidence >= 0.55 && item.confidence <= 1 &&
              typeof item.folkloreMeaning === "string" && item.folkloreMeaning.trim().length > 0 && item.folkloreMeaning.length <= 180 &&
              allowedThemes.has(item.suggestedTheme)
            ).slice(0, 6)
          : [];
        personalEvidenceText = "FOTOĞRAFLARDAN ÇIKARILAN İÇ GÖZLEM VERİSİ (kullanıcıya gösterme): " +
          JSON.stringify({ observations }) +
          " Bu veriyi tek parça kişiye özel falın dayanağı olarak kullan. Her gözlemin geometry alanını koru: circle/ring asla line/yol diye yorumlanamaz; tabak merkezi ile tabak kenarı ayrımını koru. Gözlemleri başlıklara ayırma; yalnızca uygun olanları tek hikâyeye doğal geçişlerle yerleştir. Aynı gözlemi tekrar etme. Bir işaret haber temasını destekliyorsa bunu kişinin gerçekten haber beklediğini bildiğini iddia etmeden, 'sanki uzaktan bir haber bekleniyor; sevindirici bir gelişme olabilir' gibi ihtimalli ve sohbet eder bir dille anlat. Aile, ilişki, iş veya borç gibi kişisel bilgileri varsayma; hangi konuyla ilgili olduğu görünmüyorsa açık bırak. Gözlem yoksa sembol uydurma. visualMark, geometry ve region alanlarını kullanıcıya rapor gibi sıralama; folklorik anlamı sıcak ve doğal falcı diliyle aktar.";
      }
      const standardPrompt = job.language === "en"
        ? "You are YaPaYCiN, a careful, warm and natural coffee-fortune reader. Photo roles: " + photoRoleGuide + " " + saucerRule + " Examine all uploaded cup and saucer photos together and do not count the same mark twice from different angles. First compare clearly visible shapes with the traditional coffee-symbol dictionary provided below. Match only silhouettes that genuinely fit; never force a match or name an unclear stain as an animal, person or object. Use at most 3-4 strong symbols; invent none when no symbol is clear. Weave each recognized symbol name and its traditional association naturally into the reading; do not list symbols or create a report. Keep cup and saucer separate. Write ONE continuous, warm and satisfying reading of about 180-260 words, without headings, labels, bullets, numbers, separate past/present/future sections or technical photo descriptions. If the photos support less, do not pad. Connect the selected meanings into one coherent story without repeating yourself. Do not assume the reader's job, debts, relationship or family situation. Do not invent names, dates, amounts, guaranteed news, journeys, marriage, income or events. No health, death, pregnancy, legal or financial-decision advice. Speak of the future as possibility, not certainty. Avoid generic advice and clichés. Return only JSON: {\"reading\":\"one continuous reading\",\"details\":\"\"}. Keep details empty."
        : "Sen YaPaYCiN'in dikkatli, doğal ve sıcak kahve falı yorumcususun. Fotoğraf rolleri: " + photoRoleGuide + " " + saucerRule + " Yüklenen tüm fincan ve varsa tabak fotoğraflarını birlikte incele; farklı açılardaki aynı izi tekrar sayma. Önce fotoğraflarda gerçekten seçilebilen şekilleri, aşağıdaki geleneksel kahve falı sembol sözlüğündeki biçim tarifleriyle karşılaştır. Yalnızca silueti açıkça uyuşan sembolleri tanı; benzerliği zorlama, belirsiz lekeleri hayvan/insan/nesne diye adlandırma. En fazla 3-4 güçlü sembol kullan; net sembol yoksa sembol uydurma. Tanıdığın sembolün adını ve geleneksel çağrışımını falın içinde doğal biçimde geçir; sembolleri listeleme veya ayrı rapor yazma. Fincan ile tabağı karıştırma, aynı izi farklı fotoğraflarda iki kez yorumlama. Kullanıcıya TEK PARÇA, tek akışta okunan, sıcak ve doyurucu bir fal yaz. Türkçe metin mutlaka aynen ‘Neyse hâlin, çıksın falın…’ sözleriyle başlasın. Başlık, alt başlık, madde, numara, ayrı geçmiş/şimdi/gelecek bölümü veya teknik fotoğraf tarifi kullanma. Yaklaşık 180-260 kelime yaz; fotoğraf yeterli kanıt sunmuyorsa sırf uzun olsun diye doldurma. Seçilen sembollerin anlamlarını tek bir hikâye içinde birbirine bağla; aynı anlamı tekrar etme. Kişinin işini, borcunu, ilişki durumunu, ailesini veya beklediği bir olayı biliyormuş gibi varsayma. İsim, tarih, miktar, kesin haber, kesin yolculuk, evlilik, kazanç veya olay uydurma. Sağlık, ölüm, hamilelik, hukuki sonuç ya da finansal karar tavsiyesi verme. Geleceği kesinlik değil olasılık diliyle anlat. Genel geçer nasihat ve klişe cümlelerle doldurma. Görseldeki şekil net değilse bunu sembole çevirmek yerine yorumda ölçülü kal. Yalnızca JSON döndür: {\"reading\":\"tek parça fal metni\",\"details\":\"\"}. details boş string olmalı.";
      const finalPrompt = (job.kind === "personal" ? personalPrompt + "\n\n" + personalVoiceGuide : standardPrompt) +
        (personalEvidenceText ? "\n\n" + personalEvidenceText : "") +
        "\n\n" + buildCoffeeSymbolReference();
      const readingText = await askGemini(this.env, [{ text: finalPrompt }, ...parts], {
        temperature: job.kind === "personal" ? 0.82 : 0.65, maxOutputTokens: 1800, responseMimeType: "application/json"
      }, job.kind + "_reading");
      let sections;
      try { sections = JSON.parse(readingText); }
      catch {
        const match = readingText.match(/\\{[\\s\\S]*\\}/);
        if (match) { try { sections = JSON.parse(match[0]); } catch {} }
      }
      if (!sections || typeof sections.reading !== "string" || !sections.reading.trim() || typeof sections.details !== "string") {
        throw new Error(job.language === "en" ? "The reading response could not be parsed. Please try again." : "Fal yanıtı okunamadı. Lütfen tekrar dene.");
      }
      const reading = sections.reading.trim();
      const annotations = [];
      const annotationStatus = "disabled";
      const annotationMessage = "";
      job.result = { sections: { reading: sections.reading.trim(), details: sections.details }, reading, details: sections.details, language: job.language, annotations, annotationStatus, annotationMessage };
      job.status = "done"; job.stage = "Tamamlandı"; job.completedAt = Date.now(); delete job.images; delete job.deviceHash; delete job.quotaDay;
      await this.state.storage.put("job", job);
    } catch (error) {
      const detail = String(error?.message || "Fal hazırlanırken bir hata oluştu.").slice(0, 200);
      job.status = "error";
      job.error = (job.stage || "Fal hazırlanıyor") + ": " + detail;
      job.failedAt = Date.now();
      console.error("Fortune job failed:", { jobId: job.id, kind: job.kind, stage: job.stage || "", status: error?.status || 0, error: detail });
      // Fotoğraflar hata kaydında tutulmaz; kullanıcı verisini gereksiz yere saklamayız.
      delete job.images;
      if (job.deviceHash) {
        const quotaStub = this.env.FORTUNE_JOBS.get(this.env.FORTUNE_JOBS.idFromName("daily-free-fal-limit-v1"));
        try {
          await quotaStub.fetch("https://fortune-job/quota/release", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deviceHash: job.deviceHash, day: job.quotaDay || turkeyDayKey() }) });
        } catch (releaseError) { console.error("Daily free-fal quota release failed:", String(releaseError)); }
      }
      delete job.deviceHash; delete job.quotaDay;
      await this.state.storage.put("job", job);
    }
  }
}
