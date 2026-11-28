/* DompetKeluarga — router hash. Satu tugas: hash di URL jadi halaman di layar. */
window.DK = window.DK || {};

DK.ROUTES = ["", "pemasukan", "pengeluaran", "anggaran", "tabungan", "metodologi"];

DK.currentRoute = function () {
  var h = window.location.hash || "#/";
  var name = h.replace(/^#\/?/, "").split("?")[0];
  return DK.ROUTES.indexOf(name) >= 0 ? name : "";
};

DK.render = function () {
  var route = DK.currentRoute();
  var app = document.getElementById("app");
  app.innerHTML = DK.VIEWS[route]();
  document.querySelectorAll(".mainnav a").forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("data-route") === route);
  });
  DK.mount(route);
  window.scrollTo(0, 0);
};

window.addEventListener("hashchange", DK.render);
