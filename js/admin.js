/* =========================================================
   BOISEANE — Espace admin : générateur d'annonces
   (annoncesAPI, creerCarte, estAdmin... viennent de annonces.js)
   ========================================================= */

/* ---------------------------------------------------------
   1) Contrôle d'accès
   ⚠️ En mode démo, ce contrôle se fait dans le navigateur :
   il n'est pas réellement sécurisé. La vraie protection
   viendra du serveur (Supabase) lors de la mise en ligne.
   --------------------------------------------------------- */
if (!estAdmin()) {
  document.querySelector(".refus").hidden = false;
} else {
  document.querySelector(".espace").hidden = false;
  demarrer();
}

function demarrer() {
  const form        = document.getElementById("form-annonce");
  const apercu      = document.getElementById("apercu-carte");
  const vignettes   = document.getElementById("vignettes");
  const inputPhotos = document.getElementById("input-photos");
  const depot       = document.getElementById("depot");
  const listeZone   = document.getElementById("liste-annonces");
  const message     = form.querySelector(".a-message");
  const btnPublier  = document.getElementById("bouton-publier");
  const btnAnnuler  = document.getElementById("bouton-annuler");

  let photos = [];          // les photos de l'annonce en cours (images compressées)
  let idEnEdition = null;   // null = nouvelle annonce, sinon = id de l'annonce modifiée

  /* ---------- Lire le formulaire ---------- */
  function lireFormulaire() {
    return {
      titre:       form.titre.value.trim(),
      categorie:   form.categorie.value,
      prix:        form.prix.value === "" ? "" : Number(form.prix.value),
      essence:     form.essence.value.trim(),
      dimensions:  form.dimensions.value.trim(),
      description: form.description.value.trim(),
      etat:        form.etat.value,
      leboncoin:   form.leboncoin.value.trim(),
      photos:      photos.slice(),
    };
  }

  /* ---------- Aperçu en direct ---------- */
  function majApercu() {
    apercu.innerHTML = "";
    apercu.appendChild(creerCarte(lireFormulaire()));
  }
  form.addEventListener("input", majApercu);
  form.addEventListener("change", majApercu);

  /* ---------- Photos ---------- */
  // Réduit une image à 1200 px max et la convertit en JPEG
  // (sinon une photo de téléphone pèse plusieurs Mo)
  function compresser(fichier) {
    return new Promise((resoudre, rejeter) => {
      const lecteur = new FileReader();
      lecteur.onerror = rejeter;
      lecteur.onload = () => {
        const img = new Image();
        img.onerror = rejeter;
        img.onload = () => {
          const max = 1200;
          const ratio = Math.min(1, max / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * ratio);
          canvas.height = Math.round(img.height * ratio);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resoudre(canvas.toDataURL("image/jpeg", 0.8));
        };
        img.src = lecteur.result;
      };
      lecteur.readAsDataURL(fichier);
    });
  }

  async function ajouterPhotos(fichiers) {
    const images = [...fichiers].filter((f) => f.type.startsWith("image/"));
    for (const f of images) {
      try { photos.push(await compresser(f)); }
      catch { afficherMessage("Impossible de lire « " + f.name + " ».", "ko"); }
    }
    afficherVignettes();
    majApercu();
  }

  function afficherVignettes() {
    vignettes.innerHTML = "";
    photos.forEach((src, i) => {
      const v = el("div", "vignette");
      v.title = i === 0 ? "Photo principale" : "Cliquer pour en faire la photo principale";
      const img = el("img");
      img.src = src;
      img.alt = "";
      v.appendChild(img);
      if (i === 0) v.appendChild(el("span", "vignette-badge", "Principale"));

      const suppr = el("button", "vignette-suppr", "×");
      suppr.type = "button";
      suppr.setAttribute("aria-label", "Retirer la photo");
      suppr.addEventListener("click", (e) => {
        e.stopPropagation();
        photos.splice(i, 1);
        afficherVignettes();
        majApercu();
      });
      v.appendChild(suppr);

      // Clic sur une vignette = elle devient la photo principale
      v.addEventListener("click", () => {
        photos.unshift(photos.splice(i, 1)[0]);
        afficherVignettes();
        majApercu();
      });
      vignettes.appendChild(v);
    });
  }

  inputPhotos.addEventListener("change", () => {
    ajouterPhotos(inputPhotos.files);
    inputPhotos.value = "";   // permet de remettre la même photo si besoin
  });

  // Glisser-déposer
  ["dragenter", "dragover"].forEach((t) =>
    depot.addEventListener(t, (e) => { e.preventDefault(); depot.classList.add("survol"); })
  );
  ["dragleave", "drop"].forEach((t) =>
    depot.addEventListener(t, (e) => { e.preventDefault(); depot.classList.remove("survol"); })
  );
  depot.addEventListener("drop", (e) => ajouterPhotos(e.dataTransfer.files));

  /* ---------- Messages ---------- */
  let minuterie;
  function afficherMessage(texte, type) {
    message.textContent = texte;
    message.className = "a-message " + (type || "");
    clearTimeout(minuterie);
    if (type === "ok") minuterie = setTimeout(() => (message.textContent = ""), 3500);
  }

  /* ---------- Réinitialiser (nouvelle annonce) ---------- */
  function reinitialiser() {
    form.reset();
    photos = [];
    idEnEdition = null;
    afficherVignettes();
    majApercu();
    document.getElementById("titre-form").textContent = "Nouvelle annonce";
    btnPublier.textContent = "Publier l'annonce";
    btnAnnuler.hidden = true;
    form.titre.closest(".a-champ").classList.remove("invalide");
    form.leboncoin.closest(".a-champ").classList.remove("invalide");
    document.querySelectorAll(".ligne-annonce").forEach((l) => l.classList.remove("en-edition"));
  }
  btnAnnuler.addEventListener("click", reinitialiser);

  /* ---------- Publier / enregistrer ---------- */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const donnees = lireFormulaire();

    if (!donnees.titre) {
      form.titre.closest(".a-champ").classList.add("invalide");
      form.titre.focus();
      return afficherMessage("Le titre est obligatoire.", "ko");
    }
    form.titre.closest(".a-champ").classList.remove("invalide");

    // Le lien Leboncoin est facultatif, mais s'il est rempli il doit être correct
    const champLbc = form.leboncoin.closest(".a-champ");
    if (donnees.leboncoin && !lienLeboncoin(donnees.leboncoin)) {
      champLbc.classList.add("invalide");
      form.leboncoin.focus();
      return afficherMessage("Le lien doit être une adresse Leboncoin (https://www.leboncoin.fr/...).", "ko");
    }
    champLbc.classList.remove("invalide");
    donnees.leboncoin = lienLeboncoin(donnees.leboncoin);

    try {
      if (idEnEdition) {
        await annoncesAPI.modifier(idEnEdition, donnees);
        afficherMessage("Annonce mise à jour ✓", "ok");
      } else {
        await annoncesAPI.ajouter(donnees);
        afficherMessage("Annonce publiée ✓ Elle est visible sur la page Vente.", "ok");
      }
      const msg = message.textContent;
      reinitialiser();
      afficherMessage(msg, "ok");
      afficherListe();
    } catch (err) {
      afficherMessage(err.message, "ko");
    }
  });

  /* ---------- Modifier une annonce existante ---------- */
  function editer(a) {
    idEnEdition = a.id;
    form.titre.value = a.titre || "";
    form.categorie.value = a.categorie || "instrument";
    form.prix.value = a.prix ?? "";
    form.essence.value = a.essence || "";
    form.dimensions.value = a.dimensions || "";
    form.description.value = a.description || "";
    form.etat.value = a.etat || "disponible";
    form.leboncoin.value = a.leboncoin || "";
    photos =(a.photos || []).slice();
    afficherVignettes();
    majApercu();

    document.getElementById("titre-form").textContent = "Modifier l'annonce";
    btnPublier.textContent = "Enregistrer les modifications";
    btnAnnuler.hidden = false;
    document.querySelectorAll(".ligne-annonce").forEach((l) =>
      l.classList.toggle("en-edition", l.dataset.id === a.id)
    );
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Liste des annonces ---------- */
  async function afficherListe() {
    const liste = await annoncesAPI.lister();
    listeZone.innerHTML = "";
    document.getElementById("compteur").textContent = liste.length ? "(" + liste.length + ")" : "";
    document.querySelector(".vide-admin").hidden = liste.length > 0;

    liste.forEach((a) => {
      const ligne = el("div", "ligne-annonce");
      ligne.dataset.id = a.id;
      if (a.id === idEnEdition) ligne.classList.add("en-edition");

      const mini = el("div", "ligne-miniature");
      if (a.photos && a.photos[0]) {
        const img = el("img");
        img.src = a.photos[0];
        img.alt = "";
        mini.appendChild(img);
      }
      ligne.appendChild(mini);

      const texte = el("div");
      texte.appendChild(el("div", "ligne-titre", a.titre));
      texte.appendChild(el("div", "ligne-sous", (CATEGORIES[a.categorie] || "") + " · " + formatPrix(a.prix)));
      ligne.appendChild(texte);

      // Changer l'état directement depuis la liste
      const etat = el("select", "ligne-etat");
      etat.setAttribute("aria-label", "État de l'annonce");
      Object.entries(ETATS).forEach(([valeur, nom]) => {
        const o = el("option", "", nom);
        o.value = valeur;
        if (a.etat === valeur) o.selected = true;
        etat.appendChild(o);
      });
      etat.addEventListener("change", async () => {
        await annoncesAPI.modifier(a.id, { etat: etat.value });
        afficherListe();
      });
      ligne.appendChild(etat);

      const boutons = el("div", "ligne-boutons");
      const bModif = el("button", "", "Modifier");
      bModif.type = "button";
      bModif.addEventListener("click", () => editer(a));
      const bSuppr = el("button", "supprimer", "Supprimer");
      bSuppr.type = "button";
      bSuppr.addEventListener("click", async () => {
        if (!confirm("Supprimer définitivement « " + a.titre + " » ?")) return;
        await annoncesAPI.supprimer(a.id);
        if (idEnEdition === a.id) reinitialiser();
        afficherListe();
      });
      boutons.append(bModif, bSuppr);
      ligne.appendChild(boutons);

      listeZone.appendChild(ligne);
    });
  }

  /* ---------- Démarrage ---------- */
  majApercu();
  afficherListe();
}
