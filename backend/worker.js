const ALLOWED_ORIGIN = "https://msonnefesim-pixel.github.io";
const MODEL = "gemini-3.5-flash-lite";

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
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
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({ contents: [{ role: "user", parts }], generationConfig })
      });
      let result = {};
      try { result = await response.json(); } catch {}
      if (response.ok) {
        return (result.candidates?.[0]?.content?.parts || []).map(part => part.text || "").join("\n").trim();
      }
      const status = response.status;
      const detail = String(result.error?.message || "Google AI servisi geçici olarak yanıt vermedi.").slice(0, 300);
      lastError = new Error("Fal servisi şu anda yanıt veremedi. Lütfen biraz sonra tekrar dene.");
      lastError.status = status;
      if (!retryable.has(status)) throw lastError;
      if (attempt === 2) break;
      const retryAfter = Number(response.headers.get("Retry-After"));
      const delay = Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(retryAfter * 1000, 5000)
        : 900 * (attempt + 1);
      await new Promise(resolve => setTimeout(resolve, delay));
    } catch (error) {
      if (error.status && !retryable.has(error.status)) throw error;
      lastError = error;
      if (attempt === 2) break;
      await new Promise(resolve => setTimeout(resolve, 900 * (attempt + 1)));
    }
  }
  const friendly = new Error("☕ Fal servisimiz şu anda yoğun. Fotoğrafların güvende, lütfen biraz bekleyip tekrar dene.");
  friendly.status = 503;
  throw friendly;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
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
      const checkText = "Görevin görsellerin Türk kahvesi falı için uygun bir fotoğraf seti olup olmadığını denetlemek. " +
        "Fotoğraflar aynı kahve içimine ait fincanın farklı açıları ve fincan tabağı olabilir. " +
        "Fincan fotoğrafında Türk kahvesi fincanının içi ve içinde/duvarlarında görülebilen gerçek kahve telvesi veya telve izleri açıkça seçilmelidir. " +
        "Tabak fotoğrafı da geçerlidir: Türk kahvesi fincanına ait tabakta kahve telvesi, kahve kalıntısı veya telvenin bıraktığı belirgin izler görünüyorsa valid true say. " +
        "Tabak fotoğrafında fincan bulunması gerekmez; tabağın üzerinde fincandan dökülmüş telve izleri bulunması yeterlidir. " +
        "Ancak tüm fotoğraf setinde en az bir gerçek Türk kahvesi fincanının içi ve görünür telvesi bulunmalıdır; yalnızca tabak fotoğraflarından oluşan set geçersizdir. " +
        "Boş/temiz tabak, boş/temiz fincan, normal kahve kupası, telvesiz yüzey, başka eşya, insan, hayvan, manzara, yemek, ekran görüntüsü, çizim veya yapay görsel geçersizdir. " +
        "Her fotoğrafı kendi içeriğine göre değerlendir; fincan fotoğrafı fincan ve telve, tabak fotoğrafı ise Türk kahvesi tabağı ve görünür telve/kalıntı izi içermelidir. " +
        "Yalnızca şu JSON biçiminde cevap ver, başka metin yazma: " +
        '{"valid":[true,false,true],"cupPresent":true,"reason":"short Turkish reason"}. ' +
        "valid dizisinde tam olarak " + body.images.length + " boolean olmalı; cupPresent tüm sette en az bir fincanın içi ve telvesi açıkça görüldüğünde true olmalı. Her görselin sırasını koru.";
      const check = await askGemini(env, [{ text: checkText }, ...photos], {
        temperature: 0, maxOutputTokens: 200, responseMimeType: "application/json"
      });

      let verdict;
      try { verdict = JSON.parse(check); }
      catch {
        const match = check.match(/\{[\s\S]*\}/);
        if (match) { try { verdict = JSON.parse(match[0]); } catch {} }
      }
      const valid = verdict?.valid;
      if (!Array.isArray(valid) || valid.length !== body.images.length || valid.some(value => typeof value !== "boolean")) {
        return reply({ error: "Fotoğrafları güvenilir biçimde kontrol edemedim. Lütfen fincan ve telve net görünecek şekilde tekrar yükle." }, 422, origin);
      }
      if (valid.some(value => value !== true)) {
        return reply({ error: "Fotoğraflardan biri uygun değil. Fincan veya tabağın üzerindeki kahve telvesi net görünecek şekilde tekrar yükleyin." }, 422, origin);
      }
      if (verdict.cupPresent !== true) {
        return reply({ error: "Fotoğraf setinde telvesi görünen en az bir fincanın içi bulunmalı. Fincan fotoğrafını da ekleyin." }, 422, origin);
      }

      const readingPrompt = "Sen YaPaYCiN adlı Türk kahvesi falı uygulamasının dikkatli yorumcususun. " +
        "Ön kontrol fotoğraf setinde en az bir telveli fincan ve varsa aynı kahve içimine ait telveli fincan tabağı fotoğrafları bulunduğunu doğruladı. " +
        "Hem fincanın içindeki ve duvarlarındaki telve izlerini hem de tabaktaki kahve telvesi/kalıntı izlerini incele. " +
        "Fotoğrafları aynı kahve içiminin parçaları olarak birlikte değerlendir; fincan ve tabak izlerini birbiriyle ilişkilendir, farklı açılardaki aynı izleri ayrı semboller gibi tekrarlama. " +
        "Görünmeyen şekilleri varmış gibi uydurma. Bir şekil net değilse bunu açıkça söyle ve ona kesin anlam yükleme. " +
        "Önce gerçekten görülen 2-4 belirgin şekli ve fincandaki yaklaşık konumlarını belirle; sonra geleneksel kahve falı sembol anlamlarından yararlanarak bunları tutarlı, kişiye özel bir hikâyeye dönüştür. " +
        "Genel geçer, birbirini tekrarlayan kalıp cümlelerden kaçın. Fotoğrafta yeterli telve görünmüyorsa bunu dürüstçe belirt. " +
        "Falın ana yorumunu mutlaka üç ayrı zaman bölümüne ayır: geçmiş, şimdi ve gelecek. " +
        "Geçmiş bölümünde fincandaki izlerle ilişkilendirilebilen geride kalmış etkileri; şimdi bölümünde mevcut durum ve öne çıkan işaretleri; gelecek bölümünde ise yalnızca sembollerin çağrıştırdığı ihtimalleri anlat. " +
        "Her bölüm 2-4 cümle olsun. Fotoğraflarda dayanağı olmayan olay, kişi veya kesin gelecek iddiası uydurma. Geleceği kesin olacakmış gibi anlatma. " +
        "Üç zaman bölümünden sonra kalan ayrıntılı yorumu details alanında ver; burada şu başlıkları koru: Fincanda gördüklerim, Genel yorum, Aşk ve ilişkiler, İş ve para, Yakın dönem. " +
        "Sıcak, samimi, eğlenceli Türkçe kullan. Bu yorum geleneksel ve eğlence amaçlıdır; sağlık, ölüm, hamilelik, hukuki veya finansal kararlar hakkında kesin iddialar verme. " +
        "Yalnızca şu JSON biçiminde cevap ver, başka metin ekleme: " +
        '{"past":"Geçmiş yorumu","present":"Şimdi yorumu","future":"Gelecek yorumu","details":"Diğer fal başlıkları ve ayrıntılı yorum"}. ' +
        "Dört alanın tamamı Türkçe ve dolu olmalı. Toplam 350-500 kelimeyi geçme.";
      const readingText = await askGemini(env, [{ text: readingPrompt }, ...photos], {
        temperature: 0.65, maxOutputTokens: 1500, responseMimeType: "application/json"
      });
      let sections;
      try { sections = JSON.parse(readingText); }
      catch {
        const match = readingText.match(/\\{[\\s\\S]*\\}/);
        if (match) { try { sections = JSON.parse(match[0]); } catch {} }
      }
      if (!sections || !["past","present","future","details"].every(key => typeof sections[key] === "string" && sections[key].trim())) {
        return reply({ error: "Falın üç zaman bölümü hazırlanırken yanıt okunamadı. Biraz bekleyip tekrar deneyebilirsin." }, 502, origin);
      }
      const reading = "GEÇMİŞ\\n" + sections.past.trim() + "\\n\\nŞİMDİ\\n" + sections.present.trim() +
        "\\n\\nGELECEK\\n" + sections.future.trim() + "\\n\\n" + sections.details.trim();

      let annotations = [];
      let annotationStatus = "empty";
      let annotationMessage = "Model bu denemede işaretlenecek kadar belirgin bir telve şekli döndürmedi.";
      try {
        const markPrompt = "Türk kahvesi fincanı ve fincan tabağı fotoğraflarındaki belirgin kahve telvesi izlerini fotoğraf üzerinde numaralı noktalarla işaretle. " +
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
          const match = markText.match(/\\{[\\s\\S]*\\}/);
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
