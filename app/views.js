/* DompetKeluarga — halaman. Setiap halaman me-render HTML; DK.mount menggambar
   grafik & mengikat kontrol setelah halaman dipasang. Data contoh bisa diubah pengguna. */
window.DK = window.DK || {};

DK.state = null; /* diisi main.js dari DK.HOUSEHOLD (salinan, bukan referensi) */

DK.totals = function () {
  var s = DK.state;
  var inc = DK.sum(s.income), exp = DK.sum(s.expenses);
  return { income: inc, expense: exp, left: inc - exp, rate: inc ? DK.pct(inc - exp, inc) : 0 };
};

DK.catColors = {
  "Makanan & belanja dapur": "#14532d", "Sewa kontrakan": "#c2410c", "Transportasi (motor + angkot)": "#b45309",
  "Pendidikan anak": "#1d4ed8", "Listrik, air & internet": "#0e7490", "Kesehatan": "#7c3aed",
  "Hiburan & makan di luar": "#be185d", "Pakaian": "#4d7c0f"
};

DK.expenseItems = function () {
  return DK.state.expenses.map(function (e) {
    return { label: e.label, value: e.amount, color: DK.catColors[e.label] || "#78716c", cat: e.cat };
  });
};

DK.factCard = function (f) {
  return '<div class="fact"><div class="f-num">' + DK.escapeHtml(f.num) + '</div>' +
    '<div class="f-cap">' + DK.escapeHtml(f.cap) + '</div>' +
    '<div class="f-src">Sumber: ' + DK.escapeHtml(f.src) + '</div></div>';
};

DK.VIEWS = {
  "": function () {
    var t = DK.totals();
    var cats = DK.expenseItems();
    var facts = DK.FACTS.slice(0, 3).map(DK.factCard).join("");
    return '<h1>Berapa sisa uang keluarga bulan ini?</h1>' +
      '<p class="lede">DompetKeluarga menghitung pemasukan, pengeluaran, dan tabungan keluarga Indonesia — ' +
      'lalu membandingkannya dengan angka acuan resmi, supaya anggaranmu punya patokan, bukan sekadar tebakan.</p>' +
      '<div class="kpis">' +
      '<div class="kpi"><div class="k-label">Pemasukan / bulan</div><div class="k-value">' + DK.fmt(t.income) + '</div><div class="k-sub">3 sumber · keluarga contoh</div></div>' +
      '<div class="kpi"><div class="k-label">Pengeluaran / bulan</div><div class="k-value">' + DK.fmt(t.expense) + '</div><div class="k-sub">8 pos · keluarga contoh</div></div>' +
      '<div class="kpi good"><div class="k-label">Sisa untuk ditabung</div><div class="k-value">' + DK.fmt(t.left) + '</div><div class="k-sub">Rasio tabungan ' + t.rate + '% dari pemasukan</div></div>' +
      '<div class="kpi accent"><div class="k-label">Dana darurat terkumpul</div><div class="k-value">' + DK.fmt(DK.state.goals[0].saved) + '</div><div class="k-sub">dari target ' + DK.fmt(DK.state.goals[0].target) + '</div></div>' +
      '</div>' +
      '<h2>Angka acuan nasional</h2>' +
      '<div class="facts">' + facts + '</div>' +
      '<div class="grid2">' +
      '<div class="card"><h3>Ke mana perginya uang belanja</h3><canvas id="chart-donut" class="chart"></canvas>' + DK.legendHtml(cats) + '</div>' +
      '<div class="card"><h3>Arus uang bulanan</h3><canvas id="chart-flow" class="chart"></canvas>' +
      '<p class="src">Masuk ' + DK.fmt(t.income) + ' · keluar ' + DK.fmt(t.expense) + ' · sisa ' + DK.fmt(t.left) + '.</p></div>' +
      '</div>' +
      '<div class="note"><strong>Keluarga contoh.</strong> Semua angka keluarga di situs ini adalah ilustrasi (4 orang, Jakarta, dua pencari nafkah) ' +
      'yang bisa kamu ubah di halaman Pemasukan dan Pengeluaran. Angka acuan nasionalnya nyata — sumber dan tahunnya tertulis di tiap kartu.</div>' +
      '<div class="grid3">' +
      '<div class="card"><h3>✎ Susun anggaran</h3><p>Bagi pemasukanmu dengan kaidah 50/30/20 dan lihat seberapa jauh dari patokan.</p><p><a href="#/anggaran">Buka Anggaran →</a></p></div>' +
      '<div class="card"><h3>◎ Hitung target tabungan</h3><p>Dana darurat 3–6 bulan pengeluaran, liburan, DP motor — lengkap dengan simulasinya.</p><p><a href="#/tabungan">Buka Tabungan →</a></p></div>' +
      '<div class="card"><h3>▦ Cek posisi terhadap garis kemiskinan</h3><p>Bandingkan pengeluaran per kapitamu dengan garis kemiskinan BPS per daerah.</p><p><a href="#/anggaran">Lihat perbandingan →</a></p></div>' +
      '</div>';
  },

  pemasukan: function () {
    var t = DK.totals();
    var rows = DK.state.income.map(function (r) {
      return '<tr><td>' + DK.escapeHtml(r.label) + '</td><td>' + DK.escapeHtml(r.kind) + '</td>' +
        '<td class="num">' + DK.fmt(r.amount) + '</td>' +
        '<td><button class="btn danger" data-del-income="' + r.id + '">Hapus</button></td></tr>';
    }).join("");
    return '<h1>Pemasukan keluarga</h1>' +
      '<p class="lede">Semua uang yang masuk tiap bulan — gaji, usaha, dan sumber lain. Tambah atau hapus barisnya; total dan dasbor ikut berubah.</p>' +
      '<div class="grid2">' +
      '<div class="card"><h3>Daftar pemasukan</h3><div class="tbl-wrap"><table>' +
      '<tr><th>Sumber</th><th>Jenis</th><th class="num">Per bulan</th><th></th></tr>' + rows +
      '<tr class="total"><td colspan="2">Total pemasukan</td><td class="num">' + DK.fmt(t.income) + '</td><td></td></tr>' +
      '</table></div>' +
      '<form id="add-income" class="formrow"><div><label class="f" for="ni-label">Sumber baru</label>' +
      '<input type="text" id="ni-label" placeholder="cth: Jualan online" required></div>' +
      '<div><label class="f" for="ni-amount">Nominal (Rp/bulan)</label>' +
      '<input type="number" id="ni-amount" min="0" step="1000" placeholder="500000" required></div>' +
      '<div><button class="btn" type="submit">+ Tambah</button></div></form></div>' +
      '<div class="card"><h3>Komposisi pemasukan</h3><canvas id="chart-income" class="chart"></canvas>' +
      '<p class="src">Gaji ayah pada contoh ini setara UMP Jakarta 2025; gaji ibu setara rata-rata upah buruh nasional.</p></div>' +
      '</div>' +
      '<h2>Patokan upah di Indonesia</h2>' +
      '<div class="facts">' + DK.factCard(DK.FACTS[3]) + DK.factCard(DK.FACTS[4]) + DK.factCard(DK.FACTS[8]) + '</div>' +
      '<div class="card"><h3>Rata-rata upah menurut jenis pekerja</h3><canvas id="chart-wages" class="chart"></canvas>' +
      '<p class="src">Sumber: BPS, Keadaan Pekerja di Indonesia Agustus 2024 (Sakernas).</p></div>';
  },

  pengeluaran: function () {
    var t = DK.totals();
    var filter = DK.expenseFilter || "Semua";
    var cats = ["Semua", "Kebutuhan", "Keinginan"];
    var chips = cats.map(function (c) {
      return '<button class="chip' + (c === filter ? " on" : "") + '" data-filter="' + c + '">' + c + '</button>';
    }).join("");
    var list = DK.state.expenses.filter(function (e) { return filter === "Semua" || e.cat === filter; });
    var rows = list.map(function (r) {
      return '<tr><td>' + DK.escapeHtml(r.label) + '</td><td>' + DK.escapeHtml(r.cat) + '</td>' +
        '<td class="num">' + DK.fmt(r.amount) + '</td><td class="num">' + DK.pct(r.amount, t.expense) + '%</td>' +
        '<td><button class="btn danger" data-del-expense="' + r.id + '">Hapus</button></td></tr>';
    }).join("");
    var shown = DK.sum(list);
    return '<h1>Pengeluaran keluarga</h1>' +
      '<p class="lede">Delapan pos belanja keluarga contoh. Saring per kategori, tambah pos baru, atau hapus yang tidak relevan — grafik dan total langsung menyesuaikan.</p>' +
      '<div class="chips" role="group" aria-label="Saring kategori">' + chips + '</div>' +
      '<div class="grid2">' +
      '<div class="card"><h3>Pos pengeluaran' + (filter !== "Semua" ? " — " + filter : "") + '</h3><div class="tbl-wrap"><table>' +
      '<tr><th>Pos</th><th>Kategori</th><th class="num">Per bulan</th><th class="num">Porsi</th><th></th></tr>' + rows +
      '<tr class="total"><td colspan="2">Ditampilkan</td><td class="num">' + DK.fmt(shown) + '</td><td class="num">' + DK.pct(shown, t.expense) + '%</td><td></td></tr>' +
      '<tr class="total"><td colspan="2">Total semua pengeluaran</td><td class="num">' + DK.fmt(t.expense) + '</td><td class="num">100%</td><td></td></tr>' +
      '</table></div>' +
      '<form id="add-expense" class="formrow"><div><label class="f" for="ne-label">Pos baru</label>' +
      '<input type="text" id="ne-label" placeholder="cth: Langganan streaming" required></div>' +
      '<div><label class="f" for="ne-cat">Kategori</label><select id="ne-cat"><option>Kebutuhan</option><option>Keinginan</option></select></div>' +
      '<div><label class="f" for="ne-amount">Nominal (Rp/bulan)</label>' +
      '<input type="number" id="ne-amount" min="0" step="1000" placeholder="150000" required></div>' +
      '<div><button class="btn" type="submit">+ Tambah</button></div></form></div>' +
      '<div class="card"><h3>Pengeluaran per pos</h3><canvas id="chart-expense" class="chart"></canvas>' +
      '<p class="src">Makanan adalah pos terbesar keluarga contoh (Rp2,4 juta) — sejalan dengan Susenas: rata-rata rumah tangga Indonesia menghabiskan 50,10% anggaran untuk makanan (BPS, Maret 2024).</p></div>' +
      '</div>';
  },

  anggaran: function () {
    var t = DK.totals();
    var inc = DK.budgetIncome || t.income;
    var target = DK.split503020(inc);
    var byCat = DK.byCategory(DK.state.expenses);
    var needs = byCat["Kebutuhan"] || 0, wants = byCat["Keinginan"] || 0;
    function line(label, actual, goal, cls) {
      var p = DK.pct(actual, inc);
      var over = actual > goal;
      return '<div class="budget-line"><div class="bl-head"><span>' + label + '</span><span><b>' + DK.fmt(actual) + '</b> · ' + p + '% dari pemasukan</span></div>' +
        '<div class="bar-track"><div class="bar-fill ' + cls + '" style="width:' + Math.min(100, p) + '%"></div></div>' +
        '<div class="bar-row"><span>Target 50/30/20: ' + DK.fmt(goal) + '</span><span class="pct">' + (over ? "▲ melebihi target " + DK.fmt(actual - goal) : "✓ dalam target") + '</span></div></div>';
    }
    return '<h1>Anggaran bulanan 50/30/20</h1>' +
      '<p class="lede">Kaidah umum perencana keuangan: 50% pemasukan untuk kebutuhan, 30% untuk keinginan, 20% untuk tabungan. ' +
      'Masukkan pemasukanmu dan lihat seberapa jauh anggaran keluarga contoh dari patokan itu.</p>' +
      '<div class="card"><h3>Hitung dari pemasukanmu</h3>' +
      '<div class="formrow"><div><label class="f" for="bi-income">Pemasukan per bulan (Rp)</label>' +
      '<input type="number" id="bi-income" min="0" step="100000" value="' + inc + '"></div>' +
      '<div><button class="btn" id="bi-apply">Hitung ulang</button> <button class="btn ghost" id="bi-reset">Pakai contoh</button></div></div>' +
      '<p class="src">Target dihitung dari angka yang kamu masukkan; aktual dari pos keluarga contoh di halaman Pengeluaran.</p></div>' +
      '<div class="card"><h3>Kebutuhan vs keinginan vs tabungan</h3>' +
      line("Kebutuhan — makanan, sewa, transport, pendidikan, listrik, kesehatan", needs, target.needs, needs > target.needs ? "red" : "") +
      line("Keinginan — hiburan, makan di luar, pakaian", wants, target.wants, wants > target.wants ? "amber" : "terra") +
      line("Tabungan — sisa pemasukan", t.left, target.saving, t.left < target.saving ? "amber" : "") +
      '<div class="note"><strong>Bacaan:</strong> keluarga contoh memakai 68,9% pemasukan untuk kebutuhan — di atas patokan 50%. ' +
      'Itu wajar untuk rumah tangga berpenghasilan sekitar UMP: menurut Susenas Maret 2024, rata-rata rumah tangga Indonesia menghabiskan 50,10% untuk makanan saja (BPS).</div></div>' +
      '<h2>Garis kemiskinan: patokan bawah anggaran</h2>' +
      '<div class="grid2"><div class="card"><h3>Garis kemiskinan per kapita / bulan</h3><canvas id="chart-gk" class="chart"></canvas>' +
      '<p class="src">Sumber: BPS, Profil Kemiskinan September 2024 (BRS 15 Jan 2025). Garis nasional Rp595.242 = makanan Rp443.433 + bukan makanan Rp151.809.</p></div>' +
      '<div class="card"><h3>Apa artinya buat anggaranmu?</h3>' +
      '<p>Keluarga contoh 4 orang membelanjakan ' + DK.fmt(Math.round(t.expense / 4)) + ' per orang per bulan — ' +
      'sekitar ' + Math.round((t.expense / 4) / 595242 * 10) / 10 + '× garis kemiskinan nasional. Rumah tangga dengan 4,71 anggota ' +
      'punya garis kemiskinan rata-rata Rp2.803.590 per bulan (BPS, Sep 2024).</p>' +
      '<p>Tingkat kemiskinan nasional 8,57% (24,06 juta jiwa) pada September 2024 — terendah sejak 1960 (BPS).</p></div></div>';
  },

  tabungan: function () {
    var t = DK.totals();
    var goals = DK.state.goals.map(function (g) {
      var p = DK.pct(g.saved, g.target);
      var left = g.target - g.saved;
      var months = DK.monthsToGoal(g.target, g.saved, Math.max(0, t.left), 4);
      return '<div class="card"><h3>' + DK.escapeHtml(g.label) + '</h3>' +
        '<div class="big">' + DK.fmt(g.saved) + ' <span style="font-size:15px;color:var(--muted);font-weight:600">/ ' + DK.fmt(g.target) + '</span></div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, p) + '%"></div></div>' +
        '<div class="bar-row"><span>Sisa ' + DK.fmt(left) + '</span><span class="pct">' + p + '%</span></div>' +
        '<p class="src">Dengan sisa bulanan ' + DK.fmt(Math.max(0, t.left)) + ': tercapai dalam ±' + (months === Infinity ? "— (sisa bulanan 0)" : months + " bulan") + ' (asumsi bunga 4%/tahun).</p></div>';
    }).join("");
    var months6 = DK.EMERGENCY_MONTHS[1];
    var target6 = t.expense * months6, target3 = t.expense * 3;
    return '<h1>Tabungan &amp; target</h1>' +
      '<p class="lede">Tiga target keluarga contoh — dana darurat, liburan, dan DP motor — plus kalkulator yang menghitung sendiri ' +
      'berapa bulan lagi tiap target tercapai dari sisa bulananmu.</p>' +
      '<div class="grid3">' + goals + '</div>' +
      '<h2>Dana darurat: berapa bulan pengeluaran?</h2>' +
      '<div class="grid2"><div class="card"><h3>Target dana darurat</h3>' +
      '<p>Pengeluaran keluarga contoh ' + DK.fmt(t.expense) + '/bulan.</p>' +
      '<div class="budget-line"><div class="bl-head"><span>3 bulan pengeluaran</span><span><b>' + DK.fmt(target3) + '</b></span></div>' +
      '<div class="bar-track"><div class="bar-fill amber" style="width:' + Math.min(100, DK.pct(DK.state.goals[0].saved, target3)) + '%"></div></div>' +
      '<div class="bar-row"><span>Terkumpul ' + DK.fmt(DK.state.goals[0].saved) + '</span><span class="pct">' + DK.pct(DK.state.goals[0].saved, target3) + '%</span></div></div>' +
      '<div class="budget-line"><div class="bl-head"><span>6 bulan pengeluaran</span><span><b>' + DK.fmt(target6) + '</b></span></div>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, DK.pct(DK.state.goals[0].saved, target6)) + '%"></div></div>' +
      '<div class="bar-row"><span>Terkumpul ' + DK.fmt(DK.state.goals[0].saved) + '</span><span class="pct">' + DK.pct(DK.state.goals[0].saved, target6) + '%</span></div></div>' +
      '<p class="src">Kaidah umum perencana keuangan: simpan 3–6 bulan pengeluaran sebagai dana darurat — bukan statistik, melainkan patokan praktis.</p></div>' +
      '<div class="card"><h3>Simulasi menabung</h3>' +
      '<div class="formrow"><div><label class="f" for="sv-monthly">Setoran per bulan (Rp)</label>' +
      '<input type="number" id="sv-monthly" min="0" step="100000" value="' + Math.max(0, t.left) + '"></div>' +
      '<div><label class="f" for="sv-rate">Bunga simpanan (%/tahun)</label>' +
      '<input type="number" id="sv-rate" min="0" max="20" step="0.25" value="4"></div></div>' +
      '<p class="src">Bunga 4% adalah asumsi contoh yang bisa diubah. Sebagai acuan, BI-Rate November 2026 sebesar 6,00% (Bank Indonesia) — itu suku bunga acuan, bukan bunga tabungan.</p>' +
      '<canvas id="chart-proj" class="chart"></canvas>' +
      '<p class="src" id="sv-note"></p></div></div>';
  },

  metodologi: function () {
    var rows = DK.FACTS.map(function (f) {
      return '<tr><td>' + DK.escapeHtml(f.num) + '</td><td>' + DK.escapeHtml(f.cap) + '</td><td>' + DK.escapeHtml(f.src) + '</td></tr>';
    }).join("");
    return '<h1>Metodologi &amp; sumber</h1>' +
      '<p class="lede">Setiap angka acuan di situs ini bisa dilacak ke publikasi aslinya. Keluarga contoh diberi label "contoh" di semua halaman — ' +
      'angka itu ilustrasi yang bisa diubah, bukan hasil survei.</p>' +
      '<h2>Semua angka acuan</h2>' +
      '<div class="card"><div class="tbl-wrap"><table>' +
      '<tr><th>Angka</th><th>Artinya</th><th>Sumber &amp; tahun</th></tr>' + rows +
      '</table></div></div>' +
      '<h2>Cara membaca</h2>' +
      '<div class="grid2"><div class="card"><h3>Kaidah 50/30/20</h3>' +
      '<p>Patokan umum perencana keuangan: 50% pemasukan untuk kebutuhan, 30% keinginan, 20% tabungan. ' +
      'Bukan aturan BPS — patokan praktis yang dipakai halaman Anggaran untuk menilai posisimu.</p></div>' +
      '<div class="card"><h3>Dana darurat 3–6 bulan</h3>' +
      '<p>Patokan umum: simpan 3–6 bulan pengeluaran. Keluarga dengan satu pencari nafkah atau penghasilan tidak tetap ' +
      'umumnya mengambil ujung 6 bulan. Juga bukan statistik — patokan praktis.</p></div></div>' +
      '<h2>Yang tidak diklaim situs ini</h2>' +
      '<div class="card"><p>DompetKeluarga bukan penasihat keuangan dan tidak menyimpan datamu — semua perubahan hanya tersimpan di memori browser selama halaman dibuka. ' +
      'Angka "keluarga contoh" dibulatkan dari acuan nasional (misalnya gaji ayah setara UMP Jakarta 2025) agar mudah diikuti, dan selalu diberi label contoh. ' +
      'Untuk keputusan keuangan besar, konsultasikan dengan perencana keuangan berlisensi.</p></div>';
  }
};

/* Menggambar grafik & mengikat kontrol halaman yang sedang tampil. */
DK.mount = function (route) {
  var t = DK.totals();
  function draw(id, fn) {
    var c = document.getElementById(id);
    if (c) fn(c);
  }
  if (route === "") {
    draw("chart-donut", function (c) { DK.donutChart(c, DK.expenseItems(), "per bulan"); });
    draw("chart-flow", function (c) {
      DK.barChart(c, [
        { label: "Pemasukan", value: t.income, color: "#14532d" },
        { label: "Pengeluaran", value: t.expense, color: "#c2410c" },
        { label: "Sisa", value: Math.max(0, t.left), color: "#b45309" }
      ]);
    });
  }
  if (route === "pemasukan") {
    draw("chart-income", function (c) {
      DK.barChart(c, DK.state.income.map(function (r, i) {
        return { label: r.label.split(" (")[0], value: r.amount, color: DK.PALETTE[i % DK.PALETTE.length] };
      }));
    });
    draw("chart-wages", function (c) { DK.hbarChart(c, DK.WAGES); });
  }
  if (route === "pengeluaran") {
    draw("chart-expense", function (c) { DK.barChart(c, DK.expenseItems()); });
  }
  if (route === "anggaran") {
    draw("chart-gk", function (c) { DK.hbarChart(c, DK.POVERTY_LINE); });
  }
  if (route === "tabungan") {
    var renderProj = function () {
      var m = parseInt(document.getElementById("sv-monthly").value, 10) || 0;
      var r = parseFloat(document.getElementById("sv-rate").value) || 0;
      var series = DK.projectSavings(DK.state.goals[0].saved, m, r, 12);
      draw("chart-proj", function (c) {
        DK.barChart(c, series.map(function (v, i) {
          return { label: "Bln " + i, value: v, color: i === 0 ? "#78716c" : "#14532d" };
        }), { height: 220 });
      });
      var note = document.getElementById("sv-note");
      if (note) {
        var months = DK.monthsToGoal(DK.state.goals[0].target, DK.state.goals[0].saved, m, r);
        note.textContent = "Menabung " + DK.fmt(m) + "/bulan dengan bunga " + r + "%/tahun: dana darurat " +
          DK.fmt(DK.state.goals[0].target) + " tercapai dalam ±" + (months === Infinity ? "— (setoran 0)" : months + " bulan") +
          ". Proyeksi 12 bulan di atas: " + DK.fmt(series[12]) + ".";
      }
    };
    renderProj();
    ["sv-monthly", "sv-rate"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", renderProj);
    });
  }
};
