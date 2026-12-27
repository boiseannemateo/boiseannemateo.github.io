/* =========================================================
   BOISEANE — Page "Logiciel"
   ---------------------------------------------------------
   👉 Pour modifier les textes, versions ou fichiers :
      change seulement l'objet LOGICIELS ci-dessous.
   👉 Les fichiers à télécharger vont dans le dossier
      "telechargements/" (à créer), avec les noms indiqués.
   ========================================================= */
const LOGICIELS = {
  lutherie: {
    nom: "Lutherie",
    version: "Version 1.0 · Novembre 2026",
    description: "Le logiciel 2DS dédié à la conception d'instruments.",
    points: [
      "Rapide",
      "Léger",
      "Pensé pour les artisans",
    ],
    // L'installateur est hébergé sur GitHub Releases (trop gros pour le site lui-même).
    // Nouvelle version ? Publie une nouvelle "release" et mets le nouveau nom de fichier ici.
    fichier: { lien: "https://github.com/boiseannemateo/boiseannemateo.github.io/releases/latest/download/Installer-2DS-Lutherie-1.0.0.exe", taille: "112 Mo" },
    config: "Windows 10 ou 11.",
  },

  ebenisterie: {
    nom: "Ébénisterie",
    version: "Version 1.0 · Novembre 2026",
    description: "Le logiciel 2DS dédié à la conception de mobilier et d'objets.",
    points: [
      "Rapide",
      "Léger",
      "Pensé pour les artisans",
    ],
    fichier: { lien: "telechargements/2DS-Ebenisterie-Windows.exe", taille: "— Mo" },
    config: "Windows 10 ou 11.",
  },
};

/* ---------------------------------------------------------
   Éléments de la page
   --------------------------------------------------------- */
const volet      = document.querySelector(".volet");
const voletFond  = document.querySelector(".volet-fond");
const boutonDL   = document.querySelector(".telecharger");

let logicielActuel = null;   // "lutherie" ou "ebenisterie"
let carteOrigine   = null;   // la carte cliquée (pour refermer vers elle)

/* ---------------------------------------------------------
   Remplir le volet avec les infos du logiciel choisi
   --------------------------------------------------------- */
function remplirVolet(cle) {
  const l = LOGICIELS[cle];
  volet.dataset.logiciel = cle;
  volet.querySelector("#volet-titre").textContent = l.nom;
  volet.querySelector(".volet-version").textContent = l.version;
  volet.querySelector(".volet-description").textContent = l.description;
  volet.querySelector(".volet-config").textContent = "Configuration : " + l.config;

  const liste = volet.querySelector(".volet-points");
  liste.innerHTML = "";
  l.points.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = p;
    liste.appendChild(li);
  });

  majBoutonTelechargement();
}

/* Met le bon lien et la bonne taille sur le bouton */
function majBoutonTelechargement() {
  const fichier = LOGICIELS[logicielActuel].fichier;
  boutonDL.href = fichier.lien;
  boutonDL.classList.remove("en-cours", "termine");
  boutonDL.querySelector(".telecharger-texte").textContent = "Télécharger pour Windows";
  boutonDL.querySelector(".telecharger-taille").textContent = fichier.taille;
}

/* ---------------------------------------------------------
   Calcule la forme de départ : le volet est "découpé" pour
   avoir exactement la taille et la place de la carte cliquée.
   --------------------------------------------------------- */
function formeDepuisCarte(carte) {
  const c = carte.getBoundingClientRect();
  const v = volet.getBoundingClientRect();
  const haut   = c.top - v.top;
  const gauche = c.left - v.left;
  const bas    = v.bottom - c.bottom;
  const droite = v.right - c.right;
  return `inset(${haut}px ${droite}px ${bas}px ${gauche}px round 14px)`;
}

/* ---------------------------------------------------------
   Ouvrir / fermer
   --------------------------------------------------------- */
function ouvrir(carte) {
  carteOrigine = carte;
  logicielActuel = carte.dataset.logiciel;
  remplirVolet(logicielActuel);

  volet.hidden = false;
  voletFond.hidden = false;
  document.body.classList.add("volet-actif");

  // 1) on place le volet à la forme de la carte, sans animation
  volet.style.transition = "none";
  volet.style.setProperty("--depart", formeDepuisCarte(carte));
  volet.classList.remove("ouvert");
  void volet.offsetWidth; // force le navigateur à appliquer ce départ

  // 2) on réactive l'animation et on ouvre en grand
  volet.style.transition = "";
  requestAnimationFrame(() => {
    volet.classList.add("ouvert");
    voletFond.classList.add("ouvert");
  });

  volet.querySelector(".volet-fermer").focus({ preventScroll: true });
}

function fermer() {
  if (volet.hidden) return;
  // On recalcule la forme (au cas où la fenêtre a changé de taille)
  volet.style.setProperty("--depart", formeDepuisCarte(carteOrigine));
  volet.classList.remove("ouvert");
  voletFond.classList.remove("ouvert");

  setTimeout(() => {
    volet.hidden = true;
    voletFond.hidden = true;
    document.body.classList.remove("volet-actif");
    carteOrigine.focus({ preventScroll: true });
  }, 750); // même durée que l'animation CSS
}

/* ---------------------------------------------------------
   Événements
   --------------------------------------------------------- */
document.querySelectorAll(".choix-carte").forEach((carte) => {
  carte.addEventListener("click", () => {
    if (carte.classList.contains("en-dev")) return; // pas encore disponible
    ouvrir(carte);
  });
});

volet.querySelector(".volet-fermer").addEventListener("click", fermer);
voletFond.addEventListener("click", fermer);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermer(); });

/* Animation au clic sur "Télécharger" : la barre se remplit,
   puis le texte devient "Téléchargement lancé ✓".
   Le vrai téléchargement est lancé par le navigateur (attribut download). */
boutonDL.addEventListener("click", () => {
  if (boutonDL.classList.contains("en-cours")) return;
  boutonDL.classList.add("en-cours");
  const texte = boutonDL.querySelector(".telecharger-texte");
  texte.textContent = "Préparation…";
  setTimeout(() => {
    boutonDL.classList.add("termine");
    texte.textContent = "Téléchargement lancé ✓";
  }, 1600);
});
