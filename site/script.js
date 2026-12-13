// Lydion — interactions de la maquette (100 % côté navigateur, aucune API)
(function () {
  "use strict";

  // Année du pied de page
  var annee = document.getElementById("annee");
  if (annee) annee.textContent = String(new Date().getFullYear());

  // Révélation douce au défilement
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
    // Filet de sécurité : tout devient visible, même si l'observer ne se déclenche pas
    window.setTimeout(function () {
      reveals.forEach(function (el) { el.classList.add("visible"); });
    }, 1500);
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Curseur avant / après
  var compare = document.getElementById("compare");
  var range = document.getElementById("compare-range");
  function setCompare(value) {
    if (compare) compare.style.setProperty("--pos", value + "%");
  }
  if (range) {
    setCompare(range.value);
    range.addEventListener("input", function () { setCompare(range.value); });
  }

  // Formulaire-maquette : compose la demande, sans simuler d'envoi
  var form = document.getElementById("form-demande");
  var output = document.getElementById("form-output");
  var resultat = document.getElementById("f-resultat");
  var copyBtn = document.getElementById("btn-copier");
  var copyStatus = document.getElementById("copy-status");

  function valeur(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nom = valeur("f-nom");
      var commerce = valeur("f-commerce");
      if (!nom || !commerce) {
        copyStatus.textContent = "";
        if (output) output.hidden = true;
        var manquant = !nom ? document.getElementById("f-nom") : document.getElementById("f-commerce");
        if (manquant) {
          manquant.setAttribute("aria-invalid", "true");
          manquant.focus();
        }
        return;
      }
      var lignes = [
        "Bonjour Jules,",
        "",
        "Je m’appelle " + nom + " et je tiens « " + commerce + " » (" + valeur("f-type") + (valeur("f-ville") ? ", à " + valeur("f-ville") : "") + ").",
        "Je souhaite une maquette de site vitrine dans le cadre de l’offre de lancement Lydion à 200 €."
      ];
      var message = valeur("f-message");
      if (message) lignes.push("", "Ce que j’aimerais sur mon site : " + message);
      var contact = valeur("f-contact");
      if (contact) lignes.push("", "Vous pouvez me répondre ici : " + contact);
      lignes.push("", "Merci !");
      if (resultat) resultat.value = lignes.join("\n");
      if (output) {
        output.hidden = false;
        output.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (copyStatus) copyStatus.textContent = "Votre demande est composée ci-dessus. Copiez-la pour l’envoyer dès que les coordonnées de réception seront branchées.";
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!resultat) return;
      function fait() { if (copyStatus) copyStatus.textContent = "Demande copiée. Il ne reste plus qu’à la coller dans votre message."; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(resultat.value).then(fait, function () {
          resultat.select();
          document.execCommand("copy");
          fait();
        });
      } else {
        resultat.select();
        document.execCommand("copy");
        fait();
      }
    });
  }
})();
