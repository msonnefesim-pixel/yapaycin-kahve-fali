const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const MAX_BODY_BYTES = 9 * 1024 * 1024;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

const SYSTEM_PROMPT = `Sen YaPaYCiN Kahve Falı uygulamasının Türkçe kahve falı yorum motorusun.
Fotoğraflardaki fincan ve tabak telvesini dikkatle incele. Yalnızca görüntüde gerçekten seçilebilen şekil, iz, yoğunluk, açıklık ve konumları yorumla; görünmeyen sembolleri uydurma. Belirsiz ayrıntıları kesinmiş gibi anlatma.
Yorum sıcak, doğal, özgün ve akıcı olsun. Her falda aynı giriş cümlesini, aynı kalıp olayları veya aynı kapanışı tekrarlama. Fotoğrafta kanıt yoksa belirli bir hayvan/nesne/harf gördüğünü iddia etme.
Ayrı başlık, madde işareti, numara veya bölüm etiketi kullanma. Tek parça, kişiye doğrudan hitap eden Türkçe metin üret. Kesin gelecek vaadi, korkutma, sağlık teşhisi veya finansal kesinlik verme. Eğlence dili ve olasılık dili kullan.`;

function jsonReply(data, status, origin, reply) {
  return reply(data, status, origin);
}

function validImage(value) {
  if (typeof value !== "string" || value.length > Math.ceil(MAX_IMAGE_BYTES * 4 / 3) + 64) return false;
  return /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(value);
}

export async function handleGemmaExperiment(request, env, origin, reply, dayKey) {
  if (!env.AI || typeof env.AI.run !== "function") {
    return jsonReply({ error: "Gemma deneme bağlantısı henüz yapılandırılmadı." }, 503, origin, reply);
  }
  if (!env.GEMMA_EXPERIMENT_TOKEN) {
    return jsonReply({ error: "Deneme anahtarı ayarlanmamış. Normal fal akışı etkilenmedi." }, 503, origin, reply);
  }
  const supplied = request.headers.get("X-Gemma-Test-Token") || "";
  if (supplied.length !== env.GEMMA_EXPERIMENT_TOKEN.length ||
      !crypto.subtle.timingSafeEqual) {
    // Workers runtime does not expose timingSafeEqual; use constant-time byte comparison below.
    if (supplied !== env.GEMMA_EXPERIMENT_TOKEN) {
      return jsonReply({ error: "Deneme erişimi reddedildi." }, 401, origin, reply);
    }
  } else {
    const a = new TextEncoder().encode(supplied);
    const b = new TextEncoder().encode(env.GEMMA_EXPERIMENT_TOKEN);
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
    if (diff !== 0) return jsonReply({ error: "Deneme erişimi reddedildi." }, 401, origin, reply);
  }

  const declaredLength = Number(request.headers.get("Content-Length") || 0);
  if (declaredLength > MAX_BODY_BYTES) return jsonReply({ error: "Fotoğraflar çok büyük. Daha küçük görsellerle dene." }, 413, origin, reply);

  let body;
  try { body = await request.json(); }
  catch { return jsonReply({ error: "Deneme isteği okunamadı." }, 400, origin, reply); }

  const kind = body.kind === "personal" ? "personal" : body.kind === "standard" ? "standard" : null;
  const images = Array.isArray(body.images) ? body.images : [];
  if (!kind || images.length < 1 || images.length > 4 || !images.every(validImage)) {
    return jsonReply({ error: "1–4 adet JPEG, PNG veya WebP fotoğrafı gerekli." }, 400, origin, reply);
  }
  if (JSON.stringify(body).length > MAX_BODY_BYTES) {
    return jsonReply({ error: "Fotoğraflar çok büyük. Daha küçük görsellerle dene." }, 413, origin, reply);
  }
  if (!env.FORTUNE_JOBS) return jsonReply({ error: "Deneme sınırı şu anda kontrol edilemiyor." }, 503, origin, reply);

  const day = dayKey();
  const stub = env.FORTUNE_JOBS.get(env.FORTUNE_JOBS.idFromName("daily-free-fal-limit-v1"));
  const reserve = await stub.fetch("https://fortune-job/experiment/reserve", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ day })
  });
  const limit = await reserve.json();
  if (!reserve.ok || !limit.allowed) {
    return jsonReply({ error: "Bugünkü 20 deneme sınırına ulaştık. Yarın tekrar deneyebiliriz." }, 429, origin, reply);
  }

  const maxChars = kind === "personal" ? 4000 : 1500;
  const maxTokens = kind === "personal" ? 1500 : 650;
  const userText = kind === "personal"
    ? "Bu kişiye özel fal. Standart fala göre daha derin ve ayrıntılı yorumla. Maddiyat, gönül işleri ve iş hayatı temalarını fotoğraftaki işaretlerle doğal biçimde ilişkilendir; ayrı başlık açma. Yaklaşık 4.000 karakter üret."
    : "Bu standart günlük fal. Yaklaşık 1.500 karakter üret; fotoğraflara dayalı, özgün ve akıcı bir yorum yaz.";

  try {
    const content = [{ type: "text", text: userText }];
    for (const url of images) content.push({ type: "image_url", image_url: { url, detail: "high" } });
    const result = await env.AI.run(MODEL, {
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content }
      ],
      max_tokens: maxTokens,
      temperature: 0.85,
      top_p: 0.9,
      chat_template_kwargs: { enable_thinking: false }
    });
    const text = result?.choices?.[0]?.message?.content || result?.response || "";
    if (typeof text !== "string" || !text.trim()) throw new Error("Gemma boş yanıt verdi.");
    const cleaned = text.trim().replace(/^\s*(?:Fal yorumu|Kahve falı)\s*[:：-]\s*/i, "");
    const reading = cleaned.slice(0, maxChars).trim();
    if (reading.length < Math.floor(maxChars * 0.45)) {
      throw new Error("Gemma yanıtı hedef uzunluğun altında kaldı.");
    }
    return jsonReply({
      ok: true,
      model: MODEL,
      kind,
      characterCount: reading.length,
      reading,
      usage: result?.usage || null,
      experimentOnly: true
    }, 200, origin, reply);
  } catch (error) {
    try {
      await stub.fetch("https://fortune-job/experiment/release", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ day })
      });
    } catch (releaseError) {
      console.error("Gemma experiment slot release failed:", String(releaseError));
    }
    console.error("Gemma experiment failed:", String(error));
    return jsonReply({ error: "Gemma denemesi başarısız oldu. Deneme hakkı geri bırakıldı; tekrar deneyebilirsin." }, 502, origin, reply);
  }
}
