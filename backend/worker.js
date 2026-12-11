const ALLOWED_ORIGIN = "https://msonnefesim-pixel.github.io";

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

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors(origin) });
    }
    if (origin !== ALLOWED_ORIGIN) return reply({ error: "Bu kaynaktan erişime izin verilmiyor." }, 403, origin);
    if (request.method !== "POST") return reply({ error: "Yalnızca POST isteği kabul edilir." }, 405, origin);
    if (!env.GEMINI_API_KEY) return reply({ error: "Fal servisi henüz yapılandırılmadı." }, 503, origin);

    let body;
    try {
      const raw = await request.text();
      if (raw.length > 15_000_000) return reply({ error: "Fotoğraflar çok büyük. Daha küçük fotoğraflar seç." }, 413, origin);
      body = JSON.parse(raw);
    } catch {
      return reply({ error: "İstek okunamadı." }, 400, origin);
    }

    if (!Array.isArray(body.images) || body.images.length < 3 || body.images.length > 4) {
      return reply({ error: "Fal için 3 veya 4 fotoğraf gerekli." }, 400, origin);
    }

    const parts = [{
      text: `Sen YaPaYCiN adlı Türk kahvesi falı uygulamasının dikkatli yorumcususun.
Yalnızca gönderilen fincan fotoğraflarında gerçekten seçilebilen telve izlerini incele.
Fotoğraflar aynı fincanın farklı açıları olabilir; bunları tek bir fincanın birlikte görülen açıları olarak değerlendir.
Görünmeyen şekilleri varmış gibi uydurma. Bir şekil net değilse bunu açıkça söyle ve ona kesin anlam yükleme.
Önce gerçekten görülen 2-4 belirgin şekli ve fincandaki yaklaşık konumlarını belirle; sonra geleneksel kahve falı sembol anlamlarından yararlanarak bunları tutarlı, kişiye özel bir hikâyeye dönüştür.
Genel geçer, birbirini tekrarlayan kalıp cümlelerden kaçın. Fotoğrafta yeterli telve görünmüyorsa bunu dürüstçe belirt ve yeni fotoğraf iste.
Türkçe yaz. Sıcak, samimi, eğlenceli bir dil kullan. Başlıklar: "Fincanda gördüklerim", "Genel yorum", "Aşk ve ilişkiler", "İş ve para", "Yakın dönem". Görselde dayanağı olmayan bir başlığı kısa tut; olmayan olayları kesin olacakmış gibi anlatma.
Bu yorum geleneksel ve eğlence amaçlı bir yorumdur; sağlık, ölüm, hamilelik, hukuki veya finansal kararlar hakkında kesin iddialar verme. Yaklaşık 350-500 kelimeyi geçme.`
    }];

    for (const image of body.images) {
      if (!image || !["image/jpeg", "image/png", "image/webp"].includes(image.mimeType) ||
          typeof image.data !== "string" || image.data.length > 5_000_000 ||
          !/^[A-Za-z0-9+/]+={0,2}$/.test(image.data)) {
        return reply({ error: "Fotoğraflardan biri uygun biçimde gönderilemedi. JPG, PNG veya WEBP kullan." }, 400, origin);
      }
      parts.push({ inline_data: { mime_type: image.mimeType, data: image.data } });
    }

    try {
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts }],
          generationConfig: { temperature: 0.85, maxOutputTokens: 1200 }
        })
      });
      const result = await response.json();
      if (!response.ok) {
        const detail = String(result.error?.message || "Google AI servisi yanıt vermedi.").slice(0, 500);
        const message = response.status === 429
          ? "Gemini kullanım sınırı (429): " + detail
          : "Gemini servis hatası (HTTP " + response.status + "): " + detail;
        return reply({ error: message }, response.status === 429 ? 429 : 502, origin);
      }
      const reading = (result.candidates?.[0]?.content?.parts || [])
        .map(part => part.text || "").join("\n").trim();
      if (!reading) return reply({ error: "Fotoğraflardan okunabilir bir yorum alınamadı. Farklı açıdan fotoğraf deneyebilirsin." }, 502, origin);
      return reply({ reading }, 200, origin);
    } catch {
      return reply({ error: "Fal servisine şu anda ulaşılamıyor." }, 502, origin);
    }
  }
};
