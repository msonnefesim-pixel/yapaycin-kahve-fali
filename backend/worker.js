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

function buildFortunePrompt({ kind, language, roles, marks = [] }) {
  const personal = kind === "personal";
  const english = language === "en";
  const roleGuide = roles.map((role, index) =>
    "Photo " + (index + 1) + ": " + (role === "cup" ? "cup only" : "coffee saucer only")
  ).join("; ");
  const evidence = marks.length
    ? JSON.stringify(marks.map(mark => ({
        photo: mark.imageIndex + 1,
        region: mark.region,
        visibleForm: mark.shape,
        confidence: mark.confidence
      })))
    : "No clearly identifiable symbol passed the visual evidence check.";
  const sections = personal
    ? ["past", "present", "future", "money", "love", "nearFuture"]
    : ["past", "present", "future", "money", "love", "nearFuture"];
  const sectionRules = english
    ? "Write six distinct sections. Past: a theme genuinely associated with a distinct mark, framed as a past influence, not invented biography. Present: a different mark and a current practical theme; do not assume indecision or two choices. Future: a third unused mark and a cautious possible direction, not an automatic opportunity or good-news prediction. Money: only a mark with a plausible traditional work/value association; never promise income or give financial advice. Love: only a distinct mark with a plausible relationship association; do not assume the user's relationship status. Near future: a separate unused mark and a small, specific symbolic theme. Never reuse one mark or one central idea in multiple sections. If there are too few clear marks, keep the unsupported section brief and honestly say that this topic is not clearly indicated; do not fill it with generic advice."
    : "Altı bölüm birbirinden gerçekten farklı olsun. Geçmiş: yalnızca ayrı bir işaretin geleneksel çağrışımından hareketle geçmişe dönük bir tema kur; kişinin biyografisini uydurma. Şimdi: başka bir işareti ve bugüne ait somut bir temayı kullan; kullanıcının kararsız olduğunu veya iki seçenek arasında kaldığını varsayma. Gelecek: üçüncü ve daha önce kullanılmamış bir işaretten ihtiyatlı bir olasılık çıkar; otomatik fırsat veya güzel haber yazma. Para: yalnızca iş/değer/kaynak çağrışımı makul olan ayrı bir işareti kullan; gelir garantisi veya finansal tavsiye verme. Aşk: ilişki çağrışımı olan ayrı bir işareti kullan; kullanıcının yalnız ya da ilişkisi olduğunu varsayma. Yakın Dönem: önceki bölümlerde kullanılmamış ayrı bir işaretten küçük ve farklı bir tema çıkar. Aynı işareti veya ana fikri iki bölümde kullanma. Net işaret sayısı yetmiyorsa dayanağı olmayan bölümü kısa tut ve o konuda belirgin bir işaret seçilemediğini doğal biçimde söyle; genel öğütlerle boşluk doldurma.";
  const styleRules = english
    ? "Use warm, natural fortune-telling language, but make every interpretation traceable to the supplied visual evidence. Do not describe grounds, stains, lines, cup positions, photo numbers, or image appearance to the user. The evidence is internal only. Do not use boilerplate such as carrying burdens, protecting balance, waiting patiently, new doors, small opportunities, good news, financial relief, or stronger communication unless a specific supplied mark supports that exact theme. Vary sentence openings and emotional tone. Do not repeat the same advice in different words. Never invent people, events, messages, travel, amounts, dates, guarantees, or personal history. Do not make health, death, pregnancy, legal, or financial-decision predictions."
    : "Sıcak, doğal fal dili kullan; ancak her yorumun dayanağı aşağıdaki görsel kanıtlardan biri olmalı. Telveyi, lekeleri, çizgileri, fincan konumunu, fotoğraf numarasını veya görselin fiziksel tarifini kullanıcıya anlatma; kanıt listesi yalnızca iç yorum içindir. Belirli bir işaret o anlamı desteklemiyorsa 'yük taşıdın', 'dengeni koru', 'sabırla bekle', 'yeni kapı', 'küçük fırsat', 'güzel haber', 'maddi rahatlama' veya 'iletişim güçlenecek' gibi hazır kalıpları kullanma. Cümle başlangıçlarını ve duygusal tonu çeşitlendir. Aynı tavsiyeyi farklı kelimelerle tekrarlama. Kişi, olay, mesaj, yolculuk, miktar, tarih, garanti veya kişisel geçmiş uydurma. Sağlık, ölüm, hamilelik, hukuki sonuç veya finansal karar tahmini yapma.";
  const lengthRules = english
    ? (personal ? "Aim for 350-430 words total, with 3-5 meaningful sentences per section. Never add filler to reach the length." : "Aim for 170-230 words total, with 2-3 meaningful sentences per section.")
    : (personal ? "Toplam 350-430 kelime hedefle; her bölüm 3-5 anlamlı cümle içersin. Uzunluğa ulaşmak için dolgu yazma." : "Toplam 170-230 kelime hedefle; her bölüm 2-3 anlamlı cümle içersin.");
  const json = english
    ? 'Return only valid JSON: {"past":"...","present":"...","future":"...","money":"...","love":"...","nearFuture":"...","details":""}.'
    : 'Yalnızca geçerli JSON döndür: {"past":"...","present":"...","future":"...","money":"...","love":"...","nearFuture":"...","details":""}.';
  return [
    "You are YaPaYCiN, a careful Turkish coffee fortune interpreter.",
    "Reading type: " + (personal ? "personal, detailed" : "standard, concise") + ".",
    "Photo roles: " + roleGuide + ".",
    "Only use these visual marks that passed the image evidence check: " + evidence,
    "If the evidence list is empty, do not invent recognizable symbols. Do not pretend that every topic is clearly shown.",
    "The symbol dictionary below is a reference for possible folklore meanings, not a checklist. Never choose a symbol merely because it appears in the dictionary.",
    sectionRules,
    styleRules,
    lengthRules,
    json,
    english ? "Write every field in natural English." : "Tüm alanları doğal Türkçe yaz.",
    "The details field must be an empty string.",
    buildCoffeeSymbolReference()
  ].join("\n\n");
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
      const validationPrompt = "Fotoğrafları sırayla sınıflandır. Türk kahvesi fincanının içi/duvarlarında gerçek telve görünüyorsa cup; fincan tabağında kahve telvesi veya belirgin kahve kalıntısı görünüyorsa saucer; kahve falıyla ilgisiz görselse invalid yaz. Tabakta fincanın görünmesi gerekmez. Aynı fincanın birden fazla açıdan çekilmiş olması normaldir. En az bir fotoğraf cup olmalı; diğer fotoğraflar cup veya saucer olabilir. Boş/temiz tabak invalid. " +
        "Ayrıca yalnızca gerçekten net seçilebilen en fazla 4 telve işaretini çıkar. Belirsiz lekeyi kuş, kalp, insan, yol veya başka bir nesneye benzetme; şekil net değilse marks dizisine ekleme. Her işaret için imageIndex (0 tabanlı), region (rim, upperWall, middleWall, bottom, saucerCenter, saucerEdge), shape (kısa biçim tanımı) ve confidence (0 ile 1 arasında) ver. Aynı izin farklı fotoğraflardaki tekrarlarını tek işaret say. " +
        'Yalnızca JSON döndür: {"roles":["cup","cup","saucer"],"marks":[{"imageIndex":0,"region":"middleWall","shape":"forked line","confidence":0.82}]}. roles dizisi tam olarak ' + job.images.length + " elemanlı olsun ve fotoğraf sırasını korusun. İşaret seçilemiyorsa marks boş dizi olsun.";
      const validationText = await askGemini(this.env, [{ text: validationPrompt }, ...parts], {
        temperature: 0, maxOutputTokens: 450, responseMimeType: "application/json"
      });
      let validation;
      try { validation = JSON.parse(validationText); }
      catch { const match = validationText.match(/\\{[\\s\\S]*\\}/); if (match) validation = JSON.parse(match[0]); }
      if (!Array.isArray(validation?.roles) || validation.roles.length !== job.images.length ||
          validation.roles.some(role => !["cup", "saucer"].includes(role)) ||
          !validation.roles.includes("cup")) {
        throw new Error("Fotoğraflar doğrulanamadı. En az bir net, telveli fincan fotoğrafı gerekli; telveli tabak fotoğrafı da fincanla birlikte yorumlanır. Lütfen fotoğrafları yeniden seç.");
      }
      const visibleMarks = Array.isArray(validation.marks)
        ? validation.marks.filter(mark =>
            Number.isInteger(mark.imageIndex) && mark.imageIndex >= 0 && mark.imageIndex < job.images.length &&
            ["rim", "upperWall", "middleWall", "bottom", "saucerCenter", "saucerEdge"].includes(mark.region) &&
            typeof mark.shape === "string" && mark.shape.trim().length > 0 && mark.shape.length <= 60 &&
            Number.isFinite(mark.confidence) && mark.confidence >= 0.65 && mark.confidence <= 1
          ).slice(0, 4)
        : [];
      job.stage = "Fal yorumu hazırlanıyor"; await this.state.storage.put("job", job);
      const photoRoleGuide = validation.roles.map((role, index) =>
        "Fotoğraf " + (index + 1) + ": " + (role === "cup" ? "YALNIZCA FİNCAN fotoğrafı; tabak değildir." : "TELVELİ FİNCAN TABAĞI fotoğrafı.")
      ).join(" ");
      const saucerRule = validation.roles.includes("saucer")
        ? "Tabak yorumu yalnızca yukarıda tabak olarak işaretlenen fotoğrafa dayanabilir. Fincan fotoğraflarından tabak şekli çıkarma."
        : "BU YÜKLEMEDE HİÇ TABAK FOTOĞRAFI YOK. Tabak, tabak telvesi, tabak halkası veya tabağa ait izlerden kesinlikle söz etme; fincan fotoğraflarını tabak gibi yorumlama. details bölümünde yalnızca 'Fincan gözlemi' başlığını kullan.";
      const finalPrompt = buildFortunePrompt({ kind: job.kind, language: job.language, roles: validation.roles, marks: visibleMarks });
      const readingText = await askGemini(this.env, [{ text: finalPrompt }, ...parts], {
        temperature: job.kind === "personal" ? 0.78 : 0.68, maxOutputTokens: job.kind === "personal" ? 2200 : 1500, responseMimeType: "application/json"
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
