/* DompetKeluarga — hitung & format uang. Satu tugas: angka jadi rupiah dan rencana jadi bulan. */
window.DK = window.DK || {};

DK.fmt = function (n) {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

DK.fmtShort = function (n) {
  if (n >= 1000000) return "Rp" + (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
  if (n >= 1000) return "Rp" + (n / 1000).toLocaleString("id-ID", { maximumFractionDigits: 0 }) + " rb";
  return DK.fmt(n);
};

DK.pct = function (part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
};

DK.sum = function (rows) {
  return rows.reduce(function (t, r) { return t + r.amount; }, 0);
};

DK.byCategory = function (rows) {
  var out = {};
  rows.forEach(function (r) {
    out[r.cat] = (out[r.cat] || 0) + r.amount;
  });
  return out;
};

/* Pembagian 50/30/20 dari satu angka pemasukan. */
DK.split503020 = function (income) {
  var r = window.DK.RULE_503020;
  return {
    needs: Math.round(income * r.needs / 100),
    wants: Math.round(income * r.wants / 100),
    saving: Math.round(income * r.saving / 100)
  };
};

/* Berapa bulan sampai target tercapai, menabung tetap tiap bulan dengan bunga tahunan. */
DK.monthsToGoal = function (target, saved, monthly, annualRatePct) {
  var left = target - saved;
  if (left <= 0) return 0;
  if (monthly <= 0) return Infinity;
  var m = annualRatePct / 100 / 12;
  if (m <= 0) return Math.ceil(left / monthly);
  var months = Math.log(1 + (left * m) / monthly) / Math.log(1 + m);
  return Math.ceil(months);
};

/* Saldo setelah n bulan menabung tetap dengan bunga tahunan (bunga majemuk bulanan). */
DK.projectSavings = function (saved, monthly, annualRatePct, months) {
  var m = annualRatePct / 100 / 12;
  var bal = saved;
  var series = [Math.round(bal)];
  for (var i = 0; i < months; i++) {
    bal = bal * (1 + m) + monthly;
    series.push(Math.round(bal));
  }
  return series;
};

DK.escapeHtml = function (s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
};
