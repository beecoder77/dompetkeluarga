/* DompetKeluarga — boot & interaksi. Satu tugas: state contoh jadi hidup
   (tambah/hapus baris, saring kategori, hitung ulang anggaran). */
window.DK = window.DK || {};

(function () {
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  DK.state = clone(DK.HOUSEHOLD);
  DK.expenseFilter = "Semua";
  DK.budgetIncome = null;
  var seq = 100;

  function rerender() { DK.render(); }

  function nextId(prefix) { seq += 1; return prefix + seq; }

  document.addEventListener("submit", function (ev) {
    var form = ev.target;
    if (form.id === "add-income") {
      ev.preventDefault();
      var label = document.getElementById("ni-label").value.trim();
      var amount = parseInt(document.getElementById("ni-amount").value, 10);
      if (!label || !(amount > 0)) return;
      DK.state.income.push({ id: nextId("g"), label: label, amount: amount, kind: "lainnya" });
      rerender();
    }
    if (form.id === "add-expense") {
      ev.preventDefault();
      var elabel = document.getElementById("ne-label").value.trim();
      var cat = document.getElementById("ne-cat").value;
      var eamount = parseInt(document.getElementById("ne-amount").value, 10);
      if (!elabel || !(eamount > 0)) return;
      DK.state.expenses.push({ id: nextId("e"), label: elabel, amount: eamount, cat: cat });
      rerender();
    }
  });

  document.addEventListener("click", function (ev) {
    var delInc = ev.target.closest("[data-del-income]");
    if (delInc) {
      DK.state.income = DK.state.income.filter(function (r) { return r.id !== delInc.getAttribute("data-del-income"); });
      rerender();
      return;
    }
    var delExp = ev.target.closest("[data-del-expense]");
    if (delExp) {
      DK.state.expenses = DK.state.expenses.filter(function (r) { return r.id !== delExp.getAttribute("data-del-expense"); });
      rerender();
      return;
    }
    var chip = ev.target.closest("[data-filter]");
    if (chip) {
      DK.expenseFilter = chip.getAttribute("data-filter");
      rerender();
      return;
    }
    if (ev.target.id === "bi-apply") {
      var v = parseInt(document.getElementById("bi-income").value, 10);
      if (v > 0) { DK.budgetIncome = v; rerender(); }
      return;
    }
    if (ev.target.id === "bi-reset") {
      DK.budgetIncome = null;
      rerender();
    }
  });

  DK.render();
})();
