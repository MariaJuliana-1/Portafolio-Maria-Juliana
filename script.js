// script.js
document.addEventListener("DOMContentLoaded", () => {
  // ---------------------------------------------------
  // 0) Cargar el footer
  // ---------------------------------------------------
const footerPlaceholder = document.getElementById("footer-placeholder");
if (footerPlaceholder) {
  fetch("footer.html")
    .then((r) => r.text())
    .then((html) => {
      footerPlaceholder.innerHTML = html;
      const y = footerPlaceholder.querySelector("#year");
      if (y) y.textContent = new Date().getFullYear();
    })
    .catch((err) => console.error("Error al cargar el footer:", err));
}


  // ---------------------------------------------------
  // 1) Botón "Volver arriba" (sin Tailwind)
  // ---------------------------------------------------
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    const toggleBtt = () => {
      if (window.scrollY > 300) {
        backToTop.classList.add("is-visible");
      } else {
        backToTop.classList.remove("is-visible");
      }
    };
    toggleBtt();
    window.addEventListener("scroll", toggleBtt);

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------------------------------------------------
  // 2) Reveal para tarjetas de "Work" con IntersectionObserver
  //    (cae a 'fade-in' simple si el browser no soporta IO)
  // ---------------------------------------------------
  const cards = document.querySelectorAll("#work .project-card");
  if (cards.length) {
    cards.forEach((c) => c.classList.add("reveal-init"));

    const reveal = (el, delay = 0) => {
      setTimeout(() => el.classList.add("reveal-in"), delay);
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // efecto “stagger” por índice
              const idx = [...cards].indexOf(entry.target);
              reveal(entry.target, idx * 120);
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
      );
      cards.forEach((c) => io.observe(c));
    } else {
      // Fallback sin IO
      cards.forEach((c, i) => reveal(c, i * 120));
    }
  }

    // ---------------------------------------------------
  // 3) Animación de puntos suspensivos en "About"
  // ---------------------------------------------------
  const dots = document.querySelectorAll(".animate-dot");
  if (dots.length) {
    let idx = 0;
    function animateDots() {
      dots.forEach((d) => (d.style.opacity = "0"));
      function showNext() {
        if (idx < dots.length) {
          dots[idx].style.opacity = "1";
          idx++;
          setTimeout(showNext, 500);
        } else {
          idx = 0;
          setTimeout(animateDots, 1000);
        }
      }
      showNext();
    }
    animateDots();
  }

  // ---------------------------------------------------
  // 4) Cursor personalizado animado
  // ---------------------------------------------------
const customCursor = document.getElementById("custom-cursor");
if (customCursor) {
  document.addEventListener("mousemove", (e) => {
    requestAnimationFrame(() => {
      customCursor.style.left = e.clientX + "px";
      customCursor.style.top  = e.clientY + "px";
      customCursor.style.opacity = "1";
    });
  }, { passive: true });

  const interactives = document.querySelectorAll(
    "a, button, input, textarea, [role='button'], .clickable, .project-card, #back-to-top"
  );
  interactives.forEach((el) => {
    el.addEventListener("mouseenter", () => customCursor.classList.add("expanded"));
    el.addEventListener("mouseleave", () => customCursor.classList.remove("expanded"));
  });

  window.addEventListener("blur",  () => (customCursor.style.opacity = "0"));
  window.addEventListener("focus", () => (customCursor.style.opacity = "1"));
}

  // ---------------------------------------------------
  // 5) Modal de imágenes (mejorado: cerrar con ESC y clic fuera)
  // ---------------------------------------------------
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  if (modal && modalImg) {
    // cerrar con click fuera
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    // cerrar con ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.style.display === "block") {
        closeModal();
      }
    });
  }
});

// Expuestos en global para los onclick del HTML:
function openModal(element) {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  if (!modal || !modalImg) return;
  modalImg.src = element.src;
  modal.style.display = "block";
  document.body.style.overflow = "hidden"; // evita scroll de fondo
}

function closeModal() {
  const modal = document.getElementById("imageModal");
  if (!modal) return;
  modal.style.display = "none";
  document.body.style.overflow = ""; // restaura scroll
}
