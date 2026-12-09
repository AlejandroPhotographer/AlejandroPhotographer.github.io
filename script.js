/* ==========================================================
   1) TUS FOTOS — editar la lista para agregar mas fotos
   - src:      ruta de la imagen (guardar fotos en carpeta /img)
   - title:    texto que aparece al abrir la foto
   - category: retrato | paisaje | urbano (agregar mas ya tu sae,
               y agregar el botón en index.html)
   - ratio:    proporción solo para el marcador de posición
               mientras no ponga la imagen real (ej. "3/2", "2/3")
   ========================================================== */
const photos = [
 { src: "img/arquitectura-04.jpg", title: "Simetría", category: "arquitectura", ratio: "16/9" },
  { src: "img/paisaje-01.jpg", title: "Castle hill", category: "paisaje", ratio: "3/2" },
  /*{ src: "img/foto-02.jpg", title: "Título de la foto 2", category: "retrato", ratio: "2/3" },*/
   { src: "img/urbano-05.jpg", title: "Bajo las banderas", category: "urbano",  ratio: "3/2" },
  { src: "img/urbano-02.jpg", title: "Lane 296", category: "urbano",  ratio: "3/2" },
  /*{ src: "img/foto-04.jpg", title: "Título de la foto 4", category: "retrato", ratio: "4/5" },*/
  { src: "img/paisaje-03.jpg", title: "Valle al atardecer", category: "paisaje", ratio: "3/2" },
  
  { src: "img/urbano-03.jpg", title: "Reflejos", category: "urbano",  ratio: "2/3" },
  { src: "img/paisaje-02.jpg", title: "Estuario", category: "paisaje", ratio: "3/2" },
  
  /*{ src: "img/foto-08.jpg", title: "Título de la foto 8", category: "retrato", ratio: "3/2" },*/
  { src: "img/brote_mejorada.jpg", title: "Brote ", category: "detalles", ratio: "3/2" },
  { src: "img/arquitectura-01.jpg", title: "Linternas", category: "arquitectura", ratio: "3/2" },
  { src: "img/arquitectura-03-bn.jpg", title: "Ritmo", category: "arquitectura", ratio: "3/2" },
  { src: "img/arquitectura-02.jpg", title: "Sala dorada", category: "arquitectura", ratio: "3/2" },
  { src: "img/urbano-04.jpg", title: "Camino de banderas", category: "urbano",  ratio: "3/2" },
];

/* ==========================================================
   2) Construir la galería
   ========================================================== */
const gallery = document.getElementById("gallery");

photos.forEach((p, i) => {
  const fig = document.createElement("figure");
  fig.className = "item";
  fig.dataset.category = p.category;
  fig.dataset.index = i;

  const img = document.createElement("img");
  img.src = p.src;
  img.alt = p.title;
  img.loading = "lazy";
  img.style.aspectRatio = p.ratio;
  // Si la imagen aún no existe, muestra un recuadro gris numerado
  img.onerror = () => {
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.style.aspectRatio = p.ratio;
    ph.textContent = String(i + 1).padStart(2, "0");
    img.replaceWith(ph);
  };
  img.onload = () => { img.style.aspectRatio = "auto"; };

  fig.appendChild(img);
  gallery.appendChild(fig);
});

/* Aparición suave al hacer scroll */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll(".item").forEach((el) => observer.observe(el));

/* ==========================================================
   3) Filtros por categoría
   ========================================================== */
const filters = document.querySelectorAll(".filter");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".item").forEach((item) => {
      const show = f === "todo" || item.dataset.category === f;
      item.classList.toggle("hidden", !show);
      if (show) item.classList.add("visible");
    });
  });
});

/* ==========================================================
   4) Lightbox (clic en una foto para verla grande)
   ========================================================== */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-caption");
let current = 0;

function visibleIndexes() {
  return [...document.querySelectorAll(".item:not(.hidden)")].map((el) => +el.dataset.index);
}

function openLightbox(index) {
  current = index;
  const p = photos[index];
  lbImg.src = p.src;
  lbImg.alt = p.title;
  lbCap.textContent = lang === "en" ? (TITLES_EN[p.title] || p.title) : p.title;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function step(dir) {
  const list = visibleIndexes();
  const pos = list.indexOf(current);
  openLightbox(list[(pos + dir + list.length) % list.length]);
}

gallery.addEventListener("click", (e) => {
  const item = e.target.closest(".item");
  if (!item) return;
  const p = photos[+item.dataset.index];
  const probe = new Image();
  probe.onload = () => openLightbox(+item.dataset.index); // solo abre si la foto existe
  probe.src = p.src;
});

lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
lb.querySelector(".lb-prev").addEventListener("click", () => step(-1));
lb.querySelector(".lb-next").addEventListener("click", () => step(1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

/* ==========================================================
   5) Menú móvil y año del footer
   ========================================================== */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

document.getElementById("year").textContent = new Date().getFullYear();



/*  ============ TRADUCCION AL INGLES ============ */


const EN = {
  nav_portfolio:"Portfolio", nav_about:"About", nav_contact:"Contact",
  f_all:"All", f_arch:"Architecture", f_urban:"Urban", f_details:"Details", f_land:"Landscape",
  about_h:"About me",
  about_1:"I'm Guillermo, a photographer and audiovisual communication technician. My interest in photography comes from a curiosity for observing my surroundings, exploring light and capturing the details that often go unnoticed.",
  about_2:"I'm especially drawn to architecture, urban spaces and the relationship between structures, their surroundings and the people who inhabit them. I find inspiration in the shapes, lines, textures and compositions found in everyday life.",
  about_3:"My audiovisual background has helped me develop a way of seeing that combines visual sensitivity with attention to the technical side of the image. Through photography I experiment with different perspectives, convey feelings and find beauty in seemingly ordinary places and situations.",
  about_4:"This portfolio brings together a selection of my work and visual explorations, reflecting my evolution, my interests and the way I interpret the world through the camera.",
  contact_h:"Contact", contact_p:"Have a project in mind? Write to me."
};
let lang = "es";
document.querySelectorAll("[data-i18n]").forEach((el) => (el.dataset.es = el.innerHTML));
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.innerHTML = l === "en" && EN[el.dataset.i18n] ? EN[el.dataset.i18n] : el.dataset.es;
  });
  document.querySelectorAll(".lang").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === l));
  try { localStorage.setItem("lang", l); } catch (e) {}
}
document.querySelectorAll(".lang").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
try { setLang(localStorage.getItem("lang") || (navigator.language.startsWith("es") ? "es" : "en")); } catch (e) {}


/*============ TRADUCCION DE TITULO DE CADA FOTO ============*/ 

const TITLES_EN = {
  "Linternas": "Lanterns",
  "Sala dorada": "Golden Hall",
  "Ritmo": "Rhythm",
  "Simetría": "Symmetry",
  "Rojo sobre negro": "Red on Black",
  "Lane 296": "Lane 296",
  "Reflejos": "Reflections",
  "Camino de banderas": "Path of Flags",
  "Bajo las banderas": "Under the Flags",
  "Castle Hill": "Castle Hill",
  "Marea baja": "Low Tide",
  "Port Hills": "Port Hills",
  "Germinar": "Sprouting"
};