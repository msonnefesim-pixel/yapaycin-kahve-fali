/* YaPaYCiN local fortune composer.
 * Offline-only: no fetch, API key, remote model, or storage.
 * It interprets measured visual evidence; it does not claim factual prediction.
 */
(function (root) {
  "use strict";

  const SHAPE_MEANINGS = {
    elongated: {
      theme: "ilerleme ve iletişim",
      text: "Bir konunun adım adım ilerlemesi ve haberleşmenin yeniden hareketlenmesi"
    },
    rounded: {
      theme: "tamamlanma ve yakınlaşma",
      text: "yarım kalmış bir konuşmanın tamamlanması veya iki tarafın ortak noktada buluşması"
    },
    looped: {
      theme: "bağ ve devamlılık",
      text: "süren bir bağın güçlenmesi ya da verilen bir sözün yeniden gündeme gelmesi"
    },
    curved: {
      theme: "yön değişimi",
      text: "aynı hedefe farklı bir yoldan yaklaşılması ve küçük bir rota değişikliği"
    },
    branched: {
      theme: "seçenekler",
      text: "önünde birden fazla seçeneğin belirginleşmesi ve karar verme ihtiyacı"
    },
    clustered: {
      theme: "bir araya gelme",
      text: "birkaç kişinin dahil olduğu bir konuşma veya ortak bir gündem"
    },
    irregular: {
      theme: "henüz netleşmeyen konu",
      text: "şimdilik tek bir sonuca bağlanmayan, biraz daha şekillenmeye ihtiyaç duyan bir mesele"
    }
  };

  const ZONE_LABELS = {
    upper: "fincanın üst bölümünde",
    middle: "fincanın orta bölümünde",
    lower: "fincanın dip bölümünde",
    center: "tabağın merkezinde",
    edge: "tabağın kenarına yakın"
  };

  function normalizeEvidence(item) {
    if (!item || !["cup", "saucer"].includes(item.surface)) return null;
    if (!Object.prototype.hasOwnProperty.call(SHAPE_MEANINGS, item.shape)) return null;
    if (!Number.isFinite(item.confidence) || item.confidence < 0.70 || item.confidence > 1) return null;
    if (!["upper", "middle", "lower", "center", "edge"].includes(item.zone)) return null;
    if (item.surface === "cup" && ["center", "edge"].includes(item.zone)) return null;
    if (item.surface === "saucer" && ["upper", "middle", "lower"].includes(item.zone)) return null;
    return {
      surface: item.surface,
      shape: item.shape,
      zone: item.zone,
      confidence: item.confidence,
      areaRatio: Number.isFinite(item.areaRatio) ? Math.max(0, Math.min(1, item.areaRatio)) : null,
      sourceIndex: Number.isInteger(item.sourceIndex) ? item.sourceIndex : -1
    };
  }

  function distinctEvidence(items) {
    const strongestByCue = new Map();
    items.map(normalizeEvidence).filter(Boolean).forEach(item => {
      const groupKey = [item.surface, item.shape, item.zone].join("|");
      const previous = strongestByCue.get(groupKey);
      // Multiple views can repeat the same geometric cue. Keep the strongest
      // observation, independent of photo order, so a weaker first view does
      // not hide a clearer later view.
      if (!previous || item.confidence > previous.confidence) {
        strongestByCue.set(groupKey, item);
      }
    });
    return Array.from(strongestByCue.values()).sort((a, b) => b.confidence - a.confidence);
  }

  function sentenceFor(item) {
    const meaning = SHAPE_MEANINGS[item.shape];
    const location = ZONE_LABELS[item.zone];
    const surface = item.surface === "cup" ? "Fincanda" : "Tabakta";
    return surface + " " + location + " seçilen iz, " + meaning.text + " temasını çağrıştırıyor.";
  }

  // Adapter from the current image analyzer. It forwards only geometric classes,
  // never guesses animal/object symbols. Saucer zones are withheld until its
  // own detected ellipse center is exposed by the analyzer.
  const ANALYZER_SHAPES = {
    "Uzun-ince telve alanı": "elongated",
    "Yuvarlağa yakın telve alanı": "rounded",
    "Halkalı telve alanı": "looped",
    "Uzamış-kıvrımlı telve alanı": "curved",
    "Düzensiz telve alanı": "irregular"
  };

  function extractEvidence(metrics, photoTypes) {
    const evidence = [];
    let skippedSaucer = 0;
    let skippedCup = 0;
    let skippedUnknownSurface = 0;
    (Array.isArray(metrics) ? metrics : []).forEach((result, imageIndex) => {
      const hasExplicitSurfaceType = Array.isArray(photoTypes) && imageIndex < photoTypes.length;
      const surfaceType = hasExplicitSurfaceType ? photoTypes[imageIndex] : "cup";
      if (surfaceType !== "cup" && surfaceType !== "plate" && surfaceType !== "saucer") {
        skippedUnknownSurface += Array.isArray(result && result.marks) ? result.marks.length : 0;
        return;
      }
      if (!result || result.surfaceDetected !== true ||
          !Number.isFinite(result.surfaceConfidence) ||
          result.surfaceConfidence < 0 || result.surfaceConfidence > 1) return;
      const isSaucer = surfaceType === "plate" || surfaceType === "saucer";
      const geometry = result.surfaceGeometry;
      // The analyzer works on a centered 96×96 canvas. Reject impossible
      // ellipse measurements before using them to assign cup/saucer zones.
      const validGeometry = geometry &&
        Number.isFinite(geometry.centerX) && geometry.centerX >= 0 && geometry.centerX <= 95 &&
        Number.isFinite(geometry.centerY) && geometry.centerY >= 0 && geometry.centerY <= 95 &&
        Number.isFinite(geometry.radiusX) && geometry.radiusX > 0 && geometry.radiusX <= 96 &&
        Number.isFinite(geometry.radiusY) && geometry.radiusY > 0 && geometry.radiusY <= 96;
      if (!validGeometry) {
        const skipped = Array.isArray(result.marks) ? result.marks.length : 0;
        if (isSaucer) skippedSaucer += skipped;
        else skippedCup += skipped;
        return;
      }
      (Array.isArray(result.marks) ? result.marks : []).forEach((mark, markIndex) => {
        const shape = ANALYZER_SHAPES[mark && mark.label];
        if (!shape || !Number.isFinite(mark.confidence)) return;
        const confidence = Math.min(mark.confidence, result.surfaceConfidence);
        if (confidence < 0.70 || confidence > 1) return;
        const x = mark.x, y = mark.y;
        if (typeof x !== "number" || typeof y !== "number" ||
            !Number.isFinite(x) || !Number.isFinite(y) ||
            x < 0 || x > 1000 || y < 0 || y > 1000) return;
        let zone;
        if (isSaucer) {
          const dx = (x / 1000 * 95 - geometry.centerX) / geometry.radiusX;
          const dy = (y / 1000 * 95 - geometry.centerY) / geometry.radiusY;
          const radial = geometry.kind === "rectangle"
            ? Math.max(Math.abs(dx), Math.abs(dy))
            : Math.hypot(dx, dy);
          if (radial > 1.08) return;
          zone = radial <= 0.48 ? "center" : radial >= 0.76 ? "edge" : null;
          if (!zone) return;
        } else {
          // Cup zones are relative to the detected cup interior, not the
          // image canvas; portrait/landscape padding must not shift the reading.
          const verticalPosition = (y / 1000 * 95 - geometry.centerY) / geometry.radiusY;
          if (verticalPosition < -1.08 || verticalPosition > 1.08) return;
          zone = verticalPosition <= -0.30 ? "upper" : verticalPosition >= 0.30 ? "lower" : "middle";
        }
        const surfacePixels = Number(result.surfacePixels);
        const areaPixels = Number(mark.features && mark.features.areaPixels);
        evidence.push({
          surface: isSaucer ? "saucer" : "cup",
          shape,
          zone,
          confidence,
          areaRatio: surfacePixels > 0 && areaPixels >= 0 ? areaPixels / surfacePixels : null,
          sourceIndex: imageIndex * 10 + markIndex
        });
      });
    });
    return { evidence, skippedSaucer, skippedCup, skippedUnknownSurface, source: "geometric-analysis-only-with-surface-geometry" };
  }

  function composeLocalFortune(input) {
    const evidence = distinctEvidence(Array.isArray(input) ? input : input && input.evidence || []);
    const cup = evidence.filter(item => item.surface === "cup");
    const saucer = evidence.filter(item => item.surface === "saucer");
    const all = evidence.slice(0, 6);

    const cupZones = new Set(cup.map(item => item.zone));
    if (cup.length < 2 || cupZones.size < 2) {
      return {
        ok: false,
        reason: "insufficient-visual-evidence",
        message: "Güvenilir yorum için en az iki farklı fincan bölgesinde belirgin iz gerekli. Aynı bölgedeki birden fazla izi ayrı dönemlerin kanıtı saymıyorum.",
        evidenceCount: evidence.length,
        distinctCupZones: cupZones.size,
        engine: "yapaycin-local-rules-v1"
      };
    }

    const lower = cup.find(item => item.zone === "lower");
    const middle = cup.find(item => item.zone === "middle");
    const upper = cup.find(item => item.zone === "upper");
    const plate = saucer[0];
    const used = new Set();
    const take = item => {
      if (!item || used.has(item)) return "";
      used.add(item);
      return sentenceFor(item);
    };

    const past = lower
      ? "Geride kalan dönemin ana teması, " + SHAPE_MEANINGS[lower.shape].theme + ". " + take(lower)
      : "Geçmiş bölümünde belirgin bir dip izi yeterince güvenilir seçilmediği için geçmişe dair kesin bir hikâye kurmuyorum.";

    const present = middle
      ? "Şu sıralar öne çıkan konu, " + SHAPE_MEANINGS[middle.shape].theme + ". " + take(middle)
      : "Şimdiki dönemde tek bir ana konu öne çıkacak kadar net orta bölüm kanıtı yok; bu yüzden gündemini bildiğimi varsaymıyorum.";

    const future = upper
      ? "Yakın vadeye dair geleneksel yorum, " + SHAPE_MEANINGS[upper.shape].theme + " yönünde. " + take(upper) + " Bu, kesin bir olay değil, fincandaki izin sembolik çağrışımıdır."
      : "Gelecek için fincanın üst bölümünde yeterince belirgin bir işaret seçilmedi; kesin bir gelişme tarihi veya olay söylemiyorum.";

    const moneyItem = cup.find(item => !used.has(item) && (item.shape === "elongated" || item.shape === "rounded" || item.shape === "branched"));
    const money = moneyItem
      ? "Maddi konularda " + SHAPE_MEANINGS[moneyItem.shape].theme + " teması öne çıkıyor. " + take(moneyItem) + " Bunu belirli bir ödeme veya kazanç garantisi olarak okumamak gerekir."
      : "Para konusunda fotoğraflar belirli bir kazanç ya da ödeme işareti sunmuyor; bu başlıkta miktar veya sonuç uydurmuyorum.";

    const loveItem = cup.find(item => !used.has(item) && (item.shape === "rounded" || item.shape === "looped" || item.shape === "clustered"));
    const love = loveItem
      ? "Gönül tarafında " + SHAPE_MEANINGS[loveItem.shape].theme + " çağrışımı var. " + take(loveItem) + " Bu yorum, hayatında biri olduğunu varsaymaz."
      : "Aşk konusunda belirgin ve ayrı bir görsel dayanak bulunmadığından belirli bir kişi veya ilişki hakkında varsayım yapmıyorum.";

    const near = plate
      ? "Yakın dönemin kapanış teması tabakta görülen " + SHAPE_MEANINGS[plate.shape].theme + " çağrışımı. " + take(plate)
      : "Yakın döneme dair ayrı bir tabak izi bulunmadığı için diğer bölümlerdeki temaları tekrar etmiyorum.";

    return {
      ok: true,
      engine: "yapaycin-local-rules-v1",
      evidenceCount: evidence.length,
      sections: { past, present, future, money, love, nearFuture: near },
      reading: [past, present, future, money, love, near].join(" ").replace(/\s+/g, " ").trim(),
      evidence: evidence.map(item => ({
        surface: item.surface, shape: item.shape, zone: item.zone,
        confidence: item.confidence, sourceIndex: item.sourceIndex
      }))
    };
  }

  root.YaPaYCiNLocalFortune = Object.freeze({
    compose: composeLocalFortune,
    normalizeEvidence: normalizeEvidence,
    extractEvidence: extractEvidence,
    version: "1.3.0"
  });
})(typeof window !== "undefined" ? window : globalThis);
