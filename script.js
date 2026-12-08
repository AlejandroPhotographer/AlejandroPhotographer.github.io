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
  { src: "img/paisaje-01.jpg", title: "Castle hill", category: "paisaje", ratio: "3/2" },
  { src: "img/paisaje-03.jpg", title: "Valle al atardecer", category: "paisaje", ratio: "3/2" },
   { src: "img/paisaje-02.jpg", title: "Estuario", category: "paisaje", ratio: "3/2" },
  { src: "img/TNT08845.JPG", title: "Taiwan", category: "arquitectura", ratio: "3/2" },
  /*{ src: "img/foto-02.jpg", title: "Título de la foto 2", category: "retrato", ratio: "2/3" },*/
  { src: "img/urbano-05.jpg", title: "Bajo las banderas", category: "urbano",  ratio: "3/2" },
  { src: "img/urbano-02.jpg", title: "Lane 296", category: "urbano",  ratio: "3/2" },
  /*{ src: "img/foto-04.jpg", title: "Título de la foto 4", category: "retrato", ratio: "4/5" },*/
  { src: "img/arquitectura-04.jpg", title: "Simetría", category: "arquitectura", ratio: "16/9" },
  { src: "img/urbano-03.jpg", title: "Reflejos", category: "urbano",  ratio: "2/3" },
  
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
  lbCap.textContent = p.title;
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
