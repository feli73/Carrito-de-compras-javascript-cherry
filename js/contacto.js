

const miFormulario = document.querySelector('.miFormulario'); // captura el form

miFormulario.addEventListener('submit', function(e) {
  e.preventDefault(); 

  Swal.fire({
    title: 'Muchas gracias',
    text: 'Tu mensaje fue enviado correctamente.',
    icon: 'success',
    confirmButtonText: 'Aceptar'
  });
});




/* oculta el globo del carrito */

const badge = document.querySelector(".numero-carrito");
const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

if (badge) {
  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  if (cantidadTotal > 0) {
    badge.textContent = cantidadTotal;
    badge.style.display = "flex";
  } else {
    badge.style.display = "none";
  }
}




/* footer */


const footer = document.getElementById("footer-year");
    if (footer) {
      footer.textContent = `Derechos reservados © ${new Date().getFullYear()} | Desarrollado por flepsi`;
    }