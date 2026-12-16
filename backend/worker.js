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
function imageParts(images) {
  return images.map(image => ({ inline_data: { mime_type: image.mimeType, data: image.data } }));
}
async function askGemini(env, parts, generationConfig = {}) {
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

    if (url.pathname === "/translate" && request.method === "POST") {
      if (origin && origin !== ALLOWED_ORIGIN) return reply({ error: "Bu kaynaktan erişime izin verilmiyor." }, 403, origin);
      if (!env.GEMINI_API_KEY) return reply({ error: "Çeviri servisi henüz yapılandırılmadı." }, 503, origin);
      let body;
      try { body = await request.json(); } catch { return reply({ error: "Çeviri isteği okunamadı." }, 400, origin); }
      const source = body.sourceLanguage === "en" ? "English" : "Turkish";
      const target = body.targetLanguage === "en" ? "English" : "Turkish";
      const sections = body.sections;
      if (!sections || typeof sections !== "object" || Object.keys(sections).length > 12 ||
          Object.values(sections).some(value => typeof value !== "string" || value.length > 5000)) {
        return reply({ error: "Çevrilecek fal metni uygun değil." }, 400, origin);
      }
      try {
        const prompt = "Translate the following coffee fortune reading from " + source + " into " + target + ". Preserve the exact JSON keys and meaning. Translate every sentence and heading; do not leave words in the source language. Keep it warm, natural, concise and faithful. Do not add predictions or new details. Return only valid JSON with the same keys and string values.\\n" + JSON.stringify(sections);
        const translatedText = await askGemini(env, [{ text: prompt }], { temperature: 0.1, maxOutputTokens: 1800, responseMimeType: "application/json" });
        let translated;
        try { translated = JSON.parse(translatedText); } catch { const match = translatedText.match(/\\{[\\s\\S]*\\}/); if (match) { try { translated = JSON.parse(match[0]); } catch {} } }
        if (!translated || Object.keys(sections).some(key => typeof translated[key] !== "string" || !translated[key].trim())) return reply({ error: "Fal çevirisi tamamlanamadı. Tekrar deneyebilirsin." }, 502, origin);
        return reply({ sections: translated }, 200, origin);
      } catch (error) { return reply({ error: error.message || "Fal çevrilemedi." }, error.status || 502, origin); }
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
      const id = crypto.randomUUID();
      const token = crypto.randomUUID() + crypto.randomUUID();
      const stub = env.FORTUNE_JOBS.get(env.FORTUNE_JOBS.idFromName(id));
      const created = await stub.fetch("https://fortune-job/create", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, token, images: body.images, kind: isPersonal ? "personal" : "standard", language: body.language === "en" ? "en" : "tr" })
      });
      if (!created.ok) return reply({ error: "Fal işlemi başlatılamadı. Lütfen tekrar dene." }, 503, origin);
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
    if (url.pathname === "/create" && request.method === "POST") {
      if (await this.state.storage.get("job")) return new Response("exists", { status: 409 });
      const job = await request.json();
      await this.state.storage.put("job", { id: job.id, token: job.token, status: "queued", images: job.images, kind: job.kind === "personal" ? "personal" : "standard", language: job.language === "en" ? "en" : "tr", createdAt: Date.now() });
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
      });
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
        ? "You are YaPaYCiN, a warm and thoughtful Turkish coffee fortune reader. Study all uploaded cup and saucer photos together as one reading. First verify that the photos are genuinely related to Turkish coffee; reject unrelated images. Never describe grounds, lines, stains, shapes, photo numbers, or cup appearance to the user. Write a detailed, personal-feeling reading in six distinct sections: past, present, future, money and work, love and relationships, and near future. Each section must focus on its own topic and avoid repeating ideas. Be warm, fluent, and substantial, around 400-500 words total, with 4-6 meaningful sentences per section. Do not invent biography, names, exact dates, amounts, guarantees, or definite events. Do not give health, death, pregnancy, legal, or financial-decision advice. Return only JSON with keys past,present,future,money,love,nearFuture,details; details must be an empty string."
        : "Sen YaPaYCiN adlı Türk kahvesi falı uygulamasının kişiye özel, dikkatli ve yaratıcı yorumcususun. Yüklenen tüm fincan ve varsa tabak fotoğraflarını aynı kahve içiminin parçaları olarak birlikte incele; ilgisiz görselleri kabul etme. Fotoğraflardan elde ettiğin sembolik ipuçlarını yalnızca kendi yorum sürecinde kullan; kullanıcıya telve, çizgi, leke, şekil, fotoğraf numarası veya fincanın fiziksel görünüşünü ASLA anlatma. Doğrudan kullanıcıya seslenen, sıcak, doğal ve gerçekten farklı hissettiren altı bölüm yaz: Geçmiş, Şimdi, Gelecek, Para ve İş, Aşk ve İlişkiler, Yakın Dönem. EN ÖNEMLİ KURAL: Her falı sıfırdan kur; hazır fal metni, ezber giriş, ezber kapanış veya önceki bir bölümün başka kelimelerle tekrarı kullanma. Özellikle şu klişeleri otomatik üretme: geçmişte çok yorulmak/sorumluluk taşımak/kırgınlık biriktirmek; şimdi kararsız olmak/taşların yerine oturmasını beklemek/kendine zaman ayırmak; gelecekte güzel haber/yeni kapı/fırsat/ferahlama; parada toplu para/rahatlama/beklenmedik masraf; aşkta yalnızlara yeni tanışma ve ilişkisi olanlara bağların güçlenmesi; yakında dosttan sürpriz veya sevindirici haber. Bu temaları ancak fotoğrafların özgün sembolik çağrışımı gerçekten destekliyorsa ve her seferinde farklı, ölçülü bir yorumla kullan. Her bölüme ayrı bir bakış açısı ver: Geçmişte belirli bir alışkanlığın, kararın veya deneyimin bugüne bıraktığı iz; Şimdi bölümünde şu an değerlendirilebilecek somut bir konu veya iki seçenek arasındaki gerilim; Gelecekte henüz kesinleşmemiş bir yön değişikliği veya gelişme ihtimali; Para ve İş bölümünde kaynakları, emeği, iş düzenini veya maddi öncelikleri ilgilendiren özgün bir tema; Aşk bölümünde iletişim, güven, yakınlık, sınırlar veya karşılıklı beklentilerden fotoğrafların çağrıştırdığı bir tanesi; Yakın Dönem bölümünde önceki beş bölümde hiç kullanılmamış küçük ama belirgin ayrı bir tema. Aynı ana fikri iki bölümde kullanma. Her bölümde farklı fiiller, farklı cümle yapıları ve farklı duygusal ton kullan; altı paragrafı aynı 'seni bekleyen...' kalıbıyla başlatma veya bitirme. Kullanıcının yalnız, ilişkisi olan, borçlu, iş arayan, kırgın ya da belirli bir olay yaşamış olduğunu varsayma; bu durumları iki seçenekli klişe kalıplarla da otomatik varsayma. Fotoğrafların desteklemediği biyografi, kişi, olay, haber, yolculuk, miktar, tarih veya garanti uydurma. Belirsizliği doğal fal diliyle ifade et; her cümleyi 'olabilir' diye zayıflatma ama kesin kehanet de verme. Sırf uzunluk için aynı fikri genişletme. Toplam 400-500 kelimeyi hedefle; altı bölümün her biri 4-6 anlamlı ve birbirini tamamlayan cümle içersin. Sağlık, ölüm, hamilelik, hukuki konu veya finansal karar tavsiyesi verme. Yalnızca JSON döndür: past,present,future,money,love,nearFuture,details anahtarları bulunsun; details boş string olsun.";
      const personalVoiceGuide = job.language === "en"
        ? "VOICE AND EXPERIENCE: Write as if a real, experienced coffee-fortune reader is sitting across from the user, looking into their cup and speaking naturally and warmly. This must sound like an actual coffee fortune reading, not a self-help article, psychological analysis, formal report, or generic AI text. Use natural first-person reader phrases occasionally, such as 'Looking at your cup...', 'What catches my eye in your reading...', 'I would read this sign as...', and refer naturally to 'your reading' or 'your cup'. Do not force these phrases into every paragraph. Speak directly to the user in conversational, flowing language. Let the traditional symbolic meaning lead into a personal-feeling interpretation, while keeping it grounded in the private observations. Avoid abstract filler such as inner balance, priorities, patience, and new perspectives unless a specific observed symbol genuinely supports it. Vary openings and sentence rhythms across all six sections. Never claim to be human; simply use the natural voice of a skilled reader. "
        : "ANLATIM VE FALCI DİLİ – ÇOK ÖNEMLİ: Bu metni, karşısında oturan kişinin fincanına gerçekten bakıp onunla sohbet eden tecrübeli ve samimi bir kahve falcısı anlatıyormuş gibi yaz. Bir kişisel gelişim yazısı, psikolojik analiz, resmî rapor veya yapay zekâ metni gibi konuşma. Doğal yerlerde birinci tekil şahıs kullan: 'Fincanına baktığımda...', 'Falında ilk dikkatimi çeken...', 'Ben bu işareti ... diye yorumluyorum', 'Burada ... hissi veren bir sembol var' gibi ifadelerden yararlan; ama bunları her paragrafta zorla tekrarlama. Gerekli yerlerde özellikle 'falında', 'fincanında', 'bu falda' kelimelerini doğal biçimde geçir. Okuyucuya doğrudan seslen; sıcak, akıcı, sohbet eder gibi anlat. Sembolün geleneksel fal anlamını kişinin ilgili hayat konusuna bağla; sembolü yalnızca süs olarak anıp ardından genel öğüt verme. 'İçsel duruş', 'dengeyi bulma', 'önceliklerini gözden geçirme', 'sezgilerinle mantığın arasında köprü', 'yeni bakış açısı' gibi soyut ve robotik ifadeleri otomatik kullanma. Altı bölümün girişleri ve cümle ritimleri birbirinden farklı olsun; hepsi aynı kalıpla başlamasın. 'Sanki', 'burada', 'falında' gibi ifadeleri de aşırı tekrarlama. Gerçek bir falcı sıcaklığı ver ama kullanıcıyı tanıyormuş veya kesin olayları biliyormuş gibi davranma; sembollerin çağrıştırdığı ihtimalleri doğal fal diliyle anlat. Fotoğrafın kendisini tarif etme; görülen işaretin falda neye yorulduğunu anlat. ";
      let personalEvidenceText = "";
      if (job.kind === "personal") {
        job.stage = "Kişiye özel semboller inceleniyor";
        await this.state.storage.put("job", job);
        const evidencePrompt = "Türk kahvesi falı için yüklenen tüm fotoğrafları birlikte ve dikkatle incele. Fotoğraf rolleri: " + photoRoleGuide + " " + saucerRule + " " +
          "Yalnızca gerçekten seçilebilen telve biçimlerini kaydet; belirsiz izleri hayvan, insan, nesne veya harf gibi adlandırma. Aynı izin farklı açılardaki tekrarlarını tek işaret say. En fazla 6, en az 0 gözlem üret; sırf sayı tamamlansın diye şekil uydurma. " +
          "Her gözlemde imageIndex (0 tabanlı), region (ağız/üst duvar/orta duvar/dip veya tabak merkezi/kenarı), visualMark (kısa ve tarafsız biçim tarifi), confidence (0 ile 1 arası), folkloreMeaning (bu biçimin geleneksel fal çağrışımı; kesinlik değil) ve suggestedTheme (geçmiş/şimdi/gelecek/para-iş/aşk/yakın dönem alanlarından yalnızca biri) olsun. " +
          "Aynı suggestedTheme değerini iki gözleme verme. Fotoğraflar net sembol göstermiyorsa observations boş dizi olabilir; o durumda yalnızca gerçekten görülen yoğunluk, dağılma veya yön gibi genel özellikleri not et, sembol adı uydurma. " +
          "Yalnızca JSON döndür: {\"observations\":[{\"imageIndex\":0,\"region\":\"orta duvar\",\"visualMark\":\"...\",\"confidence\":0.8,\"folkloreMeaning\":\"...\",\"suggestedTheme\":\"şimdi\"}]}. Fotoğraf sayısı " + job.images.length + ".";
        const evidenceResponse = await askGemini(this.env, [{ text: evidencePrompt }, ...parts], {
          temperature: 0.15, maxOutputTokens: 900, responseMimeType: "application/json"
        });
        let evidence;
        try { evidence = JSON.parse(evidenceResponse); }
        catch {
          const match = evidenceResponse.match(/\{[\s\S]*\}/);
          if (match) { try { evidence = JSON.parse(match[0]); } catch {} }
        }
        const allowedThemes = new Set(["geçmiş", "şimdi", "gelecek", "para-iş", "aşk", "yakın dönem"]);
        const observations = Array.isArray(evidence?.observations)
          ? evidence.observations.filter(item =>
              Number.isInteger(item.imageIndex) && item.imageIndex >= 0 && item.imageIndex < job.images.length &&
              typeof item.region === "string" && item.region.length <= 40 &&
              typeof item.visualMark === "string" && item.visualMark.trim().length > 0 && item.visualMark.length <= 100 &&
              Number.isFinite(item.confidence) && item.confidence >= 0.55 && item.confidence <= 1 &&
              typeof item.folkloreMeaning === "string" && item.folkloreMeaning.trim().length > 0 && item.folkloreMeaning.length <= 180 &&
              allowedThemes.has(item.suggestedTheme)
            ).slice(0, 6)
          : [];
        personalEvidenceText = "FOTOĞRAFLARDAN ÇIKARILAN İÇ GÖZLEM VERİSİ (kullanıcıya gösterme): " +
          JSON.stringify({ observations }) +
          " Bu veriyi kişiye özel falın dayanağı olarak kullan. Her bölüm yalnızca kendi suggestedTheme alanına atanmış gözlem varsa onu kullanabilir; aynı gözlemi başka bölüme taşıma. Gözlem yoksa sembol uydurma; o bölümde kesin kişisel olay iddiası yerine kısa, özgün ve ihtiyatlı bir geleneksel fal yorumu yap. visualMark ve region ifadelerini nihai falda aynen tekrar etme; folklorik anlamı doğal, sıcak ve doğrudan kullanıcıya seslenen bir yorumla aktar. Altı bölümün her birinde farklı ana fikir bulunmalı.";
      }
      const finalPrompt = (job.kind === "personal" ? personalPrompt + "\n\n" + personalVoiceGuide : prompt) +
        (personalEvidenceText ? "\n\n" + personalEvidenceText : "") +
        "\n\n" + buildCoffeeSymbolReference();
      const readingText = await askGemini(this.env, [{ text: finalPrompt }, ...parts], {
        temperature: job.kind === "personal" ? 0.82 : 0.65, maxOutputTokens: 1800, responseMimeType: "application/json"
      });
      let sections;
      try { sections = JSON.parse(readingText); }
      catch {
        const match = readingText.match(/\\{[\\s\\S]*\\}/);
        if (match) { try { sections = JSON.parse(match[0]); } catch {} }
      }
      if (!sections || !["past", "present", "future", "money", "love", "nearFuture"].every(key => typeof sections[key] === "string" && sections[key].trim()) || typeof sections.details !== "string") {
        throw new Error(job.language === "en" ? "The reading response could not be parsed. Please try again." : "Fal yanıtı okunamadı. Lütfen tekrar dene.");
      }
      const reading = (job.language === "en" ? "PAST\\n" + sections.past + "\\n\\nPRESENT\\n" + sections.present + "\\n\\nFUTURE\\n" + sections.future + "\\n\\nMONEY READING\\n" + sections.money + "\\n\\nLOVE & RELATIONSHIPS\\n" + sections.love + "\\n\\nNEAR FUTURE\\n" + sections.nearFuture : "GEÇMİŞ\\n" + sections.past + "\\n\\nŞİMDİ\\n" + sections.present + "\\n\\nGELECEK\\n" + sections.future + "\\n\\nPARA FALI\\n" + sections.money + "\\n\\nAŞK VE İLİŞKİLER\\n" + sections.love + "\\n\\nYAKIN DÖNEM\\n" + sections.nearFuture);
      let annotations = [];
      let annotationStatus = "empty";
      let annotationMessage = "Bu falda işaretlenecek kadar belirgin telve izi bulunamadı.";
      try {
        const markPrompt = "Türk kahvesi fincanı ve varsa fincan tabağı fotoğraflarındaki belirgin telve izlerini işaretle. Gerçekten görülen telve kümeleri, çizgiler, dallanan izler ve halkaları seç; olmayan şekil uydurma. Her fotoğraf için en fazla 2, toplamda en fazla 8 işaret ver. x,y koordinatları 0-1000 aralığında; imageIndex sıfır tabanlı fotoğraf sırasıdır. label kısa Türkçe isim, description konum ve görünüşü anlatan ihtiyatlı bir cümle olsun. Yalnızca JSON nesnesi döndür; nesnede annotations dizisi ve her elemanda imageIndex, x, y, label, description alanları bulunsun. Fotoğraf sayısı " + job.images.length + ".";
        const markText = await askGemini(this.env, [{ text: markPrompt }, ...parts], { temperature: 0, maxOutputTokens: 700, responseMimeType: "application/json" });
        let parsed;
        try { parsed = JSON.parse(markText); } catch { parsed = null; }
        if (Array.isArray(parsed?.annotations)) {
          annotations = parsed.annotations.filter(mark => Number.isInteger(mark.imageIndex) && mark.imageIndex >= 0 && mark.imageIndex < job.images.length && Number.isFinite(mark.x) && mark.x >= 0 && mark.x <= 1000 && Number.isFinite(mark.y) && mark.y >= 0 && mark.y <= 1000 && typeof mark.label === "string" && mark.label.length > 0 && mark.label.length <= 45 && typeof mark.description === "string" && mark.description.length > 0 && mark.description.length <= 180).slice(0, 8);
          if (annotations.length) { annotationStatus = "ok"; annotationMessage = ""; }
        } else { annotationStatus = "invalid_response"; }
      } catch (error) { annotationStatus = "error"; annotationMessage = String(error?.message || "Telve işaretleme hatası").slice(0, 180); }
      job.result = { sections, reading, details: sections.details, language: job.language, annotations, annotationStatus, annotationMessage };
      job.status = "done"; job.stage = "Tamamlandı"; job.completedAt = Date.now(); delete job.images;
      await this.state.storage.put("job", job);
    } catch (error) {
      const detail = String(error?.message || "Fal hazırlanırken bir hata oluştu.").slice(0, 200);
      job.status = "error";
      job.error = (job.stage || "Fal hazırlanıyor") + ": " + detail;
      job.failedAt = Date.now();
      console.error("Fortune job failed:", { jobId: job.id, kind: job.kind, stage: job.stage || "", status: error?.status || 0, error: detail });
      // Fotoğraflar hata kaydında tutulmaz; kullanıcı verisini gereksiz yere saklamayız.
      delete job.images;
      await this.state.storage.put("job", job);
    }
  }
}
