
  document.addEventListener("DOMContentLoaded", () => {
    // Footer dinámico
    const footer = document.getElementById("footer-year");
    if (footer) {
      footer.textContent = `Derechos reservados © ${new Date().getFullYear()} | Desarrollado por flepsi`;
    }

    // Globito del carrito
    const badge = document.querySelector(".numero-carrito");
    if (badge) {
      const valor = parseInt(badge.textContent.trim());
      if (isNaN(valor) || valor <= 0) {
        badge.style.setProperty("display", "none", "important");
      } else {
        badge.style.setProperty("display", "flex", "important");
      }
    }
  });

