/* Coin Scanner — on-device coin text reader.
 * Uses PaddleOCR PP-OCRv4 text detection + recognition models (Apache-2.0)
 * running in ONNX Runtime Web (MIT). Files load once from the jsDelivr CDN
 * and are cached for offline use. Nothing is uploaded anywhere.
 *
 * Coin-specific tricks:
 *  - lighting is evened out so raised (embossed) lettering stands out
 *  - the rim is "unrolled" into straight strips so curved dates become straight lines
 *  - dates are decoded with a constraint: the result must be a real year (1793–2026)
 */
(function () {
  const ORT_VER = "1.31.1";
  const ORT_BASE = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT_VER}/dist/`;
  const MODELS = "https://cdn.jsdelivr.net/npm/@gutenye/ocr-models@1.4.2/assets/";
  let ready = null, ort, det, rec, dict, digitIdx;

  function load(onProgress) {
    if (!ready) {
      ready = (async () => {
        onProgress && onProgress(5);
        ort = await import(ORT_BASE + "ort.wasm.min.mjs");
        ort.env.wasm.wasmPaths = ORT_BASE;
        ort.env.wasm.numThreads = 1;
        const opt = { executionProviders: ["wasm"], graphOptimizationLevel: "all" };
        onProgress && onProgress(15);
        try {
          ort.env.wasm.proxy = true; // run the models off the main thread when the browser allows it
          det = await ort.InferenceSession.create(MODELS + "ch_PP-OCRv4_det_infer.onnx", opt);
        } catch (e) {
          ort.env.wasm.proxy = false;
          det = await ort.InferenceSession.create(MODELS + "ch_PP-OCRv4_det_infer.onnx", opt);
        }
        onProgress && onProgress(45);
        rec = await ort.InferenceSession.create(MODELS + "ch_PP-OCRv4_rec_infer.onnx", opt);
        onProgress && onProgress(90);
        const txt = await fetch(MODELS + "ppocr_keys_v1.txt").then(r => r.text());
        dict = [...txt.split("\n"), " "];
        digitIdx = [];
        for (let d = 0; d <= 9; d++) digitIdx.push(dict.indexOf(String(d)) + 1); // +1 for the CTC blank
        onProgress && onProgress(100);
      })();
      ready.catch(() => { ready = null; });
    }
    return ready;
  }

  /* ---------- image helpers ---------- */
  const tick = () => new Promise(r => setTimeout(r, 0));
  function canvas(w, h) { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

  function grayArr(src, w, h) {
    const c = canvas(w, h), g = c.getContext("2d"); g.drawImage(src, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, a = new Float32Array(w * h);
    for (let i = 0, j = 0; j < a.length; i += 4, j++) a[j] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    return a;
  }
  function boxBlur(a, w, h, r) {
    const tmp = new Float32Array(a.length), out = new Float32Array(a.length);
    for (let y = 0; y < h; y++) {
      let s = 0, n = 0; const o = y * w;
      for (let x = -r; x < w + r; x++) {
        const xa = x + r, xr = x - r - 1;
        if (xa >= 0 && xa < w) { s += a[o + xa]; n++; }
        if (xr >= 0 && xr < w) { s -= a[o + xr]; n--; }
        if (x >= 0 && x < w) tmp[o + x] = s / n;
      }
    }
    for (let x = 0; x < w; x++) {
      let s = 0, n = 0;
      for (let y = -r; y < h + r; y++) {
        const ya = y + r, yr = y - r - 1;
        if (ya >= 0 && ya < h) { s += tmp[ya * w + x]; n++; }
        if (yr >= 0 && yr < h) { s -= tmp[yr * w + x]; n--; }
        if (y >= 0 && y < h) out[y * w + x] = s / n;
      }
    }
    return out;
  }
  /* even out lighting so embossed lettering stands out (local contrast normalization) */
  function enhance(src, r) {
    const w = src.width, h = src.height, a = grayArr(src, w, h);
    const m = boxBlur(a, w, h, r);
    const sq = new Float32Array(a.length);
    for (let i = 0; i < a.length; i++) { const d = a[i] - m[i]; sq[i] = d * d; }
    const v = boxBlur(sq, w, h, r);
    const c = canvas(w, h), g = c.getContext("2d"), img = g.createImageData(w, h);
    for (let i = 0; i < a.length; i++) {
      const val = Math.max(0, Math.min(255, 128 + ((a[i] - m[i]) / (Math.sqrt(v[i]) + 10)) * 55));
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = val; img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c;
  }
  /* unroll the coin's rim into a straight strip.
   * mode "bottom": text running along the bottom edge reads left→right, upright.
   * mode "top": text along the top edge. The interesting side sits in the middle of the strip. */
  function unroll(src, mode, size) {
    const base = canvas(size, size); base.getContext("2d").drawImage(src, 0, 0, size, size);
    const sd = base.getContext("2d").getImageData(0, 0, size, size).data;
    const R = size / 2, r0 = R * 0.6, r1 = R * 0.98;
    const H = Math.round(r1 - r0), W = Math.round(2 * Math.PI * R * 0.8);
    const c = canvas(W, H), g = c.getContext("2d"), img = g.createImageData(W, H);
    for (let x = 0; x < W; x++) {
      const t = (x / W) * 2 * Math.PI;
      const th = mode === "bottom" ? 1.5 * Math.PI - t : t - 1.5 * Math.PI;
      const cs = Math.cos(th), sn = Math.sin(th);
      for (let y = 0; y < H; y++) {
        const r = mode === "bottom" ? r0 + y : r1 - y;
        const sx = Math.min(size - 1, Math.max(0, Math.round(R + r * cs)));
        const sy = Math.min(size - 1, Math.max(0, Math.round(R + r * sn)));
        const si = (sy * size + sx) * 4, di = (y * W + x) * 4;
        img.data[di] = sd[si]; img.data[di + 1] = sd[si + 1]; img.data[di + 2] = sd[si + 2]; img.data[di + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    return c;
  }
  /* unroll just the arc of the rim around a tapped point (fx, fy in 0..1) */
  function arcStrip(src, fx, fy, mode, S) {
    const base = canvas(S, S); base.getContext("2d").drawImage(src, 0, 0, S, S);
    const sd = base.getContext("2d").getImageData(0, 0, S, S).data;
    const R = S / 2, dx = fx * S - R, dy = fy * S - R;
    const rt = Math.max(R * 0.25, Math.hypot(dx, dy)), th0 = Math.atan2(dy, dx), half = 0.18 * R;
    const r0 = Math.max(0.15 * R, rt - half), r1 = Math.min(0.99 * R, rt + half), span = 0.75;
    const H = Math.round(r1 - r0), W = Math.round(rt * span * 2);
    const c = canvas(W, H), g = c.getContext("2d"), img = g.createImageData(c.width, c.height);
    for (let x = 0; x < c.width; x++) {
      const t = (x / c.width - 0.5) * 2 * span, th = mode === "bottom" ? th0 - t : th0 + t;
      const cs = Math.cos(th), sn = Math.sin(th);
      for (let y = 0; y < c.height; y++) {
        const r = mode === "bottom" ? r0 + y : r1 - y;
        const sx = Math.min(S - 1, Math.max(0, Math.round(R + r * cs))), sy = Math.min(S - 1, Math.max(0, Math.round(R + r * sn)));
        const si = (sy * S + sx) * 4, di = (y * c.width + x) * 4;
        img.data[di] = sd[si]; img.data[di + 1] = sd[si + 1]; img.data[di + 2] = sd[si + 2]; img.data[di + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    return c;
  }
  function rotate(src, deg) {
    const s = src.width, c = canvas(s, s), g = c.getContext("2d");
    g.fillStyle = "#808080"; g.fillRect(0, 0, s, s);
    g.translate(s / 2, s / 2); g.rotate(deg * Math.PI / 180); g.drawImage(src, -s / 2, -s / 2);
    return c;
  }
  function crop(src, x, y, w, h) {
    const c = canvas(w, h), g = c.getContext("2d");
    g.fillStyle = "#808080"; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(src, x, y, w, h, 0, 0, c.width, c.height);
    return c;
  }

  function toTensor(src, W, H) {
    const c = canvas(W, H), g = c.getContext("2d"); g.drawImage(src, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data, n = W * H, f = new Float32Array(3 * n);
    for (let i = 0; i < n; i++) { f[i] = d[i * 4 + 2] / 255; f[n + i] = d[i * 4 + 1] / 255; f[2 * n + i] = d[i * 4] / 255; }
    return new ort.Tensor("float32", f, [1, 3, H, W]);
  }

  /* ---------- text detection: returns axis-aligned boxes in src pixels ---------- */
  async function detect(src, maxSide) {
    const scale = Math.min(1, maxSide / Math.max(src.width, src.height));
    const W = Math.max(32, Math.ceil(src.width * scale / 32) * 32), H = Math.max(32, Math.ceil(src.height * scale / 32) * 32);
    const out = await det.run({ [det.inputNames[0]]: toTensor(src, W, H) });
    const o = out[det.outputNames[0]], pw = o.dims[3], ph = o.dims[2], p = o.data;
    const seen = new Uint8Array(pw * ph), boxes = [];
    const sx = src.width / pw, sy = src.height / ph;
    for (let i = 0; i < p.length; i++) {
      if (seen[i] || p[i] < 0.3) continue;
      let x0 = pw, y0 = ph, x1 = 0, y1 = 0, cnt = 0, sum = 0; const stack = [i]; seen[i] = 1;
      while (stack.length) {
        const k = stack.pop(), x = k % pw, y = (k / pw) | 0;
        cnt++; sum += p[k];
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (const nk of [k - 1, k + 1, k - pw, k + pw]) {
          if (nk < 0 || nk >= p.length || seen[nk] || p[nk] < 0.3) continue;
          if ((nk === k - 1 && x === 0) || (nk === k + 1 && x === pw - 1)) continue;
          seen[nk] = 1; stack.push(nk);
        }
      }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      if (cnt < 12 || bh < 4 || sum / cnt < 0.5) continue;
      const pad = bh * 0.55; // DB boxes are shrunk; grow them back
      boxes.push({ x: (x0 - pad) * sx, y: (y0 - pad) * sy, w: (bw + 2 * pad) * sx, h: (bh + 2 * pad) * sy, score: sum / cnt });
    }
    return boxes;
  }

  /* ---------- recognition ---------- */
  async function recognize(src) {
    const H = 48, W = Math.max(48, Math.min(1280, Math.round(src.width * H / src.height / 8) * 8));
    const out = await rec.run({ [rec.inputNames[0]]: toTensor(src, W, H) });
    const o = out[rec.outputNames[0]], T = o.dims[1], C = o.dims[2], P = o.data;
    let text = "", prev = -1; const segs = []; let cur = null;
    for (let t = 0; t < T; t++) {
      let mi = 0, mv = -1; const off = t * C;
      for (let c = 0; c < C; c++) { const v = P[off + c]; if (v > mv) { mv = v; mi = c; } }
      if (mi !== 0) {
        if (mi !== prev) { text += dict[mi - 1]; cur = { probs: new Float32Array(10), conf: mv }; segs.push(cur); }
        for (let dgt = 0; dgt < 10; dgt++) cur.probs[dgt] = Math.max(cur.probs[dgt], P[off + digitIdx[dgt]]);
        cur.conf = Math.max(cur.conf, mv);
      } else cur = null;
      prev = mi;
    }
    return { text, segs };
  }

  /* Best valid years from the reader's per-character digit probabilities.
   * Looks at every run of 4 characters (and 3, assuming a lost leading 1/2) and scores
   * every real year 1793–2026. Fixes reads like "1212" → 1919 and "932" → 1932.
   * Returns the top 2 candidates. */
  function yearCandidates(segs, minY, maxY) {
    const P = segs.map(x => x.probs), L = v => Math.log(v + 1e-6), c = {};
    const put = (y, sc) => { if (!(y in c) || sc > c[y]) c[y] = sc; };
    for (let s = 0; s + 4 <= P.length; s++) {
      const p = P.slice(s, s + 4);
      if (p.some(v => Math.max(...v) < 0.02)) continue;
      for (let y = minY; y <= maxY; y++) {
        put(y, L(p[0][(y / 1000) | 0]) + L(p[1][((y / 100) | 0) % 10]) + L(p[2][((y / 10) | 0) % 10]) + L(p[3][y % 10]));
      }
    }
    for (let s = 0; s + 3 <= P.length; s++) {
      const p = P.slice(s, s + 3);
      if (p.some(v => Math.max(...v) < 0.05)) continue;
      for (let y = minY; y <= maxY; y++) {
        put(y, -6 + L(p[0][((y / 100) | 0) % 10]) + L(p[1][((y / 10) | 0) % 10]) + L(p[2][y % 10]));
      }
    }
    return Object.entries(c).map(([y, sc]) => ({ year: +y, score: sc })).sort((a, b) => b.score - a.score).slice(0, 2);
  }

  const KEYWORDS_SPLIT = /[^A-Z0-9]+/;

  /* ---------- full scan of a square coin image ---------- */
  async function readCoin(coin, opts) {
    opts = opts || {};
    const minY = opts.minYear || 1793, maxY = opts.maxYear || 2026;
    await load(opts.onLoad);
    const S = 768;
    const base = canvas(S, S); base.getContext("2d").drawImage(coin, 0, 0, S, S);
    const years = {}, words = [];
    const addYears = (r, w) => {
      yearCandidates(r.segs, minY, maxY).forEach((c, i) => {
        if (c.score > -14) years[c.year] = (years[c.year] || 0) + w * Math.exp(c.score / 4) * (i ? 0.5 : 1);
      });
    };
    const readBoxes = async (img, w, maxSide) => {
      const boxes = (await detect(img, maxSide)).sort((a, b) => b.score - a.score).slice(0, 20);
      for (const b of boxes) {
        if (b.w < b.h * 0.8) continue;
        const ex = b.h * 0.35; // extra room left/right so thin "1"s aren't cut off
        const r = await recognize(crop(img, b.x - ex, b.y, b.w + 2 * ex, b.h));
        await tick();
        const t = r.text.toUpperCase();
        if (/[A-Z]{3,}/.test(t)) words.push(t);
        if (r.segs.length >= 3) addYears(r, w);
      }
    };
    // jobs: upright coin (plain + enhanced), then the unrolled rim strips in sections at full size
    const jobs = [];
    for (const v of [base, enhance(base, 14)]) jobs.push([v, 1, 960]);
    const strip = unroll(base, "bottom", S);
    for (let x0 = 0; x0 < strip.width; x0 += 448) jobs.push([crop(strip, x0, 0, 640, strip.height), 1, 1024]);
    for (let i = 0; i < jobs.length; i++) {
      await readBoxes(...jobs[i]);
      opts.onProgress && opts.onProgress(Math.round(((i + 1) / jobs.length) * 100));
    }
    const ranked = Object.keys(years).map(Number).sort((a, b) => years[b] - years[a]);
    return { years: ranked, scores: years, text: words.join(" ") };
  }

  /* read the date around a point the user tapped (fx, fy are 0..1 of the image).
   * Combines two views: the rim arc around the tap "unrolled" straight (for dates that
   * curve along the edge) and a close-up rotated through several angles (for straight dates). */
  async function readAt(coin, fx, fy, opts) {
    opts = opts || {};
    const minY = opts.minYear || 1793, maxY = opts.maxYear || 2026;
    await load(opts.onLoad);
    const S = 768, years = {};
    const add = (r, w) => yearCandidates(r.segs, minY, maxY).forEach((c, i) => {
      if (c.score > -16) years[c.year] = (years[c.year] || 0) + w * Math.exp(c.score / 4) * (i ? 0.5 : 1);
    });
    const steps = [];
    // 1) arc around the tap, both reading directions
    for (const mode of ["bottom", "top"]) {
      const st = arcStrip(coin, fx, fy, mode, S);
      for (const img of [st, enhance(st, 14)]) {
        steps.push(async () => {
          add(await recognize(img), 1);
          for (const b of await detect(img, 1024)) {
            const ex = b.h * 0.35;
            add(await recognize(crop(img, b.x - ex, b.y, b.w + 2 * ex, b.h)), 1);
          }
        });
      }
    }
    // 2) rotated close-up
    const base = canvas(S, S); base.getContext("2d").drawImage(coin, 0, 0, S, S);
    const box = S * 0.34, patch = crop(base, fx * S - box / 2, fy * S - box / 2, box, box);
    const big = canvas(384, 384); big.getContext("2d").drawImage(patch, 0, 0, 384, 384);
    for (const deg of [0, -30, 30, -60, 60, 90, -90]) {
      steps.push(async () => {
        const r0 = rotate(big, deg);
        for (const img of [r0, enhance(r0, 16)]) {
          for (const [y, h] of [[132, 120], [112, 160]]) add(await recognize(crop(img, 0, y, 384, h)), 0.8);
        }
      });
    }
    for (let i = 0; i < steps.length; i++) {
      await steps[i]();
      await tick();
      opts.onProgress && opts.onProgress(Math.round(((i + 1) / steps.length) * 100));
    }
    return { years: Object.keys(years).map(Number).sort((a, b) => years[b] - years[a]), scores: years };
  }

  window.CoinOCR = { load, readCoin, readAt, _internals: { detect, recognize, yearCandidates, enhance, unroll, arcStrip, rotate, crop } };
})();
