/* =========================================================
   BOISEANE — Page "Vente" : affiche les annonces
   (les fonctions annoncesAPI, creerCarte... viennent de annonces.js)
   ========================================================= */

const grille   = document.querySelector(".grille-annonces");
const vide     = document.querySelector(".vide");
const filtres  = document.querySelectorAll(".filtre");
const fiche    = document.querySelector(".fiche");
const ficheFond = document.querySelector(".fiche-fond");

let toutes = [];            // toutes les annonces
let filtreActuel = "tout";

/* Ordre d'affichage : disponibles d'abord, puis réservées, puis vendues */
const ORDRE = { disponible: 0, reserve: 1, vendu: 2 };

/* ---------- Afficher la grille ---------- */
function afficher() {
  grille.innerHTML = "";
  const liste = toutes
    .filter((a) => filtreActuel === "tout" || a.categorie === filtreActuel)
    .sort((a, b) => (ORDRE[a.etat] ?? 0) - (ORDRE[b.etat] ?? 0));

  liste.forEach((a, i) => {
    const carte = creerCarte(a);
    carte.tabIndex = 0;
    carte.setAttribute("role", "button");
    carte.style.animationDelay = i * 0.07 + "s";   // les cartes arrivent l'une après l'autre
    carte.addEventListener("click", () => ouvrirFiche(a));
    carte.addEventListener("keydown", (e) => { if (e.key === "Enter") ouvrirFiche(a); });
    grille.appendChild(carte);
  });

  vide.hidden = liste.length > 0;
}

/* ---------- Filtres ---------- */
filtres.forEach((f) => {
  f.addEventListener("click", () => {
    filtreActuel = f.dataset.filtre;
    filtres.forEach((x) => x.classList.toggle("actif", x === f));
    afficher();
  });
});

/* ---------- Fiche détaillée ---------- */
function montrerPhoto(src, titre) {
  const zone = fiche.querySelector(".fiche-photo");
  zone.innerHTML = "";
  if (src) {
    const img = el("img");
    img.src = src;
    img.alt = titre;
    zone.appendChild(img);
  } else {
    const fond = el("div", "annonce-image sans-photo");
    fond.appendChild(el("span", "", "Boiseane"));
    zone.appendChild(fond);
  }
}

function ouvrirFiche(a) {
  const photos = a.photos || [];
  montrerPhoto(photos[0], a.titre);

  // Miniatures (seulement s'il y a plusieurs photos)
  const mini = fiche.querySelector(".fiche-miniatures");
  mini.innerHTML = "";
  if (photos.length > 1) {
    photos.forEach((src, i) => {
      const b = el("button");
      b.setAttribute("aria-label", "Photo " + (i + 1));
      if (i === 0) b.classList.add("actif");
      const img = el("img");
      img.src = src;
      img.alt = "";
      b.appendChild(img);
      b.addEventListener("click", () => {
        montrerPhoto(src, a.titre);
        mini.querySelectorAll("button").forEach((x) => x.classList.toggle("actif", x === b));
      });
      mini.appendChild(b);
    });
  }

  document.getElementById("fiche-cat").textContent = CATEGORIES[a.categorie] || "";
  document.getElementById("fiche-titre").textContent = a.titre;
  document.getElementById("fiche-prix").textContent = formatPrix(a.prix);
  document.getElementById("fiche-description").textContent = a.description || "";

  // Tableau des caractéristiques (on n'affiche que ce qui est rempli)
  const details = document.getElementById("fiche-details");
  details.innerHTML = "";
  [["Essence", a.essence], ["Dimensions", a.dimensions], ["État", ETATS[a.etat]]].forEach(([nom, val]) => {
    if (!val) return;
    details.appendChild(el("dt", "", nom));
    details.appendChild(el("dd", "", val));
  });

  // Bouton d'action :
  //  - vendu            → bouton grisé
  //  - lien Leboncoin   → "Voir sur Leboncoin" (nouvel onglet)
  //  - pas de lien      → "Je suis intéressé" (ouvre la messagerie avec un sujet pré-rempli)
  const contact = document.getElementById("fiche-contact");
  const dispo = a.etat !== "vendu";
  const lbc = lienLeboncoin(a.leboncoin);
  contact.classList.toggle("inactif", !dispo);
  contact.classList.toggle("fiche-contact--lbc", dispo && !!lbc);
  contact.removeAttribute("target");
  contact.removeAttribute("rel");
  if (!dispo) {
    contact.textContent = "Cette pièce a été vendue";
    contact.href = "#";
  } else if (lbc) {
    contact.textContent = "Voir l'annonce sur Leboncoin ↗";
    contact.href = lbc;
    contact.target = "_blank";
    contact.rel = "noopener noreferrer";
  } else {
    contact.textContent = "Je suis intéressé";
    contact.href = "mailto:" + CONFIG.EMAIL_CONTACT + "?subject=" + encodeURIComponent("Annonce : " + a.titre);
  }

  fiche.hidden = false;
  ficheFond.hidden = false;
  document.body.classList.add("fiche-active");
  requestAnimationFrame(() => {
    fiche.classList.add("ouvert");
    ficheFond.classList.add("ouvert");
  });
  fiche.querySelector(".fiche-fermer").focus({ preventScroll: true });
}

function fermerFiche() {
  if (fiche.hidden) return;
  fiche.classList.remove("ouvert");
  ficheFond.classList.remove("ouvert");
  setTimeout(() => {
    fiche.hidden = true;
    ficheFond.hidden = true;
    document.body.classList.remove("fiche-active");
  }, 500);
}

fiche.querySelector(".fiche-fermer").addEventListener("click", fermerFiche);
ficheFond.addEventListener("click", fermerFiche);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermerFiche(); });

/* ---------- Bouton "Toutes mes annonces sur Leboncoin" ---------- */
const profil = document.querySelector(".lien-profil");
const lienProfil = lienLeboncoin(CONFIG.PROFIL_LEBONCOIN);
if (profil && lienProfil) {
  profil.href = lienProfil;
  profil.hidden = false;
}

/* ---------- Démarrage ---------- */
annoncesAPI.lister().then((liste) => {
  toutes = liste;
  afficher();
});
