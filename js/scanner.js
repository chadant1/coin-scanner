/* Coin Scanner — camera capture, color analysis and on-device text reading (OCR).
 * Everything runs on the phone. Text reading lives in coinocr.js.
 */
(function () {
  let stream = null, track = null;

  /* ---------- camera ---------- */
  async function startCamera(video) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("no-camera-api");
    stopCamera();
    stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1440 } }
    });
    video.srcObject = stream;
    try { await video.play(); } catch (e) { /* autoplay quirks */ }
    track = stream.getVideoTracks()[0];
    let torch = false;
    try { torch = !!(track.getCapabilities && track.getCapabilities().torch); } catch (e) {}
    return { torch };
  }

  function stopCamera() {
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null; track = null;
  }

  async function setTorch(on) {
    if (!track) return false;
    try { await track.applyConstraints({ advanced: [{ torch: on }] }); return true; } catch (e) { return false; }
  }

  function cropSquare(src, sw, sh, cx, cy, side, out) {
    out = out || 1024;
    const c = document.createElement("canvas");
    c.width = c.height = out;
    const g = c.getContext("2d");
    g.fillStyle = "#000"; g.fillRect(0, 0, out, out);
    g.drawImage(src, cx - side / 2, cy - side / 2, side, side, 0, 0, out, out);
    return c;
  }

  /* The on-screen ring covers 80% of the square preview (object-fit: cover). */
  function captureFromVideo(video) {
    const w = video.videoWidth, h = video.videoHeight;
    if (!w || !h) throw new Error("camera-not-ready");
    const side = Math.min(w, h) * 0.8;
    return cropSquare(video, w, h, w / 2, h / 2, side);
  }

  async function loadImageFile(file) {
    if (window.createImageBitmap) {
      try { return await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (e) {}
    }
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  /* For uploaded photos: find the coin by contrast against the background and crop to it. */
  async function captureFromFile(file) {
    const img = await loadImageFile(file);
    const w = img.width || img.naturalWidth, h = img.height || img.naturalHeight;
    const s = 200, scale = s / Math.max(w, h);
    const tw = Math.max(1, Math.round(w * scale)), th = Math.max(1, Math.round(h * scale));
    const t = document.createElement("canvas"); t.width = tw; t.height = th;
    const g = t.getContext("2d"); g.drawImage(img, 0, 0, tw, th);
    const d = g.getImageData(0, 0, tw, th).data;
    // background = average of the border pixels
    let br = 0, bg = 0, bb = 0, bn = 0;
    for (let x = 0; x < tw; x++) for (const y of [0, 1, th - 2, th - 1]) { const i = (y * tw + x) * 4; br += d[i]; bg += d[i + 1]; bb += d[i + 2]; bn++; }
    for (let y = 0; y < th; y++) for (const x of [0, 1, tw - 2, tw - 1]) { const i = (y * tw + x) * 4; br += d[i]; bg += d[i + 1]; bb += d[i + 2]; bn++; }
    br /= bn; bg /= bn; bb /= bn;
    const xs = [], ys = [];
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
      const i = (y * tw + x) * 4;
      const dist = Math.abs(d[i] - br) + Math.abs(d[i + 1] - bg) + Math.abs(d[i + 2] - bb);
      if (dist > 70) { xs.push(x); ys.push(y); }
    }
    let cx = w / 2, cy = h / 2, side = Math.min(w, h) * 0.95;
    if (xs.length > tw * th * 0.05) {
      xs.sort((a, b) => a - b); ys.sort((a, b) => a - b);
      const p = a => a[Math.floor(a.length * 0.02)], q = a => a[Math.floor(a.length * 0.98)];
      const x0 = p(xs) / scale, x1 = q(xs) / scale, y0 = p(ys) / scale, y1 = q(ys) / scale;
      const bw = x1 - x0, bh = y1 - y0;
      const ratio = bw / Math.max(1, bh);
      if (bw > w * 0.15 && bh > h * 0.15 && ratio > 0.6 && ratio < 1.6) {
        cx = (x0 + x1) / 2; cy = (y0 + y1) / 2; side = Math.max(bw, bh) * 1.06;
      }
    }
    return cropSquare(img, w, h, cx, cy, side);
  }

  /* ---------- color ---------- */
  function analyzeColor(canvas) {
    const s = 128;
    const t = document.createElement("canvas"); t.width = t.height = s;
    const g = t.getContext("2d"); g.drawImage(canvas, 0, 0, s, s);
    const d = g.getImageData(0, 0, s, s).data;
    let r = 0, gg = 0, b = 0, n = 0;
    const c = s / 2, rad = s * 0.42;
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const dx = x - c, dy = y - c;
      if (dx * dx + dy * dy > rad * rad) continue;
      const i = (y * s + x) * 4;
      const R = d[i], G = d[i + 1], B = d[i + 2];
      const l = 0.299 * R + 0.587 * G + 0.114 * B;
      if (l < 35 || l > 238) continue;
      r += R; gg += G; b += B; n++;
    }
    if (!n) return { metal: null, rgb: [0, 0, 0], hue: 0, sat: 0 };
    r /= n; gg /= n; b /= n;
    const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
    const sat = mx === 0 ? 0 : (mx - mn) / mx;
    let hue = 0;
    if (mx !== mn) {
      if (mx === r) hue = 60 * (((gg - b) / (mx - mn)) % 6);
      else if (mx === gg) hue = 60 * ((b - r) / (mx - mn) + 2);
      else hue = 60 * ((r - gg) / (mx - mn) + 4);
    }
    if (hue < 0) hue += 360;
    let metal;
    if (sat < 0.17) metal = "silver";
    else if (hue < 36 || hue > 340) metal = "copper";
    else if (hue < 62) metal = sat > 0.24 ? "gold" : "silver";
    else metal = "silver";
    return { metal, rgb: [r, gg, b].map(Math.round), hue: Math.round(hue), sat: +sat.toFixed(2) };
  }

  /* ---------- interpret text ---------- */
  function ngrams(s, n) { const out = []; for (let i = 0; i + n <= s.length; i++) out.push(s.slice(i, i + n)); return out; }

  function fuzzyHas(letters, word) {
    const k = word.replace(/[^A-Z0-9]/g, "");
    if (!k) return false;
    if (letters.includes(k)) return true;
    if (k.length < 6) return false;
    const grams = ngrams(k, 4);
    const hit = grams.filter(gm => letters.includes(gm)).length;
    return hit / grams.length >= 0.55;
  }

  function parseText(text, keywordList) {
    const up = (text || "").toUpperCase();
    const counts = {};
    const tokens = up.split(/[^0-9A-Z]+/);
    for (let tok of tokens) {
      if (tok.length !== 4) continue;
      const digits = (tok.match(/[0-9]/g) || []).length;
      if (digits < 2 || !/^[12IL]/.test(tok)) continue;
      tok = tok.replace(/O/g, "0").replace(/[IL]/g, "1").replace(/S/g, "5").replace(/B/g, "8").replace(/Z/g, "2");
      if (!/^\d{4}$/.test(tok)) continue;
      const y = +tok;
      if (y >= 1776 && y <= 2026 && (y >= 1793 || y === 1776)) counts[y] = (counts[y] || 0) + 1;
    }
    const years = Object.keys(counts).map(Number).sort((a, b) => counts[b] - counts[a] || b - a);
    const letters = up.replace(/[^A-Z0-9]/g, "");
    const words = keywordList.filter(w => fuzzyHas(letters, w));
    return { years, words, letters };
  }

  window.Scanner = { startCamera, stopCamera, setTorch, captureFromVideo, captureFromFile, analyzeColor, parseText };
})();
