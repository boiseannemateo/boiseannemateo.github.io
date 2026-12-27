/* =========================================================
   BOISEANE — Vidéos de la page "Logiciel"
   ---------------------------------------------------------
   👉 Pour AJOUTER une vidéo, remplis UNE de ces deux lignes :

   1) Vidéo sur YouTube (conseillé pour les vidéos longues) :
        youtube: "dQw4w9WgXcQ"
      → c'est le code à la fin du lien YouTube :
        https://www.youtube.com/watch?v=dQw4w9WgXcQ
                                        ^^^^^^^^^^^

   2) Petit fichier vidéo sur le site (clips courts, < 20 Mo) :
        fichier: "videos/mon-clip.mp4",
        affiche: "videos/mon-clip.jpg",   // image avant lecture (facultatif)
      → mets les fichiers dans le dossier "videos/".

   Tant qu'aucune des deux n'est remplie, la vidéo s'affiche
   comme "Bientôt disponible".
   ========================================================= */

const VIDEOS = [
  {
    titre: "Découvrir 2DS Lutherie en 2 minutes",
    texte: "Un tour rapide de l'écran et des outils principaux.",
    youtube: "",
    fichier: "",
  },
  {
    titre: "Installer le logiciel",
    texte: "Du téléchargement au premier lancement, pas à pas.",
    youtube: "",
    fichier: "",
  },
  {
    titre: "Dessiner un plan à l'échelle",
    texte: "Tracer, coter et ajuster les proportions d'une pièce.",
    youtube: "",
    fichier: "",
  },
  {
    titre: "Partir d'un plan préfait",
    texte: "Copier un plan de la bibliothèque et l'adapter à votre projet.",
    youtube: "",
    fichier: "",
  },
];

/* =========================================================
   Affichage — normalement pas besoin de toucher en dessous
   ========================================================= */
(function () {
  const grille = document.querySelector(".videos-grille");
  if (!grille) return;

  const codeYoutubeValide = (c) => /^[\w-]{11}$/.test(c || "");

  function creer(balise, classe, texte) {
    const e = document.createElement(balise);
    if (classe) e.className = classe;
    if (texte != null) e.textContent = texte;
    return e;
  }

  /* YouTube : on n'affiche d'abord qu'une image + un bouton lecture.
     Le lecteur YouTube n'est chargé qu'au clic : la page reste rapide,
     et rien n'est envoyé à YouTube tant que le visiteur ne clique pas. */
  function cadreYoutube(cadre, v) {
    const bouton = creer("button", "video-lancer");
    bouton.type = "button";
    bouton.setAttribute("aria-label", "Lire la vidéo : " + v.titre);
    if (v.affiche) {
      const img = creer("img");
      img.src = v.affiche;
      img.alt = "";
      img.loading = "lazy";
      bouton.appendChild(img);
    }
    bouton.appendChild(creer("span", "video-play"));
    bouton.addEventListener("click", () => {
      const iframe = creer("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + v.youtube + "?autoplay=1&rel=0";
      iframe.title = v.titre;
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      cadre.replaceChildren(iframe);
    });
    cadre.appendChild(bouton);
  }

  function cadreFichier(cadre, v) {
    const video = creer("video");
    video.src = v.fichier;
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    if (v.affiche) video.poster = v.affiche;
    cadre.appendChild(video);
  }

  function cadreBientot(cadre) {
    cadre.classList.add("video-bientot");
    cadre.appendChild(creer("span", "video-play video-play--off"));
    cadre.appendChild(creer("span", "video-bientot-texte", "Bientôt disponible"));
  }

  VIDEOS.forEach((v) => {
    const carte = creer("article", "video-carte revele");
    const cadre = creer("div", "video-cadre");

    if (codeYoutubeValide(v.youtube)) cadreYoutube(cadre, v);
    else if (v.fichier) cadreFichier(cadre, v);
    else cadreBientot(cadre);

    carte.appendChild(cadre);
    const infos = creer("div", "video-infos");
    infos.appendChild(creer("h3", "", v.titre));
    if (v.texte) infos.appendChild(creer("p", "", v.texte));
    carte.appendChild(infos);
    grille.appendChild(carte);
  });
})();
