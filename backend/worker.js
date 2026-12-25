import { handleGemmaExperiment } from "./gemma-experiment.js";
import { gemmaTestPage } from "./gemma-test-page.js";

const ALLOWED_ORIGIN = "https://msonnefesim-pixel.github.io";

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Gemma-Test-Token, X-Request-Id",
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
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return values.year + "-" + values.month + "-" + values.day;
}

async function quotaRequest(env, action, deviceId) {
  if (!env.FORTUNE_JOBS) return { ok: false, status: 503, error: "Günlük fal hakkı şu anda kontrol edilemiyor." };
  if (typeof deviceId !== "string" || deviceId.length < 8 || deviceId.length > 160) {
    return { ok: false, status: 400, error: "Cihaz bilgisi alınamadı." };
  }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(deviceId));
  const deviceHash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  const day = turkeyDayKey();
  const stub = env.FORTUNE_JOBS.get(env.FORTUNE_JOBS.idFromName("daily-free-fal-limit-v1"));
  const response = await stub.fetch("https://fortune-job/quota/" + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ deviceHash, day })
  });
  const data = await response.json();
  if (!response.ok) return { ok: false, status: 503, error: "Günlük fal hakkı güncellenemedi." };
  if (action === "reserve" && !data.allowed) {
    return { ok: false, status: 429, error: "Bugünkü ücretsiz fal hakkını kullandın. Yeni ücretsiz fal hakkın Türkiye saatiyle gece yarısı yenilenecek. ☕" };
  }
  return { ok: true, allowed: data.allowed !== false, released: data.released === true };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      if (origin && origin !== ALLOWED_ORIGIN && origin !== url.origin) return reply({ error: "Bu kaynaktan erişime izin verilmiyor." }, 403, origin);
      return new Response(null, { status: 204, headers: { ...cors(origin), ...(origin === url.origin ? { "Access-Control-Allow-Origin": origin } : {}) } });
    }
    if (origin && origin !== ALLOWED_ORIGIN && origin !== url.origin) return reply({ error: "Bu kaynaktan erişime izin verilmiyor." }, 403, origin);

    if (url.pathname === "/experiment" && request.method === "GET") {
      return new Response(gemmaTestPage, { status: 200, headers: { ...cors(origin), "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
    }

    if (url.pathname === "/experiment/gemma" && request.method === "POST") {
      return handleGemmaExperiment(request, env, origin, reply, turkeyDayKey);
    }

    if (url.pathname === "/quota/check" && request.method === "POST") {
      let body;
      try { body = await request.json(); }
      catch { return reply({ error: "İstek okunamadı." }, 400, origin); }
      const result = await quotaRequest(env, "check", body.deviceId);
      if (!result.ok) return reply({ error: result.error }, result.status, origin);
      if (!result.allowed) {
        return reply({ error: "Bugünkü ücretsiz fal hakkını kullandın. Yeni ücretsiz fal hakkın Türkiye saatiyle gece yarısı yenilenecek. ☕" }, 429, origin);
      }
      return reply({ allowed: true }, 200, origin);
    }

    if ((url.pathname === "/quota/reserve" || url.pathname === "/quota/release") && request.method === "POST") {
      let body;
      try { body = await request.json(); }
      catch { return reply({ error: "İstek okunamadı." }, 400, origin); }
      const action = url.pathname.endsWith("/reserve") ? "reserve" : "release";
      const result = await quotaRequest(env, action, body.deviceId);
      if (!result.ok) return reply({ error: result.error }, result.status, origin);
      return reply({ allowed: result.allowed !== false, released: result.released === true }, 200, origin);
    }

    if (url.pathname === "/jobs" || url.pathname.startsWith("/jobs/") || url.pathname === "/") {
      return reply({ error: "Fal üretimi yalnızca uygulamanın cihaz içi motorunda yapılır." }, 410, origin);
    }
    return reply({ error: "Uç nokta bulunamadı." }, 404, origin);
  }
};

export class GemmaExperimentCounter {
  constructor(state, env) { this.state = state; this.env = env; }

  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "POST") return new Response("Not found", { status: 404 });
    if (!["/quota/check", "/quota/reserve", "/quota/release", "/experiment/reserve", "/experiment/release"].includes(url.pathname)) {
      return new Response("Not found", { status: 404 });
    }
    let data;
    try { data = await request.json(); }
    catch { return Response.json({ error: "invalid" }, { status: 400 }); }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.day || "")) {
      return Response.json({ error: "invalid" }, { status: 400 });
    }

    if (url.pathname.startsWith("/experiment/")) {
      const key = "gemma-experiment:" + data.day;
      const count = await this.state.storage.get(key) || 0;
      if (url.pathname.endsWith("/reserve")) {
        if (count >= 20) return Response.json({ allowed: false, count });
        await this.state.storage.put(key, count + 1);
        return Response.json({ allowed: true, count: count + 1 });
      }
      await this.state.storage.put(key, Math.max(0, count - 1));
      return Response.json({ released: true, count: Math.max(0, count - 1) });
    }

    if (!/^[a-f0-9]{64}$/.test(data.deviceHash || "")) {
      return Response.json({ error: "invalid" }, { status: 400 });
    }
    const key = "used:" + data.deviceHash;
    if (url.pathname === "/quota/check") {
      return Response.json({ allowed: await this.state.storage.get(key) !== data.day });
    }
    if (url.pathname === "/quota/reserve") {
      if (await this.state.storage.get(key) === data.day) return Response.json({ allowed: false });
      await this.state.storage.put(key, data.day);
      return Response.json({ allowed: true });
    }
    if (await this.state.storage.get(key) === data.day) await this.state.storage.delete(key);
    return Response.json({ released: true });
  }

  async alarm() {
    const job = await this.state.storage.get("job");
    if (!job || job.status === "done" || job.status === "error") return;
    if (job.deviceHash && this.env.FORTUNE_JOBS) {
      const quotaStub = this.env.FORTUNE_JOBS.get(this.env.FORTUNE_JOBS.idFromName("daily-free-fal-limit-v1"));
      try {
        await quotaStub.fetch("https://fortune-job/quota/release", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ deviceHash: job.deviceHash, day: job.quotaDay || turkeyDayKey() })
        });
      } catch (error) {
        console.error("Legacy job quota release failed:", String(error));
      }
    }
    job.status = "error";
    job.error = "Uzaktan fal üretimi kapatıldı. Yeni falını cihazında hazırlayabilirsin.";
    job.failedAt = Date.now();
    delete job.images;
    delete job.deviceHash;
    delete job.quotaDay;
    await this.state.storage.put("job", job);
  }
}
