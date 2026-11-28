// ---------- elements que apareixen quan fas scroll ----------
// poso un petit retard a cada element d'un mateix grup perquè surtin un darrere l'altre
document.querySelectorAll(".projects, .skills, .about-facts, .soft-skills").forEach(function (grup) {
  Array.from(grup.children).forEach(function (fill, i) {
    fill.style.setProperty("--delay", (i * 0.12) + "s");
  });
});

// cada etiqueta de les habilitats amb el seu número per al retard
document.querySelectorAll(".chips").forEach(function (llista) {
  Array.from(llista.children).forEach(function (chip, i) {
    chip.style.setProperty("--i", i);
  });
});

const observer = new IntersectionObserver(function (entrades) {
  entrades.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");

      // quan ja ha aparegut, traiem el retard perquè el hover vagi ràpid
      entrada.target.addEventListener("transitionend", function () {
        entrada.target.style.setProperty("--delay", "0s");
      }, { once: true });

      // si té un comptador, el fem pujar
      entrada.target.querySelectorAll("[data-count]").forEach(comptar);

      observer.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(function (el) {
  observer.observe(el);
});


// ---------- comptadors de números ----------
function comptar(el) {
  const final = Number(el.dataset.count);
  const sufix = el.dataset.suffix || "";
  let actual = 0;

  const interval = setInterval(function () {
    actual++;
    el.textContent = actual + sufix;
    if (actual >= final) {
      clearInterval(interval);
    }
  }, 250);
}


// ---------- menú i barra de progrés ----------
const nav = document.getElementById("nav");
const progress = document.getElementById("progress");
const heroVisual = document.querySelector(".hero-visual");
const seccions = document.querySelectorAll("section[id]");
const enllacos = document.querySelectorAll(".nav-links a");

function alFerScroll() {
  const scroll = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;

  // parallax: la foto i el cercle baixen més lents que la pàgina
  if (scroll < window.innerHeight) {
    heroVisual.style.setProperty("--py-photo", (scroll * 0.18) + "px");
    heroVisual.style.setProperty("--py-circle", (scroll * 0.3) + "px");
  }

  // barra de dalt
  progress.style.transform = "scaleX(" + (scroll / total) + ")";

  // el menú es torna sòlid quan deixes enrere la portada
  nav.classList.toggle("scrolled", scroll > 60);

  // marquem al menú la secció on som
  let actual = "";
  seccions.forEach(function (s) {
    if (scroll >= s.offsetTop - 120) {
      actual = s.id;
    }
  });
  enllacos.forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("href") === "#" + actual);
  });
}

window.addEventListener("scroll", alFerScroll);
alFerScroll();


// ---------- llum que segueix el ratolí a les targetes de projectes ----------
document.querySelectorAll(".project").forEach(function (targeta) {
  targeta.addEventListener("mousemove", function (e) {
    const rect = targeta.getBoundingClientRect();
    targeta.style.setProperty("--x", (e.clientX - rect.left) + "px");
    targeta.style.setProperty("--y", (e.clientY - rect.top) + "px");
  });
});
