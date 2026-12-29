// Shows the page in English or Turkish: the one in the address, the one picked before, or the browser's.
const asked = new URLSearchParams(location.search).get("lang");
let stored = null;
try { stored = localStorage.getItem("lang"); } catch {}
const wished = asked || stored || navigator.language || "en";

function show(language) {
  document.documentElement.dataset.ui = language;
  document.documentElement.lang = language;
  document.title = document.documentElement.dataset[language === "tr" ? "titleTr" : "titleEn"];
  for (const button of document.querySelectorAll(".languages button")) {
    button.setAttribute("aria-pressed", String(button.value === language));
  }
}
show(wished.toLowerCase().startsWith("tr") ? "tr" : "en");

for (const button of document.querySelectorAll(".languages button")) {
  button.addEventListener("click", () => {
    show(button.value);
    try { localStorage.setItem("lang", button.value); } catch {}
  });
}

// The Lock Screen on the first page: words from the app, faster than the real one.
const widget = document.querySelector(".widget");
if (widget) {
  const words = [
    ["sunrise", "amanecer", "gün doğumu"],
    ["butterfly", "mariposa", "kelebek"],
    ["friendship", "amistad", "dostluk"],
    ["journey", "viaje", "yolculuk"],
    ["moonlight", "luz de la luna", "ay ışığı"],
    ["curiosity", "curiosidad", "merak"],
    ["horizon", "horizonte", "ufuk"],
  ];
  let index = 0;
  const [word, spanish, turkish] = [widget.querySelector("b"), ...widget.querySelectorAll("i")];
  setInterval(() => {
    widget.classList.add("changing");
    setTimeout(() => {
      index = (index + 1) % words.length;
      [word.textContent, spanish.textContent, turkish.textContent] = words[index];
      widget.classList.remove("changing");
    }, 350);
  }, 3500);
}
