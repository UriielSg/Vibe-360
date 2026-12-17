const WHATSAPP_NUMBER = "527121462760";

// Menú móvil
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Año dinámico en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Formulario de cotización directo a WhatsApp
document.getElementById("quote-form").addEventListener("submit", event => {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const tipo = document.getElementById("evento").value;
  const fecha = document.getElementById("fecha").value || "Por definir";
  const zona = document.getElementById("zona").value.trim() || "Por confirmar";
  const mensaje = document.getElementById("mensaje").value.trim() || "Quiero información de sus paquetes.";

  const texto = `Hola VIBE 360, soy ${nombre}. Quiero cotizar para: ${tipo}. Fecha: ${fecha}. Ubicación: ${zona}. Detalles: ${mensaje}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener");
});

// Flechas del carrusel de galería
const galleryTrack = document.getElementById("gallery-track");
const prevBtn = document.getElementById("gallery-prev");
const nextBtn = document.getElementById("gallery-next");

if (galleryTrack && prevBtn && nextBtn) {
  nextBtn.addEventListener("click", () => {
    galleryTrack.scrollBy({ left: galleryTrack.clientWidth, behavior: "smooth" });
  });

  prevBtn.addEventListener("click", () => {
    galleryTrack.scrollBy({ left: -galleryTrack.clientWidth, behavior: "smooth" });
  });
}

// Visor ampliado (Lightbox) para videos y fotos de la galería
const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightbox-content");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxContent.innerHTML = "";
}

document.querySelectorAll(".reel-card").forEach(card => {
  card.addEventListener("click", () => {
    const type = card.dataset.type;
    const src = card.dataset.src;
    const caption = card.dataset.caption || "";

    lightboxContent.innerHTML = "";

    if (type === "video") {
      const video = document.createElement("video");
      video.src = src;
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      lightboxContent.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = src;
      img.alt = caption;
      lightboxContent.appendChild(img);
    }

    lightboxCaption.textContent = caption;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && lightbox.classList.contains("active")) {
    closeLightbox();
  }
});