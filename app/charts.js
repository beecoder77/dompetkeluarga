/* DompetKeluarga — grafik kanvas sendiri (batang & donat). Tanpa pustaka, tanpa jaringan. */
window.DK = window.DK || {};

DK.PALETTE = ["#14532d", "#c2410c", "#b45309", "#1d4ed8", "#0e7490", "#7c3aed", "#be185d", "#4d7c0f"];

DK.setupCanvas = function (canvas, heightCss) {
  var dpr = window.devicePixelRatio || 1;
  var w = canvas.clientWidth || 640;
  var h = heightCss || 260;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = h + "px";
  var ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  return { ctx: ctx, w: w, h: h };
};

/* Grafik batang vertikal. items: [{label, value}], opts: {unit, color, max}. */
DK.barChart = function (canvas, items, opts) {
  opts = opts || {};
  var box = DK.setupCanvas(canvas, opts.height || 260);
  var ctx = box.ctx, W = box.w, H = box.h;
  var padL = 8, padB = 34, padT = 26, padR = 8;
  var max = opts.max || Math.max.apply(null, items.map(function (i) { return i.value; })) * 1.08;
  var plotW = W - padL - padR, plotH = H - padT - padB;
  var slot = plotW / items.length;
  var barW = Math.min(64, slot * 0.62);
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = "#e7ddd0";
  ctx.beginPath(); ctx.moveTo(padL, padT + plotH); ctx.lineTo(W - padR, padT + plotH); ctx.stroke();
  items.forEach(function (it, i) {
    var bh = (it.value / max) * plotH;
    var x = padL + slot * i + (slot - barW) / 2;
    var y = padT + plotH - bh;
    ctx.fillStyle = it.color || DK.PALETTE[i % DK.PALETTE.length];
    ctx.fillRect(x, y, barW, bh);
    ctx.fillStyle = "#1c1917";
    ctx.textAlign = "center";
    if (items.length <= 8 || i % 3 === 0) {
      ctx.fillText(DK.fmtShort(it.value), x + barW / 2, Math.max(12, y - 6));
    }
    ctx.fillStyle = "#57534e";
    var label = it.label.length > 14 ? it.label.slice(0, 13) + "…" : it.label;
    ctx.fillText(label, x + barW / 2, H - 18);
    if (it.sub) {
      ctx.fillStyle = "#a8a29e";
      ctx.fillText(it.sub, x + barW / 2, H - 5);
    }
  });
};

/* Grafik batang horizontal — cocok untuk perbandingan antar daerah/kelompok. */
DK.hbarChart = function (canvas, items, opts) {
  opts = opts || {};
  var rowH = 34;
  var box = DK.setupCanvas(canvas, items.length * rowH + 34);
  var ctx = box.ctx, W = box.w, H = box.h;
  var padL = 150, padR = 90, padT = 8;
  var max = opts.max || Math.max.apply(null, items.map(function (i) { return i.value; })) * 1.05;
  var plotW = W - padL - padR;
  ctx.clearRect(0, 0, W, H);
  items.forEach(function (it, i) {
    var y = padT + i * rowH;
    var bw = (it.value / max) * plotW;
    ctx.fillStyle = "#57534e";
    ctx.textAlign = "right";
    ctx.fillText(it.label, padL - 8, y + 14);
    ctx.fillStyle = it.color || DK.PALETTE[i % DK.PALETTE.length];
    ctx.fillRect(padL, y, Math.max(2, bw), 18);
    ctx.fillStyle = "#1c1917";
    ctx.textAlign = "left";
    ctx.fillText(DK.fmt(it.value), padL + bw + 8, y + 14);
  });
};

/* Donat: items [{label, value, color}]. Angka tengah = total. */
DK.donutChart = function (canvas, items, centerLabel) {
  var box = DK.setupCanvas(canvas, 240);
  var ctx = box.ctx, W = box.w, H = box.h;
  var cx = 120, cy = 120, rOuter = 92, rInner = 58;
  var total = items.reduce(function (t, i) { return t + i.value; }, 0);
  var a = -Math.PI / 2;
  ctx.clearRect(0, 0, W, H);
  items.forEach(function (it, i) {
    var sweep = (it.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.fillStyle = it.color || DK.PALETTE[i % DK.PALETTE.length];
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rOuter, a, a + sweep);
    ctx.closePath();
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.fillStyle = "#fffdf7";
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1c1917";
  ctx.textAlign = "center";
  ctx.font = "700 15px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText(DK.fmtShort(total), cx, cy - 2);
  ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  ctx.fillStyle = "#78716c";
  ctx.fillText(centerLabel || "total/bulan", cx, cy + 16);
};

DK.legendHtml = function (items) {
  return '<div class="legend">' + items.map(function (it, i) {
    return '<span><i style="background:' + (it.color || DK.PALETTE[i % DK.PALETTE.length]) + '"></i>' +
      DK.escapeHtml(it.label) + ' — ' + DK.fmt(it.value) + '</span>';
  }).join("") + '</div>';
};
