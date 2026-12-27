function motiver() {
  const phrases = [
    "Je parle avec confiance, un jour à la fois.",
    "15 minutes par jour valent mieux que 0.",
    "Mon anglais progresse chaque jour.",
    "Un orateur se construit par la pratique."
  ];
  const i = Math.floor(Math.random() * phrases.length);
  document.getElementById("message").textContent = phrases[i];
}
