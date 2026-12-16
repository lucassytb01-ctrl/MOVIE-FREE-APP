
const films = [
  {
    id: "jumanji",
    title: "Jumanji",
    year: "1995",
    genre: "Aventure · Fantastique",
    duration: "1 h 44",
    poster: "",
    description:
      "En 1969, Alan découvre un mystérieux jeu de société appelé Jumanji. En lançant les dés, il est aspiré dans le jeu. Des années plus tard, deux enfants retrouvent le jeu et libèrent Alan. Mais chaque partie déclenche des dangers incroyables dans le monde réel. Ils doivent terminer le jeu pour tout remettre en ordre !",
    videoUrl: ""
  },

  {
    id: "night",
    title: "Night of the Living Dead",
    year: "1968",
    genre: "Horreur",
    duration: "1 h 36",
    description:
      "Un groupe de personnes tente de survivre dans une maison isolée alors que des morts-vivants envahissent les environs.",
    videoUrl: "",
    style: "horror"
  },

  {
    id: "his-girl-friday",
    title: "His Girl Friday",
    year: "1940",
    genre: "Comédie",
    duration: "1 h 32",
    description:
      "Une journaliste se retrouve entraînée dans une dernière grande histoire par son ancien rédacteur en chef.",
    videoUrl: "",
    style: "comedy"
  },

  {
    id: "the-general",
    title: "The General",
    year: "1926",
    genre: "Comédie · Aventure",
    duration: "1 h 19",
    description:
      "Un conducteur de locomotive se lance dans une aventure mouvementée pendant la guerre de Sécession.",
    videoUrl: "",
    style: "adventure"
  }
];

const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-button");

const homeCatalogue = document.getElementById("home-catalogue");
const filmCatalogue = document.getElementById("film-catalogue");

const player = document.getElementById("video-player");
const placeholder = document.getElementById("video-placeholder");

let selectedFilm = null;
let previousPage = "films";

function showPage(pageId) {
  pages.forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });

  navButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.tab === pageId
    );
  });

  if (pageId !== "watch") {
    player.pause();
    player.removeAttribute("src");
    player.load();
    player.classList.remove("visible");
    placeholder.hidden = false;
  }

  window.scrollTo(0, 0);
}

function createCard(film) {
  const button = document.createElement("button");
  button.className = "movie-card";

  const poster = document.createElement("div");
  poster.className = "movie-poster " + (film.style || "");
  poster.textContent = film.title;

  const info = document.createElement("div");
  info.className = "movie-info";

  const title = document.createElement("strong");
  title.textContent = film.title;

  const meta = document.createElement("small");
  meta.textContent =
    film.year + " · " + film.genre + " · " + film.duration;

  info.append(title, meta);
  button.append(poster, info);

  button.addEventListener("click", () => {
    openFilm(film.id);
  });

  return button;
}

function renderFilms() {
  films.forEach(film => {
    filmCatalogue.appendChild(createCard(film));

    if (film.id !== "jumanji") {
      homeCatalogue.appendChild(createCard(film));
    }
  });
}

function openFilm(id) {
  selectedFilm = films.find(film => film.id === id);

  if (!selectedFilm) return;

  document.getElementById("detail-title").textContent =
    selectedFilm.title;

  document.getElementById("detail-meta").textContent =
    selectedFilm.year + " · " +
    selectedFilm.genre + " · " +
    selectedFilm.duration;

  document.getElementById("detail-description").textContent =
    selectedFilm.description;

  document.getElementById("detail-poster").textContent =
    selectedFilm.title;

  document.getElementById("detail-message").textContent =
    selectedFilm.videoUrl
      ? "Ce film possède une source vidéo configurée."
      : "La fiche est prête. Une adresse vidéo autorisée doit être ajoutée pour lancer le film.";

  previousPage = "films";
  showPage("details");
}

function watchFilm() {
  if (!selectedFilm) return;

  document.getElementById("player-title").textContent =
    selectedFilm.title;

  const message = document.getElementById("player-message");

  if (!selectedFilm.videoUrl) {
    player.pause();
    player.removeAttribute("src");
    player.load();
    player.classList.remove("visible");
    placeholder.hidden = false;

    message.textContent =
      "Aucune adresse vidéo n'a encore été ajoutée pour ce film.";

    showPage("watch");
    return;
  }

  message.textContent = "";

  player.src = selectedFilm.videoUrl;
  player.classList.add("visible");
  placeholder.hidden = true;

  showPage("watch");

  player.play().catch(() => {
    message.textContent =
      "Appuie sur Lecture dans le lecteur pour démarrer.";
  });
}

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.tab);
  });
});

document.querySelectorAll("[data-film]").forEach(button => {
  button.addEventListener("click", () => {
    openFilm(button.dataset.film);
  });
});

document.getElementById("watch-button")
  .addEventListener("click", watchFilm);

document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(previousPage);
  });
});

renderFilms();
