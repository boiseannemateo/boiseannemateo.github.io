/* =========================================================
   BOISEANE — Page "Mon compte"
   ---------------------------------------------------------
   ⚠️ MODE DÉMO : les comptes sont enregistrés dans le
   navigateur (localStorage). Parfait pour tester, mais PAS
   pour de vrais clients.
   Plus tard, on remplacera UNIQUEMENT l'objet "api" ci-dessous
   par Supabase (ou autre) : le reste du fichier ne bouge pas.
   ========================================================= */

/* ---------------------------------------------------------
   1) "API" — LA SEULE PARTIE À REMPLACER PLUS TARD
   --------------------------------------------------------- */
const api = {
  // Transforme le mot de passe en empreinte (on ne stocke jamais le mot de passe en clair)
  async empreinte(texte) {
    const octets = new TextEncoder().encode(texte);
    const hash = await crypto.subtle.digest("SHA-256", octets);
    return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
  },

  lireComptes() {
    try { return JSON.parse(localStorage.getItem("boiseane-comptes")) || {}; }
    catch { return {}; }
  },

  async inscription({ prenom, nom, email, mdp }) {
    await attendre(900); // simule le temps de réponse d'un serveur
    const comptes = this.lireComptes();
    if (comptes[email]) throw new Error("Un compte existe déjà avec cette adresse.");
    comptes[email] = { prenom, nom, email, mdp: await this.empreinte(mdp) };
    localStorage.setItem("boiseane-comptes", JSON.stringify(comptes));
    return { prenom, nom, email };
  },

  async connexion({ email, mdp }) {
    await attendre(900);
    const compte = this.lireComptes()[email];
    if (!compte || compte.mdp !== (await this.empreinte(mdp))) {
      throw new Error("E-mail ou mot de passe incorrect.");
    }
    return { prenom: compte.prenom, nom: compte.nom, email };
  },
};

/* ---------------------------------------------------------
   2) Session : qui est connecté ?
   "Se souvenir de moi" coché → localStorage (reste après fermeture)
   sinon → sessionStorage (oublié à la fermeture de l'onglet)
   --------------------------------------------------------- */
const session = {
  lire() {
    try {
      return JSON.parse(localStorage.getItem("boiseane-session") || sessionStorage.getItem("boiseane-session"));
    } catch { return null; }
  },
  ecrire(utilisateur, souvenir) {
    (souvenir ? localStorage : sessionStorage).setItem("boiseane-session", JSON.stringify(utilisateur));
  },
  effacer() {
    localStorage.removeItem("boiseane-session");
    sessionStorage.removeItem("boiseane-session");
  },
};

/* Petite fonction utilitaire : attendre X millisecondes */
function attendre(ms) { return new Promise((r) => setTimeout(r, ms)); }

/* ---------------------------------------------------------
   3) Récupération des éléments de la page
   --------------------------------------------------------- */
const boite        = document.querySelector(".compte-boite");
const onglets      = document.querySelectorAll(".onglet");
const zoneForms    = document.querySelector(".formulaires");
const formCo       = document.getElementById("form-connexion");
const formIn       = document.getElementById("form-inscription");
const ecranConnecte = document.querySelector(".connecte");

/* ---------------------------------------------------------
   4) Onglets : passer de Connexion à Inscription
   --------------------------------------------------------- */
function changerOnglet(mode) {
  boite.dataset.mode = mode;
  onglets.forEach((o) => {
    const actif = o.dataset.onglet === mode;
    o.classList.toggle("actif", actif);
    o.setAttribute("aria-selected", actif);
  });
  ajusterHauteur();
}

// La zone prend la hauteur du formulaire visible (sinon elle prendrait le plus grand)
function ajusterHauteur() {
  const formVisible = boite.dataset.mode === "inscription" ? formIn : formCo;
  zoneForms.style.height = formVisible.offsetHeight + "px";
}

onglets.forEach((o) => o.addEventListener("click", () => changerOnglet(o.dataset.onglet)));
window.addEventListener("resize", ajusterHauteur);
window.addEventListener("load", ajusterHauteur); // une fois les polices chargées

/* ---------------------------------------------------------
   5) Bouton "Voir" / "Cacher" le mot de passe
   --------------------------------------------------------- */
document.querySelectorAll(".voir-mdp").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const champ = bouton.parentElement.querySelector("input");
    const cache = champ.type === "password";
    champ.type = cache ? "text" : "password";
    bouton.textContent = cache ? "Cacher" : "Voir";
  });
});

/* ---------------------------------------------------------
   6) Jauge de solidité du mot de passe
   --------------------------------------------------------- */
const mdpInscription = document.getElementById("in-mdp");
const jauge = document.querySelector(".jauge span");
const jaugeTexte = document.querySelector(".jauge-texte");

function scoreMdp(mdp) {
  let score = 0;
  if (mdp.length >= 8) score++;
  if (mdp.length >= 12) score++;
  if (/[A-Z]/.test(mdp) && /[a-z]/.test(mdp)) score++;
  if (/\d/.test(mdp)) score++;
  if (/[^A-Za-z0-9]/.test(mdp)) score++;
  return score; // de 0 à 5
}

mdpInscription.addEventListener("input", () => {
  const s = scoreMdp(mdpInscription.value);
  const niveaux = [
    { texte: "",            couleur: "#b4452f" },
    { texte: "Très faible", couleur: "#b4452f" },
    { texte: "Faible",      couleur: "#c9772f" },
    { texte: "Moyen",       couleur: "#c9a12f" },
    { texte: "Bon",         couleur: "#7a9a3a" },
    { texte: "Excellent",   couleur: "#4d7a3a" },
  ];
  jauge.style.width = (s / 5) * 100 + "%";
  jauge.style.background = niveaux[s].couleur;
  jaugeTexte.textContent = mdpInscription.value ? niveaux[s].texte : "";
});

/* ---------------------------------------------------------
   7) Vérification des champs
   --------------------------------------------------------- */
const emailValide = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Affiche (ou retire) une erreur sous un champ
function erreurChamp(input, message) {
  const champ = input.closest(".champ");
  champ.classList.toggle("invalide", !!message);
  champ.querySelector(".erreur").textContent = message || "";
  if (message) {
    champ.classList.remove("secoue");
    void champ.offsetWidth;            // astuce pour relancer l'animation
    champ.classList.add("secoue");
  }
  return !message; // true = champ correct
}

// Dès qu'on retape dans un champ en erreur, on enlève l'erreur
document.querySelectorAll(".champ input").forEach((input) => {
  input.addEventListener("input", () => {
    if (input.closest(".champ").classList.contains("invalide")) erreurChamp(input, "");
    ajusterHauteur();
  });
});

function verifierConnexion() {
  const email = formCo.email, mdp = formCo.mdp;
  const ok1 = erreurChamp(email, emailValide(email.value.trim()) ? "" : "Adresse e-mail invalide.");
  const ok2 = erreurChamp(mdp, mdp.value ? "" : "Entrez votre mot de passe.");
  return ok1 && ok2;
}

function verifierInscription() {
  const f = formIn;
  const resultats = [
    erreurChamp(f.prenom, f.prenom.value.trim() ? "" : "Prénom requis."),
    erreurChamp(f.nom, f.nom.value.trim() ? "" : "Nom requis."),
    erreurChamp(f.email, emailValide(f.email.value.trim()) ? "" : "Adresse e-mail invalide."),
    erreurChamp(f.mdp, f.mdp.value.length >= 8 ? "" : "8 caractères minimum."),
    erreurChamp(f.mdp2, f.mdp2.value && f.mdp2.value === f.mdp.value ? "" : "Les mots de passe ne correspondent pas."),
  ];
  const cgu = f.cgu.checked;
  f.querySelector(".erreur-cgu").textContent = cgu ? "" : "Vous devez accepter les conditions.";
  return resultats.every(Boolean) && cgu;
}

/* ---------------------------------------------------------
   8) Envoi des formulaires
   --------------------------------------------------------- */
function message(form, texte, type) {
  const p = form.querySelector(".message-form");
  p.textContent = texte;
  p.className = "message-form " + (type || "");
  ajusterHauteur();
}

// Met le bouton en mode "chargement" pendant l'attente
function chargement(form, actif) {
  form.querySelector(".bouton-plein").classList.toggle("en-cours", actif);
}

formCo.addEventListener("submit", async (e) => {
  e.preventDefault();                // empêche le rechargement de la page
  message(formCo, "");
  if (!verifierConnexion()) return ajusterHauteur();

  chargement(formCo, true);
  try {
    const utilisateur = await api.connexion({
      email: formCo.email.value.trim().toLowerCase(),
      mdp: formCo.mdp.value,
    });
    session.ecrire(utilisateur, formCo.souvenir.checked);
    afficherConnecte(utilisateur);
  } catch (err) {
    message(formCo, err.message, "ko");
  } finally {
    chargement(formCo, false);
  }
});

formIn.addEventListener("submit", async (e) => {
  e.preventDefault();
  message(formIn, "");
  if (!verifierInscription()) return ajusterHauteur();

  chargement(formIn, true);
  try {
    const utilisateur = await api.inscription({
      prenom: formIn.prenom.value.trim(),
      nom: formIn.nom.value.trim(),
      email: formIn.email.value.trim().toLowerCase(),
      mdp: formIn.mdp.value,
    });
    session.ecrire(utilisateur, false);
    afficherConnecte(utilisateur);
  } catch (err) {
    message(formIn, err.message, "ko");
  } finally {
    chargement(formIn, false);
  }
});

// "Mot de passe oublié" : en démo, on affiche juste un message
document.getElementById("mdp-oublie").addEventListener("click", (e) => {
  e.preventDefault();
  message(formCo, "Fonction disponible quand le site sera relié à un vrai serveur.", "");
});

/* ---------------------------------------------------------
   9) Écran "connecté" / déconnexion
   --------------------------------------------------------- */
function afficherConnecte(utilisateur) {
  document.querySelector(".onglets").hidden = true;
  zoneForms.hidden = true;
  ecranConnecte.hidden = false;
  document.getElementById("nom-connecte").textContent = utilisateur.prenom;
  document.getElementById("avatar").textContent = utilisateur.prenom.charAt(0).toUpperCase();
  // Bouton vers l'espace admin (CONFIG vient de annonces.js)
  document.getElementById("lien-admin").hidden = !CONFIG.ADMINS.includes(utilisateur.email);
}

function afficherFormulaires() {
  document.querySelector(".onglets").hidden = false;
  zoneForms.hidden = false;
  ecranConnecte.hidden = true;
  formCo.reset();
  formIn.reset();
  jauge.style.width = "0";
  jaugeTexte.textContent = "";
  changerOnglet("connexion");
}

document.getElementById("deconnexion").addEventListener("click", () => {
  session.effacer();
  afficherFormulaires();
});

/* ---------------------------------------------------------
   10) Au démarrage : déjà connecté ? sinon on montre les formulaires
   --------------------------------------------------------- */
const dejaConnecte = session.lire();
if (dejaConnecte) {
  afficherConnecte(dejaConnecte);
} else {
  changerOnglet("connexion");
}
