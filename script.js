
<video id="lecteur" controls playsinline
       style="width:100%;background:#000">
</video>

<script>
function lireFilm(url) {
  const video = document.getElementById("lecteur");
  video.src = url;
  video.load();
  video.play();
}
</script>

<button onclick="lireFilm('https://exemple.com/film.mp4')">
  VISIONNER LE FILM
</button>
