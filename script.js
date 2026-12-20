(function () {
  var publicCible = "";
  var format = "";
  var sortie = document.getElementById("finder-resultat");
  var lien = document.getElementById("finder-lien");
  function maj() {
    if (!publicCible || !format) {
      sortie.textContent = "Répondez aux deux questions pour voir la formation conseillée.";
      return;
    }
    var page = "./formation-objets.html";
    var nom = "Formation Objets";
    if (publicCible === "lieu") {
      page = "./formation-appartements.html";
      nom = "Formation Appartements";
    }
    if (publicCible === "accueil") {
      page = "./formation-hotels.html";
      nom = "Formation Hotels et restaurants";
    }
    sortie.textContent = "Formation conseillée : " + nom + ", " + format + ". Dates et places : sur demande.";
    lien.href = page;
    lien.hidden = false;
  }
  document.querySelectorAll("[data-public]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-public]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      publicCible = btn.getAttribute("data-public");
      maj();
    });
  });
  document.querySelectorAll("[data-format]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-format]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      format = btn.getAttribute("data-format");
      maj();
    });
  });
})();
