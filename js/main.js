/* =========================================================
   BOISEANE — Script principal
   Ce fichier sera partagé par toutes les pages du site.
   ========================================================= */

/* 1) Découper le grand titre en lettres pour l'animation
   "Boiseane" devient <span>B</span><span>o</span>... */
const titre = document.querySelector(".titre-anime");
if (titre) {
  const texte = titre.textContent;
  titre.textContent = "";
  [...texte].forEach((lettre, i) => {
    const span = document.createElement("span");
    span.className = "lettre";
    span.textContent = lettre;
    span.style.transitionDelay = 0.6 + i * 0.06 + "s"; // chaque lettre un peu après l'autre
    titre.appendChild(span);
  });
}

/* 2) Au chargement : on ouvre le rideau et on lance les animations */
window.addEventListener("load", () => {
  document.body.classList.add("charge");
});

/* 3) Transition entre les pages
   Quand on clique sur un lien interne, le rideau se ferme,
   puis on change de page. */
document.querySelectorAll("a[href$='.html']").forEach((lien) => {
  lien.addEventListener("click", (e) => {
    const cible = lien.getAttribute("href");
    if (lien.target === "_blank") return; // on laisse faire les nouveaux onglets
    e.preventDefault();
    document.body.classList.add("sortie");
    setTimeout(() => (window.location.href = cible), 600);
  });
});

/* Si on revient avec le bouton "Retour" du navigateur, la page peut
   être restaurée telle quelle (rideau fermé) : on la rouvre. */
window.addEventListener("pageshow", (e) => {
  if (e.persisted) document.body.classList.remove("sortie");
});

/* 4) Le menu se réduit quand on défile */
const entete = document.querySelector(".entete");
window.addEventListener("scroll", () => {
  entete.classList.toggle("reduit", window.scrollY > 50);
});

/* 5) Menu burger sur mobile */
const burger = document.querySelector(".burger");
burger.addEventListener("click", () => {
  const ouvert = document.body.classList.toggle("menu-ouvert");
  burger.setAttribute("aria-expanded", ouvert);
});

/* 6) Faire apparaître les éléments ".revele" quand ils arrivent à l'écran
   IntersectionObserver = le navigateur nous prévient tout seul,
   c'est beaucoup plus léger que de surveiller le scroll. */
const observateur = new IntersectionObserver(
  (elements) => {
    elements.forEach((el) => {
      if (el.isIntersecting) {
        el.target.classList.add("visible");
        observateur.unobserve(el.target); // une seule fois suffit
      }
    });
  },
  { threshold: 0.15 } // déclenche quand 15 % de l'élément est visible
);
document.querySelectorAll(".revele").forEach((el) => observateur.observe(el));

/* 7) Année automatique dans le pied de page */
const annee = document.getElementById("annee");
if (annee) annee.textContent = new Date().getFullYear();
