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
      lastError = new Error("Gemini servis hatası (HTTP " + status + "): " + detail);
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
      const checkText = "Görevin yalnızca görsellerin Türk kahvesi falı için uygun olup olmadığını denetlemek. " +
        "Her görseli ayrı ayrı değerlendir. Bir görseli valid true saymak için o fotoğrafta gerçekten Türk kahvesi içilmiş bir fincanın içi ve fincanın içinde/duvarlarında görülebilen kahve telvesi veya telve izleri açıkça seçilmelidir. " +
        "Mandal, başka eşya, insan, hayvan, manzara, yemek, ekran görüntüsü, çizim, yapay görsel, normal kahve kupası, boş/temiz fincan veya telvesi görünmeyen fotoğraf kesinlikle geçersizdir. " +
        "Tabak tek başına yeterli değildir. Kahve fincanı olduğu belirsizse veya telve görünmüyorsa geçersiz say. " +
        "Fotoğraflar farklı açılardan aynı fincanı gösterebilir; yine de HER fotoğraf kendi içinde fincan ve telve içermelidir. " +
        "Yalnızca şu JSON biçiminde cevap ver, başka metin yazma: " +
        '{"valid":[true,false,true],"reason":"short Turkish reason"}. ' +
        "valid dizisinde tam olarak " + body.images.length + " boolean olmalı. Her görselin sırasını koru.";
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
        return reply({ error: "Bu görsel kahve falı için uygun değil. Lütfen telvesi görünen bir Türk kahvesi fincanı fotoğrafı yükleyin." }, 422, origin);
      }

      const readingPrompt = "Sen YaPaYCiN adlı Türk kahvesi falı uygulamasının dikkatli yorumcususun. " +
        "Ön kontrol tüm fotoğrafların Türk kahvesi fincanı ve görünür telve içerdiğini doğruladı. " +
        "Yalnızca gönderilen fincan fotoğraflarında gerçekten seçilebilen telve izlerini incele. " +
        "Fotoğraflar aynı fincanın farklı açıları olabilir; bunları tek bir fincanın birlikte görülen açıları olarak değerlendir. " +
        "Görünmeyen şekilleri varmış gibi uydurma. Bir şekil net değilse bunu açıkça söyle ve ona kesin anlam yükleme. " +
        "Önce gerçekten görülen 2-4 belirgin şekli ve fincandaki yaklaşık konumlarını belirle; sonra geleneksel kahve falı sembol anlamlarından yararlanarak bunları tutarlı, kişiye özel bir hikâyeye dönüştür. " +
        "Genel geçer, birbirini tekrarlayan kalıp cümlelerden kaçın. Fotoğrafta yeterli telve görünmüyorsa bunu dürüstçe belirt ve yeni fotoğraf iste. " +
        'Türkçe yaz. Sıcak, samimi, eğlenceli bir dil kullan. Başlıklar: "Fincanda gördüklerim", "Genel yorum", "Aşk ve ilişkiler", "İş ve para", "Yakın dönem". ' +
        "Görselde dayanağı olmayan bir başlığı kısa tut; olmayan olayları kesin olacakmış gibi anlatma. " +
        "Bu yorum geleneksel ve eğlence amaçlıdır; sağlık, ölüm, hamilelik, hukuki veya finansal kararlar hakkında kesin iddialar verme. 350-500 kelimeyi geçme.";
      const reading = await askGemini(env, [{ text: readingPrompt }, ...photos], {
        temperature: 0.65, maxOutputTokens: 1200
      });
      if (!reading) return reply({ error: "Fotoğraflardan okunabilir bir yorum alınamadı. Farklı açıdan fotoğraf deneyebilirsin." }, 502, origin);

      let annotations = [];
      try {
        const markPrompt = "Görevin, bu Türk kahvesi fincanı fotoğraflarında gerçekten ve net biçimde seçilebilen şekilleri fotoğraf üzerinde işaretlemek için konumlarını bulmak. " +
          "Her görseli ayrı ayrı incele. Yalnızca telve izlerinin açıkça benzediği, ayırt edilebilir şekilleri seç; belirsiz lekeleri sembole dönüştürme ve hayal ürünü şekil üretme. " +
          "Her fotoğraf için en fazla 2 şekil, toplamda en fazla 8 şekil döndür. Hiçbir şekil net değilse boş annotations dizisi döndür. " +
          "x ve y, şeklin merkez noktasıdır; fotoğrafın sol üst köşesi 0,0 ve sağ alt köşesi 1000,1000 olacak şekilde normalize et. " +
          "imageIndex sıfırdan başlar ve fotoğraf sırasını belirtir. label kısa Türkçe şekil adı, description ise fincanda nerede olduğunu ve neye benzediğini ihtiyatlı biçimde açıklayan tek cümle olsun. " +
          "Yalnızca şu JSON biçiminde cevap ver: {\"annotations\":[{\"imageIndex\":0,\"x\":500,\"y\":350,\"label\":\"Kuş benzeri iz\",\"description\":\"Fincanın üst sağında kanatlarını açmış kuşa benzeyen bir telve izi.\"}]}. " +
          "Tam olarak " + body.images.length + " fotoğraf var; imageIndex bu aralıkta olmalı.";
        const markText = await askGemini(env, [{ text: markPrompt }, ...photos], {
          temperature: 0, maxOutputTokens: 500, responseMimeType: "application/json"
        });
        let parsedMarks;
        try { parsedMarks = JSON.parse(markText); }
        catch {
          const match = markText.match(/\\{[\\s\\S]*\\}/);
          if (match) { try { parsedMarks = JSON.parse(match[0]); } catch {} }
        }
        if (Array.isArray(parsedMarks?.annotations)) {
          annotations = parsedMarks.annotations.filter(mark =>
            Number.isInteger(mark.imageIndex) && mark.imageIndex >= 0 && mark.imageIndex < body.images.length &&
            Number.isFinite(mark.x) && mark.x >= 0 && mark.x <= 1000 &&
            Number.isFinite(mark.y) && mark.y >= 0 && mark.y <= 1000 &&
            typeof mark.label === "string" && mark.label.length <= 45 &&
            typeof mark.description === "string" && mark.description.length <= 180
          ).slice(0, 8);
        }
      } catch {
        // Fal metni hazırsa, görsel işaretleme başarısız olsa da falı kullanıcıya ulaştır.
      }
      return reply({ reading, annotations }, 200, origin);
    } catch (error) {
      return reply({ error: error.message || "Fal servisine şu anda ulaşılamıyor." }, error.status || 502, origin);
    }
  }
};
