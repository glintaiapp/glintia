// The Lock Screen on the first page: words from the app, faster than the real one.
const words = [
  ["sunrise", "amanecer"],
  ["butterfly", "mariposa"],
  ["friendship", "amistad"],
  ["journey", "viaje"],
  ["moonlight", "luz de la luna"],
  ["curiosity", "curiosidad"],
  ["horizon", "horizonte"],
];
const widget = document.querySelector(".widget");
const [word, translation] = widget.children;
let index = 0;
setInterval(() => {
  widget.classList.add("changing");
  setTimeout(() => {
    index = (index + 1) % words.length;
    [word.textContent, translation.textContent] = words[index];
    widget.classList.remove("changing");
  }, 350);
}, 3500);
