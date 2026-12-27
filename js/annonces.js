/* =========================================================
   BOISEANE — Annonces (fichier commun à vente.html et admin.html)
   ---------------------------------------------------------
   ⚠️ MODE DÉMO : les annonces sont enregistrées dans le
   navigateur (localStorage). Elles ne sont visibles que sur
   CET ordinateur. Plus tard, on remplacera uniquement l'objet
   "annoncesAPI" par Supabase (ou autre).
   ========================================================= */

/* ---------- Réglages : À MODIFIER ---------- */
const CONFIG = {
  // Les adresses e-mail qui ont accès à l'espace admin
  ADMINS: ["boiseannemateo@gmail.com"],
  // L'adresse qui reçoit les messages "Je suis intéressé"
  EMAIL_CONTACT: "boiseannemateo@gmail.com",
  // Le lien de ta page profil Leboncoin (celle qui montre toutes tes annonces).
  // Colle-le entre les guillemets. Vide = le bouton "Toutes mes annonces" ne s'affiche pas.
  PROFIL_LEBONCOIN: "",
};

/* Vérifie qu'un lien mène bien à Leboncoin (protège contre les liens bizarres ou piégés).
   Renvoie le lien propre, ou "" s'il n'est pas valable. */
function lienLeboncoin(lien) {
  try {
    const url = new URL(String(lien || "").trim());
    const okSite = url.hostname === "leboncoin.fr" || url.hostname.endsWith(".leboncoin.fr");
    return url.protocol === "https:" && okSite ? url.href : "";
  } catch { return ""; }
}

const CATEGORIES = { instrument: "Instrument", mobilier: "Mobilier", objet: "Objet" };
const ETATS      = { disponible: "Disponible", reserve: "Réservé", vendu: "Vendu" };

/* ---------------------------------------------------------
   API des annonces — LA PARTIE À REMPLACER PLUS TARD
   Une annonce ressemble à :
   { id, titre, categorie, prix, essence, dimensions,
     description, etat, leboncoin, photos: [ "data:image/jpeg..." ], date }
   --------------------------------------------------------- */
const annoncesAPI = {
  cle: "boiseane-annonces",

  async lister() {
    try { return JSON.parse(localStorage.getItem(this.cle)) || []; }
    catch { return []; }
  },

  async enregistrer(liste) {
    try {
      localStorage.setItem(this.cle, JSON.stringify(liste));
    } catch (err) {
      // Le navigateur limite la place à environ 5 Mo (surtout à cause des photos)
      throw new Error("Plus de place dans le navigateur : supprimez des photos ou des annonces.");
    }
  },

  async ajouter(annonce) {
    const liste = await this.lister();
    annonce.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    annonce.date = Date.now();
    liste.unshift(annonce);           // la plus récente en premier
    await this.enregistrer(liste);
    return annonce;
  },

  async modifier(id, champs) {
    const liste = await this.lister();
    const i = liste.findIndex((a) => a.id === id);
    if (i === -1) throw new Error("Annonce introuvable.");
    liste[i] = { ...liste[i], ...champs };
    await this.enregistrer(liste);
    return liste[i];
  },

  async supprimer(id) {
    const liste = (await this.lister()).filter((a) => a.id !== id);
    await this.enregistrer(liste);
  },
};

/* ---------------------------------------------------------
   Qui est connecté ? (même session que la page "Mon compte")
   --------------------------------------------------------- */
function utilisateurConnecte() {
  try {
    return JSON.parse(localStorage.getItem("boiseane-session") || sessionStorage.getItem("boiseane-session"));
  } catch { return null; }
}

function estAdmin() {
  const u = utilisateurConnecte();
  return !!u && CONFIG.ADMINS.includes(u.email);
}

/* ---------------------------------------------------------
   Outils d'affichage
   --------------------------------------------------------- */
function formatPrix(prix) {
  if (prix === "" || prix == null || isNaN(prix)) return "Prix sur demande";
  return Number(prix).toLocaleString("fr-FR", {
    style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2,
  });
}

/* Crée un élément HTML rapidement : el("p", "classe", "texte") */
function el(balise, classe, texte) {
  const e = document.createElement(balise);
  if (classe) e.className = classe;
  if (texte != null) e.textContent = texte;   // textContent = sans risque, même avec du texte bizarre
  return e;
}

/* Fabrique la carte d'une annonce (utilisée sur la page Vente ET dans l'aperçu admin) */
function creerCarte(a) {
  const carte = el("article", "annonce etat-" + (a.etat || "disponible"));
  carte.dataset.id = a.id || "";

  const image = el("div", "annonce-image");
  if (a.photos && a.photos[0]) {
    const img = el("img");
    img.src = a.photos[0];
    img.alt = a.titre || "";
    img.loading = "lazy";
    image.appendChild(img);
  } else {
    image.classList.add("sans-photo");
    image.appendChild(el("span", "", "Boiseane"));
  }
  if (a.etat && a.etat !== "disponible") {
    image.appendChild(el("span", "annonce-etat", ETATS[a.etat]));
  }
  carte.appendChild(image);

  const infos = el("div", "annonce-infos");
  infos.appendChild(el("span", "annonce-cat", CATEGORIES[a.categorie] || ""));
  infos.appendChild(el("h3", "annonce-titre", a.titre || "Titre de l'annonce"));
  if (a.essence) infos.appendChild(el("p", "annonce-essence", a.essence));
  infos.appendChild(el("p", "annonce-prix", formatPrix(a.prix)));
  carte.appendChild(infos);

  return carte;
}
