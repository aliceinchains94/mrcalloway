// ---------- floating stars and hearts ----------
const symbols = ["\u2726", "\u2661", "\u2605", "\u2727"];
const floaties = document.getElementById("floaties");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!calm) {
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 14 + Math.random() * 22 + "px";
    s.style.animationDuration = 12 + Math.random() * 14 + "s";
    s.style.animationDelay = -Math.random() * 20 + "s";
    floaties.appendChild(s);
  }
}

// ---------- speech bubbles that "talk" ----------
const bubbles = document.querySelectorAll(".bubble");

bubbles.forEach(function (bubble) {
  const p = bubble.querySelector("p");
  const full = p.textContent.trim();

  // keep the full text for screen readers, show the typed one visually
  p.innerHTML = '<span class="sr"></span><span class="typed" aria-hidden="true"></span>';
  p.querySelector(".sr").textContent = full;
  const typed = p.querySelector(".typed");

  let timer = null;

  function talk() {
    clearInterval(timer);
    if (calm) {
      typed.textContent = full;
      return;
    }
    typed.textContent = "";
    let i = 0;
    timer = setInterval(function () {
      i++;
      typed.textContent = full.slice(0, i);
      if (i >= full.length) clearInterval(timer);
    }, 45);
  }

  // start talking when the bubble scrolls into view (only the first time)
  const watcher = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      talk();
      watcher.disconnect();
    }
  }, { threshold: 0.6 });
  watcher.observe(bubble);

  // tap to hear it again
  bubble.addEventListener("click", talk);
});